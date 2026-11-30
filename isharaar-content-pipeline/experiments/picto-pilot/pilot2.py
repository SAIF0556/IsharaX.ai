"""
Picture Meaning pilot, round 2: sentence -> frame (spaCy) -> ARASAAC pictograms -> review page with pass/fail buttons.

Changes from round 1: names become a generic child symbol, he/she become boy/girl, "it" is left out, verbs come from a curated
list (verbs.json) and fail closed otherwise, prepositions are symbols or arrows, quoted speech becomes a speech bubble with the
quote as text, negation is a red cross over the action, plurals use the plural pictogram, and only simple statements are drawn.

Outputs go to .local/pictopilot (git-ignored; the sentences are NCERT text). Pictograms: ARASAAC, CC BY-NC-SA 4.0,
author Sergio Palao, Government of Aragon. Non-commercial use only, with attribution.

  . .local/pictopilot/venv/bin/activate
  python experiments/picto-pilot/pilot2.py --classes class2 class6 --per-class 20 --seed 11
"""
import argparse, html, json, random, re, sys
from pathlib import Path

import spacy
from nltk.corpus import wordnet as wn

sys.path.insert(0, str(Path(__file__).parent))
from pilot import ROOT, WORK, IMG, fetch, load_catalog  # noqa: E402

VERBS = {k: v for k, v in json.loads((Path(__file__).parent / "verbs.json").read_text()).items() if not k.startswith("_")}
BLOCK = {6469, 9837, 9173}  # symbols that contain Spanish text; grow this from review
PREPS = {"in": 7034, "on": 7814, "under": 7047, "behind": 5443, "with": 7064, "near": 5367, "inside": 5439}
ARROW_PREPS = {"to", "from", "at", "into", "towards", "toward"}
SPEECH = {"say", "ask", "reply", "shout", "tell", "whisper", "call", "cry", "suggest", "answer", "exclaim", "speak"}
PERSON_ID, BOY_ID, GIRL_ID = 7176, 2485, 2484


ABSTRACT = {"noun.act", "noun.cognition", "noun.attribute", "noun.state", "noun.feeling", "noun.relation", "noun.quantity",
            "noun.motive", "noun.event", "noun.process", "noun.phenomenon", "noun.time"}


def is_abstract(lemma):
    syn = wn.synsets(lemma, pos="n")
    return bool(syn) and syn[0].lexname() in ABSTRACT


def is_animate(tok):
    """Person or animal (WordNet), a pronoun for people, or a name."""
    if tok.pos_ == "PRON":
        return tok.lower_ not in ("it", "this", "that", "these", "those", "there")
    if tok.pos_ == "PROPN":
        return tok.ent_type_ not in ("GPE", "LOC", "LANGUAGE", "NORP", "EVENT", "FAC", "ORG", "WORK_OF_ART")
    for syn in wn.synsets(tok.lemma_.lower(), pos="n")[:2]:
        if syn.lexname() in ("noun.person", "noun.animal"):
            return True
    return False


def noun_symbol(tok, by_syn, by_kw):
    """Best symbol for a noun, or None to fail closed. Refuses abstract nouns and compounds with no symbol of their own."""
    if is_abstract(tok.lemma_.lower()):
        return None
    words = [c.lower_ for c in tok.children if c.dep_ == "compound"] + [tok.lemma_.lower()]
    phrase = " ".join(words)
    cands = []
    if len(words) > 1:
        if phrase not in by_kw:
            return None  # e.g. 'banana peel': drawing just 'peel' would be wrong
        cands += by_kw[phrase]
    if tok.lower_ != tok.lemma_.lower() and tok.lower_ in by_kw:
        cands += by_kw[tok.lower_]  # 'glasses' is spectacles, not 'glass'
    for syn in wn.synsets(tok.lemma_.lower(), pos="n")[:4]:
        key = f"{syn.offset():08d}-n"
        cands += by_syn.get(key, [])
    cands += by_kw.get(tok.lemma_.lower(), [])
    cands = [c for c in cands if c["_id"] not in BLOCK]
    non_verb = [c for c in cands if "verb" not in " ".join(c.get("categories") or [])]
    pick = (non_verb or cands or [None])[0]
    return pick


def slot(role, word, sid=None, kind="symbol", note=""):
    return {"role": role, "word": word, "id": sid, "kind": kind, "note": note}


def people(tok, by_syn, by_kw, role):
    """One slot per person/thing in a coordinated noun phrase ('Suresh and Gopal')."""
    out, dropped = [], []
    toks = [tok] + [c for c in tok.conjuncts]
    for t in toks:
        low = t.lower_
        if t.pos_ == "PRON":
            if low in ("he", "him", "his"):
                out.append(slot(role, t.text, BOY_ID))
            elif low in ("she", "her"):
                out.append(slot(role, t.text, GIRL_ID))
            elif low in ("it", "its", "this", "that", "these", "those", "there"):
                out.append(slot(role, t.text, None, "omitted", "'it' is not drawn"))
            else:
                c = by_kw.get({"i": "i", "me": "i", "we": "we", "us": "we", "you": "you", "they": "they", "them": "they"}.get(low, low))
                out.append(slot(role, t.text, c[0]["_id"] if c else None, "symbol" if c else "missing"))
        elif t.pos_ == "PROPN" and is_animate(t) and role in ("who", "is"):
            out.append(slot(role, t.text, PERSON_ID, "symbol", "name shown as a generic child"))
        elif t.pos_ == "PROPN":
            out.append(slot(role, t.text, None, "missing", "a place or language, not drawn"))
        else:
            c = noun_symbol(t, by_syn, by_kw)
            plural = t.tag_ in ("NNS", "NNPS")
            out.append(slot(role, t.text, c["_id"] if c else None, "symbol" if c else "missing", "plural" if plural and c else ""))
        for ch in t.children:
            if ch.dep_ in ("amod", "nummod", "poss") and ch.lower_ not in ("my", "your", "his", "her", "our", "their", "the", "a", "an"):
                dropped.append(ch.text)
    return out, dropped


def analyse(sentence, nlp, by_syn, by_kw):
    res = {"text": sentence, "slots": [], "scope": "in", "reason": "", "tense": "present", "neg": False, "dropped": [], "quote": None}
    text = sentence
    m = re.search(r"[\"“‘']([^\"”’]{2,80})[\"”’]", sentence)
    if m and len(m.group(1).split()) >= 1:
        res["quote"] = m.group(1).strip(" ,.!?")
        text = (sentence[: m.start()] + " " + sentence[m.end():]).strip(" ,.")
    doc = nlp(text)
    roots = [t for t in doc if t.dep_ == "ROOT"]
    if not roots:
        res.update(scope="out", reason="no verb found")
        return res
    r = roots[0]
    kids = list(r.children)
    subj = next((k for k in kids if k.dep_ in ("nsubj", "nsubjpass")), None)
    if subj is None and r.pos_ == "VERB" and r.tag_ == "VB":
        res.update(scope="out", reason="instruction")
        return res
    if subj is None:
        res.update(scope="out", reason="no subject")
        return res
    if any(t.dep_ in ("ccomp", "advcl", "relcl", "xcomp", "acl") for t in doc) or any(t.pos_ == "VERB" and t.dep_ == "conj" for t in doc):
        res.update(scope="out", reason="several clauses")
        return res
    auxs = [k.lower_ for k in kids if k.dep_ in ("aux", "auxpass")]
    if subj.dep_ == "nsubjpass":
        res.update(scope="out", reason="passive sentence")
        return res
    if any(a in auxs for a in ("should", "must", "may", "might", "could", "would", "can", "ought", "shall")) or any(
            t.lower_ in ("maybe", "perhaps", "probably", "if", "neither", "nor", "either") for t in doc):
        res.update(scope="out", reason="modal or uncertain (should, may, maybe, if...)")
        return res
    for t in doc:
        if t.dep_ == "prep" and (t.head is not r or not any(c.dep_ == "pobj" for c in t.children)):
            res.update(scope="out", reason=f"phrase '{t.text} ...' would be dropped")
            return res
    res["neg"] = any(k.dep_ == "neg" for k in kids) or any(t.lower_ in ("no", "never", "nothing", "nobody", "none") for t in doc)
    if r.tag_ == "VBD" or any(a in auxs for a in ("did", "was", "were", "had")):
        res["tense"] = "past"
    if "will" in auxs:
        res["tense"] = "future"
    copula = r.lemma_ == "be"
    if not copula and not is_animate(subj):
        res.update(scope="out", reason="the doer is a thing, but action symbols show people")
        return res
    who, d1 = people(subj, by_syn, by_kw, "who")
    res["slots"] += who
    res["dropped"] += d1
    if copula:
        pred = next((k for k in kids if k.dep_ in ("attr", "acomp", "pobj")), None)
        if pred is not None and pred.pos_ in ("NOUN", "PROPN", "PRON"):
            ps, d2 = people(pred, by_syn, by_kw, "is")
            res["slots"].append(slot("is", "is", None, "equals"))
            res["slots"] += ps
            res["dropped"] += d2
        elif pred is not None:
            res.update(scope="out", reason="describes a quality (is + adjective)")
            return res
        else:
            res.update(scope="out", reason="state sentence")
            return res
    else:
        prt = next((k for k in kids if k.dep_ == "prt"), None)
        verb_id = None
        if prt is not None:
            pv = by_kw.get(f"{r.lemma_.lower()} {prt.lower_}")
            verb_id = pv[0]["_id"] if pv else None
        verb_id = verb_id or VERBS.get(r.lemma_.lower())
        v = slot("does", r.text + (" " + prt.text if prt is not None else ""), verb_id, "symbol" if verb_id else "missing",
                 "" if verb_id else "verb not in the reviewed list")
        res["slots"].append(v)
        obj = next((k for k in kids if k.dep_ in ("dobj", "obj")), None)
        if obj is not None:
            os_, d3 = people(obj, by_syn, by_kw, "what")
            res["slots"] += os_
            res["dropped"] += d3
        for k in kids:
            if k.dep_ == "prep":
                pobj = next((c for c in k.children if c.dep_ == "pobj"), None)
                if pobj is None:
                    continue
                pl = k.lower_
                if pl in PREPS:
                    res["slots"].append(slot("prep", k.text, PREPS[pl]))
                elif pl in ARROW_PREPS:
                    res["slots"].append(slot("prep", k.text, None, "arrow"))
                else:
                    res.update(scope="out", reason=f"preposition '{k.text}' has no symbol")
                    return res
                ps, d4 = people(pobj, by_syn, by_kw, "where")
                res["slots"] += ps
                res["dropped"] += d4
    if res["quote"]:
        if r.lemma_.lower() not in SPEECH:
            res.update(scope="out", reason="quote without a speech verb")
            return res
        res["slots"].append(slot("says", res["quote"], None, "bubble"))
    elif r.lemma_.lower() in SPEECH and not any(s["role"] in ("what",) for s in res["slots"]):
        pass
    res["dropped"] = sorted(set(res["dropped"]))
    res["missing"] = [s["word"] for s in res["slots"] if s["kind"] == "missing"]
    return res


def sample_in_scope(cls, per, seed, nlp, by_syn, by_kw):
    rng = random.Random(seed)
    texts = set()
    for line in (ROOT / ".local" / "picturemeaning" / cls / "cache.jsonl").read_text().splitlines():
        try:
            texts.add(json.loads(line)["text"])
        except Exception:
            pass
    texts = sorted(texts)
    rng.shuffle(texts)
    kept, seen, outs = [], 0, {}
    for t in texts:
        if re.search(r"_{2,}|\d", t):
            continue
        seen += 1
        a = analyse(t, nlp, by_syn, by_kw)
        a["cls"] = cls
        if a["scope"] == "in":
            kept.append(a)
        else:
            outs[a["reason"]] = outs.get(a["reason"], 0) + 1
        if len(kept) >= per:
            break
    return kept, seen, outs


def image_for(slot_):
    sid = slot_["id"]
    plural = slot_["note"] == "plural"
    name = f"{sid}_p.png" if plural else f"{sid}.png"
    p = IMG / name
    if not p.exists():
        try:
            if plural:
                fetch(f"https://api.arasaac.org/api/pictograms/{sid}?download=false&plural=true&color=true", p)
            else:
                fetch(f"https://static.arasaac.org/pictograms/{sid}/{sid}_300.png", p)
        except Exception:
            if plural:
                return image_for({**slot_, "note": ""})
            return None
    return name


def render(results, path):
    css = """
:root{--bg:#fff;--fg:#111;--mut:#666;--line:#ccc}
body{font:14px system-ui;margin:16px;background:var(--bg);color:var(--fg)}
header{position:sticky;top:0;background:#fff;border-bottom:1px solid var(--line);padding:8px 0;z-index:3}
section{border-top:1px solid var(--line);padding:10px 0}
h3{margin:0 0 4px;font-size:16px}.meta{color:var(--mut);font-size:12px;margin-bottom:6px}
.strip{display:flex;gap:6px;flex-wrap:wrap;align-items:flex-end}
.cell{text-align:center;width:112px;position:relative}.cell img{width:104px;height:104px;object-fit:contain}
.cap{font-weight:600;font-size:13px}.role{font-size:11px;color:#888}
.chip{background:#eef;border:1px solid #99c;border-radius:8px;padding:6px 8px;font-weight:600}
.miss{width:104px;height:104px;border:2px dashed #c33;color:#c33;display:flex;align-items:center;justify-content:center;font-size:12px}
.bubble{max-width:240px;border:2px solid #333;border-radius:14px;padding:8px 10px;font-size:15px}
.arrow{font-size:34px;align-self:center}
.x{position:absolute;left:4px;top:0;width:104px;height:104px;font-size:100px;line-height:104px;color:#d22;font-weight:700;opacity:.85}
.btns button{font:600 13px system-ui;padding:6px 14px;margin-right:6px;border:1px solid #888;border-radius:6px;background:#fff;cursor:pointer}
.btns button.on.pass{background:#cfe9d4;border-color:#2a7}.btns button.on.fail{background:#f6d0d0;border-color:#c33}.btns button.on.unsure{background:#fbeab8;border-color:#c90}
footer{margin:18px 0;font-size:11px;color:#666}
"""
    secs = []
    for i, r in enumerate(results):
        cells = []
        marker = {"past": "&larr; before", "present": "now", "future": "will &rarr;"}[r["tense"]]
        cells.append(f'<div class="cell"><div class="chip">{marker}</div><div class="role">time</div></div>')
        for s in r["slots"]:
            if s["kind"] == "omitted":
                continue
            if s["kind"] == "bubble":
                cells.append(f'<div class="cell" style="width:auto"><div class="bubble">&ldquo;{html.escape(s["word"])}&rdquo;</div><div class="role">says</div></div>')
                continue
            if s["kind"] == "arrow":
                cells.append('<div class="arrow">&rarr;</div>')
                continue
            if s["kind"] == "equals":
                cells.append('<div class="arrow">=</div>')
                continue
            img = image_for(s) if s["id"] else None
            if img:
                inner = f'<img src="img/{img}" alt="{html.escape(s["word"])}">'
                if s["role"] == "does" and r["neg"]:
                    inner += '<div class="x">&times;</div>'
            else:
                inner = f'<div class="miss">{html.escape(s["word"])}<br>no symbol</div>'
            note = f'<div class="role">{html.escape(s["note"])}</div>' if s["note"] and s["note"] != "plural" else f'<div class="role">{s["role"]}</div>'
            cells.append(f'<div class="cell">{inner}<div class="cap">{html.escape(s["word"])}</div>{note}</div>')
        flags = []
        if r["neg"]:
            flags.append("NOT")
        if r["dropped"]:
            flags.append("left out: " + ", ".join(r["dropped"]))
        if r.get("missing"):
            flags.append("no symbol: " + ", ".join(r["missing"]))
        secs.append(
            f'<section data-i="{i}"><h3>{html.escape(r["cls"])} &middot; {html.escape(r["text"])}</h3>'
            f'<div class="meta">{html.escape(" · ".join(flags)) or "all words drawn"}</div>'
            f'<div class="strip">{"".join(cells)}</div>'
            f'<div class="btns" style="margin-top:8px"><button class="pass">Same meaning</button><button class="fail">Wrong or unclear</button><button class="unsure">Unsure</button></div></section>'
        )
    js = """
const KEY='pilot2-review';let st={};try{st=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const secs=[...document.querySelectorAll('section')];
function paint(){secs.forEach(s=>{const v=st[s.dataset.i];s.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.className.split(' ')[0]===v))});
 const n={pass:0,fail:0,unsure:0};Object.values(st).forEach(v=>n[v]++);document.getElementById('tally').textContent=`same meaning ${n.pass} | wrong ${n.fail} | unsure ${n.unsure} | not reviewed ${secs.length-n.pass-n.fail-n.unsure}`}
secs.forEach(s=>s.querySelectorAll('button').forEach(b=>b.onclick=()=>{st[s.dataset.i]=b.className.split(' ')[0];try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}paint()}));
document.getElementById('copy').onclick=()=>{const out=secs.map(s=>({sentence:s.querySelector('h3').textContent,verdict:st[s.dataset.i]||null}));const t=JSON.stringify(out,null,1);
 (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).catch(()=>{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove()});document.getElementById('tally').textContent+=' | copied'};
paint();
"""
    head = ('<header><b>Picture Meaning pilot, round 2</b> &middot; does the picture mean the same as the sentence? '
            '<span id="tally"></span> <button id="copy">Copy my results</button></header>')
    foot = "Pictograms: ARASAAC (arasaac.org), author Sergio Palao, property of the Government of Aragon, CC BY-NC-SA 4.0. Non-commercial use only."
    path.write_text(f'<meta charset="utf-8"><title>Pilot review</title><style>{css}</style>{head}{"".join(secs)}<footer>{foot}</footer><script>{js}</script>')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--classes", nargs="+", default=["class2", "class6"])
    ap.add_argument("--per-class", type=int, default=20)
    ap.add_argument("--seed", type=int, default=11)
    a = ap.parse_args()
    nlp = spacy.load("en_core_web_sm")
    _, by_syn, by_kw = load_catalog()
    allres, summary = [], {}
    for c in a.classes:
        kept, seen, outs = sample_in_scope(c, a.per_class, a.seed, nlp, by_syn, by_kw)
        allres += kept
        full = sum(1 for r in kept if not r.get("missing"))
        summary[c] = {"examined": seen, "in_scope": len(kept), "all_words_drawn": full, "out_of_scope": outs}
    (WORK / "results2.json").write_text(json.dumps(allres, indent=1))
    render(allres, WORK / "review.html")
    print(json.dumps(summary, indent=1))


if __name__ == "__main__":
    main()
