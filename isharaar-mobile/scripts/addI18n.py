"""Merge a nested dict of new keys into en.json and hi.json (preserving order). Usage: addI18n.py file.json"""
import json, sys
new = json.load(open(sys.argv[1]))
for lang in ('en', 'hi'):
    path = f'src/i18n/{lang}.json'
    data = json.load(open(path))
    def merge(dst, src):
        for k, v in src.items():
            if isinstance(v, dict) and lang in v and isinstance(v[lang], str) is False and False:
                pass
            if isinstance(v, dict) and set(v.keys()) == {'en', 'hi'} :
                dst[k] = v[lang]
            elif isinstance(v, dict):
                merge(dst.setdefault(k, {}), v)
            else:
                raise SystemExit(f'leaf {k} must be {{en,hi}}')
    merge(data, new)
    json.dump(data, open(path, 'w'), ensure_ascii=False, indent=2)
    open(path, 'a').write('\n')
