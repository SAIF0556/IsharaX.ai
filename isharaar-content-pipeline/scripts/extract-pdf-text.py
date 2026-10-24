"""
Extract plain text from PDF chapters, one .txt per PDF, for `lemma:gap`.

Usage: python extract-pdf-text.py <folder of pdfs> <output folder>
Needs PyMuPDF (`pip install pymupdf`). The output is derived from copyrighted textbooks:
keep it local (it is git-ignored) and never commit or publish it.
"""
import sys
from pathlib import Path

import pymupdf


def main(src: str, out: str) -> None:
    out_dir = Path(out)
    out_dir.mkdir(parents=True, exist_ok=True)
    pdfs = sorted(Path(src).glob("*.pdf"))
    if not pdfs:
        sys.exit(f"no PDFs in {src}")
    for pdf in pdfs:
        with pymupdf.open(pdf) as doc:
            text = "\n".join(page.get_text() for page in doc)
        (out_dir / f"{pdf.stem}.txt").write_text(text, encoding="utf-8")
        print(f"{pdf.name}: {len(text.split())} words")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
