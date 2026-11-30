"""Build a candidate sheet for the most common verbs so one pictogram sense can be chosen per verb (written to .local only)."""
import collections, html, json, sys
from pathlib import Path
import spacy
sys.path.insert(0, str(Path(__file__).parent))
from pilot import ROOT, WORK, IMG, fetch, load_catalog

nlp = spacy.load("en_core_web_sm")
counts = collections.Counter()
for c in ["class1", "class2", "class3", "class6"]:
    texts = set()
    for line in (ROOT / ".local" / "picturemeaning" / c / "cache.jsonl").read_text().splitlines():
        try: texts.add(json.loads(line)["text"])
        except Exception: pass
    for d in nlp.pipe(sorted(texts)):
        for t in d:
            if t.dep_ == "ROOT" and t.pos_ == "VERB" and any(k.dep_ in ("nsubj", "nsubjpass") for k in t.children):
                counts[t.lemma_.lower()] += 1
top = [v for v, _ in counts.most_common(70)]
print(len(counts), "distinct verbs; top:", counts.most_common(70))
items, by_syn, by_kw = load_catalog()
VERBY = {"verb", "usual verbs", "movement", "physical exercise", "human response"}
rows = []
cand_map = {}
for v in top:
    c = [i for i in by_kw.get(v, []) if VERBY & set(i.get("categories") or [])]
    c = c or by_kw.get(v, [])
    c = c[:6]
    cand_map[v] = [i["_id"] for i in c]
    cells = []
    for i in c:
        p = IMG / f'{i["_id"]}.png'
        if not p.exists():
            try: fetch(f'https://static.arasaac.org/pictograms/{i["_id"]}/{i["_id"]}_300.png', p)
            except Exception: continue
        meaning = next((k.get("meaning", "") for k in i["keywords"] if k["keyword"].lower() == v), "")[:70]
        cells.append(f'<div class=c><img src="img/{i["_id"]}.png" width=90><div>{i["_id"]}</div><small>{html.escape(meaning)}</small></div>')
    rows.append(f'<section><b>{v}</b> ({counts[v]})<div class=s>{"".join(cells) or "no verb symbol"}</div></section>')
css = "body{font:13px system-ui;margin:12px}section{border-top:1px solid #ccc;padding:4px 0}.s{display:flex;gap:6px}.c{width:100px;text-align:center}small{display:block;color:#666;font-size:10px;line-height:1.1}"
(WORK / "verbs.html").write_text(f"<meta charset=utf-8><style>{css}</style>{''.join(rows)}")
(WORK / "verb_candidates.json").write_text(json.dumps(cand_map))
