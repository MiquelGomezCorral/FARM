#!/usr/bin/env python3
"""Join the part files of src/ into the deck.

python3 assemble.py            index.html, every part
python3 assemble.py farm-a     preview-farm-a.html: head, that part alone, tail
"""

import sys
from pathlib import Path

here = Path(__file__).resolve().parent
files = sorted((here / "src").glob("*.html"))
part = sys.argv[1] if len(sys.argv) > 1 else ""
if part:
    files = [f for f in files if f.name[:2] in ("00", "99") or f.stem.split("-", 1)[1] == part]
    if len(files) != 3:
        sys.exit(f"no part named {part!r} in src/")
out = here / (f"preview-{part}.html" if part else "index.html")
out.write_text("".join(f.read_text(encoding="utf-8") for f in files), encoding="utf-8")
print(f"{out.name}: {', '.join(f.name for f in files)}")
