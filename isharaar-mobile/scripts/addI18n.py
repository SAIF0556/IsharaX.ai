"""Merge a nested dict of new keys into en.json and hi.json (preserving order). Usage: addI18n.py file.json"""
import argparse
import json
from pathlib import Path

I18N_DIR = Path(__file__).resolve().parents[1] / 'src' / 'i18n'


def merge(dst: dict, src: dict, lang: str, overwrite: bool, prefix: str = '') -> None:
    for k, v in src.items():
        dotted = f'{prefix}.{k}' if prefix else k
        if isinstance(v, dict) and set(v.keys()) == {'en', 'hi'} and isinstance(v[lang], str):
            existing = dst.get(k)
            if isinstance(existing, dict):
                raise SystemExit(f'{dotted} is already a namespace object; refusing to replace it with a string')
            if k in dst and existing != v[lang] and not overwrite:
                raise SystemExit(f'{dotted} ({lang}) already exists; pass --overwrite to replace')
            dst[k] = v[lang]
        elif isinstance(v, dict):
            child = dst.get(k)
            if child is not None and not isinstance(child, dict):
                raise SystemExit(f'{dotted} is already a leaf string; cannot merge namespace into it')
            merge(dst.setdefault(k, {}), v, lang, overwrite, dotted)
        else:
            raise SystemExit(f'leaf {dotted} must be {{en,hi}}')


def main() -> None:
    parser = argparse.ArgumentParser(description='Merge new en/hi keys into src/i18n/{en,hi}.json.')
    parser.add_argument('file', type=Path, help='JSON file with {en, hi} leaves')
    parser.add_argument('--overwrite', action='store_true', help='Replace existing keys whose text differs')
    args = parser.parse_args()

    with args.file.open('r', encoding='utf-8') as f:
        new = json.load(f)

    for lang in ('en', 'hi'):
        path = I18N_DIR / f'{lang}.json'
        with path.open('r', encoding='utf-8') as f:
            data = json.load(f)
        merge(data, new, lang, args.overwrite)
        with path.open('w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
            f.write('\n')


if __name__ == '__main__':
    main()
