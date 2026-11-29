#!/usr/bin/env python3
"""Download the paintings of rulers that js/atlas/portraits.js lists into img/portraits/<id>.webp.

    python3 tools/sync-portrait-images.py

Each painting's `from` is the Smithsonian's open-access image (CC0). The atlas keeps its own copy because
the Smithsonian's image server answers a browser with a check page rather than the image, so a picture
linked straight to it would not show. Pictures are saved at most 900 pixels on their longer side. Needs
Pillow, curl and node (to read the list). A file already there is left alone; delete it to fetch it again.
"""
import io
import json
import subprocess
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent


def main():
    portraits = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
import { PORTRAITS } from './js/atlas/portraits.js';
console.log(JSON.stringify(PORTRAITS.map((p) => ({ id: p.id, img: p.img, from: p.from }))));
"""], cwd=ROOT))
    for p in portraits:
        out = ROOT / p['img']
        if out.exists():
            continue
        data = subprocess.run(['curl', '-sf', p['from']], capture_output=True, check=True).stdout
        im = Image.open(io.BytesIO(data)).convert('RGB')
        im.thumbnail((900, 900))
        out.parent.mkdir(parents=True, exist_ok=True)
        im.save(out, 'WEBP', quality=82)
        print(f"{p['img']}: {im.size[0]}x{im.size[1]}, {out.stat().st_size // 1024} KB")


if __name__ == '__main__':
    main()
