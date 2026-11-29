#!/usr/bin/env python3
"""Copy the pictures the atlas shows from a checkout of the monuments site into this repository.

    python3 tools/sync-monument-images.py <monuments-of-india checkout>

- img/monuments/<id>.webp: the screenshot of every monument in js/monuments.js (assets/views/<id>.png
  there), as WebP at the same 800x450, for the era cards, style pages and monument pins.
- img/parts/<name>.jpg: the pictures of the 3D parts that the glossary names with `img`
  (img/<name>.jpg there). A glossary term's `view` uses a monument screenshot from img/monuments/.

The monuments site no longer deploys these folders, so the atlas keeps its own copy. Run this after
tools/sync-monuments.mjs, or when the screenshots there change. Needs Pillow.
"""
import re
import shutil
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    site = Path(sys.argv[1]).resolve()
    views, parts = site / 'assets' / 'views', site / 'img'
    if not views.is_dir() or not parts.is_dir():
        sys.exit(f'{site} has no assets/views/ or img/: is it a checkout of monuments-of-india?')

    ids = re.findall(r'"id":"([a-z0-9-]+)"', (ROOT / 'js' / 'monuments.js').read_text())
    styles = (ROOT / 'js' / 'atlas' / 'styles.js').read_text()
    terms = styles[styles.index('export const TERMS'):]
    names = sorted(set(re.findall(r"\bimg: '([a-z0-9-]+)'", terms)))

    out_views, out_parts = ROOT / 'img' / 'monuments', ROOT / 'img' / 'parts'
    out_views.mkdir(parents=True, exist_ok=True)
    out_parts.mkdir(parents=True, exist_ok=True)

    missing = []
    for id_ in ids:
        src = views / f'{id_}.png'
        if not src.exists():
            missing.append(str(src))
            continue
        with Image.open(src) as im:
            im = im.convert('RGB')
            if im.size != (800, 450):
                im = im.resize((800, 450), Image.LANCZOS)
            im.save(out_views / f'{id_}.webp', 'WEBP', quality=80, method=6)
    for name in names:
        src = parts / f'{name}.jpg'
        if not src.exists():
            missing.append(str(src))
            continue
        shutil.copyfile(src, out_parts / f'{name}.jpg')

    # Drop pictures that nothing names any more.
    keep_views, keep_parts = {f'{i}.webp' for i in ids}, {f'{n}.jpg' for n in names}
    for f in out_views.iterdir():
        if f.name not in keep_views:
            f.unlink()
    for f in out_parts.iterdir():
        if f.name not in keep_parts:
            f.unlink()

    print(f'{len(ids) - sum("views" in m for m in missing)} monument screenshots, '
          f'{len(names) - sum("views" not in m for m in missing)} part pictures')
    if missing:
        sys.exit('missing in the monuments checkout:\n  ' + '\n  '.join(missing))


if __name__ == '__main__':
    main()
