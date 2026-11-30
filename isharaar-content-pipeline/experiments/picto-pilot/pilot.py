"""
Picture Meaning pilot: sentence -> frame (spaCy) -> ARASAAC pictograms (WordNet synsets) -> review sheet.

No generative model draws anything. Textbook sentences are read from the git-ignored .local folders and the outputs go
to .local/pictopilot, so nothing copyrighted lands in the repo. ARASAAC pictograms are CC BY-NC-SA (Gobierno de Aragon,
Sergio Palao): non-commercial use only, attribution required, share-alike on adaptations.

Run (from isharaar-content-pipeline):
  . .local/pictopilot/venv/bin/activate
  python experiments/picto-pilot/pilot.py --classes class2 class6 --per-class 20 --seed 7
"""
import argparse, html, json, random, re, sys, urllib.request
from pathlib import Path

import spacy
from nltk.corpus import wordnet as wn

ROOT = Path(__file__).resolve().parents[2]
WORK = ROOT / ".local" / "pictopilot"
IMG = WORK / "img"
CATALOG = WORK / "arasaac_en.json"
UA = {"User-Agent": "IsharaAR-pilot/0.1 (non-commercial research)"}


def fetch(url: str, dest: Path | None = None):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        data = r.read()
    if dest:
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(data)
    return data


def load_catalog():
    if not CATALOG.exists():
        print("downloading ARASAAC English catalogue ...", file=sys.stderr)
        fetch("https://api.arasaac.org/v1/pictograms/all/en", CATALOG)
    items = json.loads(CATALOG.read_text())
    by_syn: dict[str, list[dict]] = {}
    by_kw: dict[str, list[dict]] = {}
    for it in items:
        if it.get("violence") or it.get("sex"):
            continue  # a children's app: skip flagged symbols
        for s in it.get("synsets") or []:
            by_syn.setdefault(s, []).append(it)
        for k in it.get("keywords") or []:
            by_kw.setdefault(k["keyword"].lower(), []).append(it)
    return items, by_syn, by_kw


PRON = {"i": "I", "me": "I", "we": "we", "you": "you", "he": "he", "she": "she", "they": "they", "it": "it"}


def lookup(lemma: str, pos: str, by_syn, by_kw):
    """Map one word to a pictogram: WordNet sense order first, then exact keyword. Returns (item, how) or (None, why)."""
    wpos = {"NOUN": "n", "VERB": "v", "ADJ": "a", "ADV": "r", "PROPN": "n"}.get(pos)
    low = lemma.lower()
    if low in PRON:
        c = by_kw.get(PRON[low].lower())
        return (c[0], "pronoun") if c else (None, "no pronoun symbol")
    if wpos:
        for syn in wn.synsets(low, pos=wpos)[:4]:  # most frequent senses first
            key = f"{syn.offset():08d}-{syn.pos()}"
            for alt in (key, key.replace("-a", "-s")):
                c = by_syn.get(alt)
                if c:
                    return c[0], f"synset {alt}"
    c = by_kw.get(low)
    if c:
        return c[0], "keyword"
    return None, "no symbol"


def frame(doc):
    """A small, explicit meaning frame from a spaCy parse. Anything it cannot place is listed in `unplaced`."""
    roots = [t for t in doc if t.dep_ == "ROOT"]
    if not roots:
        return None
    r = roots[0]
    f = {"verb": r, "subj": None, "obj": None, "preps": [], "neg": False, "tense": "present", "copula": False, "unplaced": []}
    kids = list(r.children)
    f["neg"] = any(k.dep_ == "neg" for k in kids)
    auxs = [k.lower_ for k in kids if k.dep_ in ("aux", "auxpass")]
    if r.tag_ == "VBD" or "did" in auxs or "was" in auxs or "were" in auxs or "had" in auxs:
        f["tense"] = "past"
    if "will" in auxs or "shall" in auxs:
        f["tense"] = "future"
    if r.lemma_ == "be" and not any(k.dep_ == "aux" for k in kids):
        f["copula"] = True
    for k in kids:
        if k.dep_ in ("nsubj", "nsubjpass"):
            f["subj"] = k
        elif k.dep_ in ("dobj", "obj", "attr", "acomp"):
            f["obj"] = k
        elif k.dep_ == "prep":
            pobj = [c for c in k.children if c.dep_ == "pobj"]
            f["preps"].append((k, pobj[0] if pobj else None))
        elif k.dep_ in ("conj", "ccomp", "xcomp", "advcl", "relcl", "mark"):
            f["unplaced"].append(k.lower_)
    f["multi"] = bool([t for t in doc if t.dep_ in ("conj", "ccomp", "advcl", "relcl") and t.pos_ == "VERB"])
    return f


def build(sentence, nlp, by_syn, by_kw):
    doc = nlp(sentence)
    f = frame(doc)
    out = {"text": sentence, "slots": [], "status": "ok", "notes": []}
    if not f:
        out["status"] = "no-parse"
        return out
    if f["multi"]:
        out["status"] = "multi-clause"
        out["notes"].append("more than one verb clause")
    if f["copula"]:
        out["notes"].append("state sentence (is/are)")

    def add(role, tok, label=None):
        item, how = lookup(tok.lemma_, tok.pos_, by_syn, by_kw)
        out["slots"].append({"role": role, "word": tok.text, "lemma": tok.lemma_, "id": item["_id"] if item else None, "how": how})
        if not item and out["status"] == "ok":
            out["status"] = "missing-symbol"

    if f["subj"] is not None:
        add("who", f["subj"])
    if not f["copula"]:
        add("does", f["verb"])
    if f["obj"] is not None:
        add("what", f["obj"])
    for prep, pobj in f["preps"]:
        if pobj is not None:
            out["slots"].append({"role": "prep", "word": prep.text, "lemma": prep.lemma_, "id": None, "how": "prep"})
            add("where/with", pobj)
    if f["subj"] is None and out["status"] == "ok":
        out["status"] = "no-subject"
    out["tense"], out["neg"] = f["tense"], f["neg"]
    return out


def sample(classes, per, seed):
    rng = random.Random(seed)
    picked = []
    for c in classes:
        texts = []
        for line in (ROOT / ".local" / "picturemeaning" / c / "cache.jsonl").read_text().splitlines():
            try:
                texts.append(json.loads(line)["text"])
            except Exception:
                pass
        texts = sorted(set(texts))
        rng.shuffle(texts)
        picked += [(c, t) for t in texts[:per]]
    return picked


def sheet(results, path: Path):
    rows = []
    for r in results:
        cells = []
        for s in r["slots"]:
            if s["id"]:
                img = f'<img src="img/{s["id"]}.png" width="110" height="110" alt="">'
            else:
                img = f'<div class="miss">{html.escape(s["word"])}<br><small>{"" if s["how"]=="prep" else "no symbol"}</small></div>'
            lab = "&rarr;" if s["how"] == "prep" else ""
            cells.append(f'<div class="cell">{img}<div class="cap">{html.escape(s["word"])}{lab}</div><div class="role">{s["role"]}</div></div>')
        tense = {"past": "before", "present": "now", "future": "will"}.get(r.get("tense", ""), "")
        flags = ("NOT " if r.get("neg") else "") + tense
        rows.append(
            f'<section class="{r["status"]}"><h3>{html.escape(r["cls"])} &middot; {html.escape(r["text"])}</h3>'
            f'<div class="meta">{r["status"]}{" · " + "; ".join(r["notes"]) if r["notes"] else ""} &middot; marker: <b>{flags}</b></div>'
            f'<div class="strip">{"".join(cells)}</div></section>'
        )
    css = (
        "body{font:14px system-ui;margin:20px;background:#fff;color:#111}section{border-top:1px solid #ccc;padding:8px 0}"
        "h3{margin:0 0 2px;font-size:16px}.meta{color:#555;font-size:12px;margin-bottom:6px}.strip{display:flex;gap:8px;flex-wrap:wrap}"
        ".cell{text-align:center;width:120px}.cap{font-weight:600}.role{font-size:11px;color:#777}"
        ".miss{width:110px;height:110px;border:2px dashed #c33;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#c33}"
        "section.missing-symbol,section.multi-clause,section.no-subject,section.no-parse{background:#fff6f6}"
        "footer{margin-top:20px;font-size:11px;color:#666}"
    )
    foot = "Pictograms: ARASAAC (arasaac.org), author Sergio Palao, property of the Government of Aragon, CC BY-NC-SA 4.0."
    path.write_text(f"<meta charset=utf-8><style>{css}</style>{''.join(rows)}<footer>{foot}</footer>")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--classes", nargs="+", default=["class2", "class6"])
    ap.add_argument("--per-class", type=int, default=20)
    ap.add_argument("--seed", type=int, default=7)
    a = ap.parse_args()
    nlp = spacy.load("en_core_web_sm")
    _, by_syn, by_kw = load_catalog()
    results = []
    for cls, text in sample(a.classes, a.per_class, a.seed):
        r = build(text, nlp, by_syn, by_kw)
        r["cls"] = cls
        results.append(r)
    for r in results:
        for s in r["slots"]:
            if s["id"] and not (IMG / f'{s["id"]}.png').exists():
                try:
                    fetch(f'https://static.arasaac.org/pictograms/{s["id"]}/{s["id"]}_300.png', IMG / f'{s["id"]}.png')
                except Exception as e:
                    s["id"], s["how"] = None, f"download failed: {e}"
    (WORK / "results.json").write_text(json.dumps(results, indent=1))
    sheet(results, WORK / "sheet.html")
    for cls in a.classes:
        rs = [r for r in results if r["cls"] == cls]
        by = {}
        for r in rs:
            by[r["status"]] = by.get(r["status"], 0) + 1
        print(cls, len(rs), by)


if __name__ == "__main__":
    main()
