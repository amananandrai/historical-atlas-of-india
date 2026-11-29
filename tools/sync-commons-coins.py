#!/usr/bin/env python3
"""Download the Wikimedia Commons pictures of coins in js/atlas/coins.js into img/coins/<id>.webp.

    python3 tools/sync-commons-coins.py

Each Commons coin's `from` is the file's 500-pixel thumbnail, a size Commons keeps ready for reuse. The
atlas keeps its own copy so that its pages don't lean on Commons' servers, which limit how often one
address may fetch, and whose thumbnail address has changed before. The pictures keep the licence their
authors gave them, credited on the page. Needs Pillow, curl and node (to read the list). A file already
there is left alone; delete it to fetch it again.
"""
import io
import json
import subprocess
import time
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
# Commons asks automated clients to name themselves.
AGENT = 'HistoricalAtlasOfIndia-image-sync/1.0 (static educational site; a few files at a time)'


def main():
    coins = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
import { COINS } from './js/atlas/coins.js';
console.log(JSON.stringify(COINS.filter((c) => c.from).map((c) => ({ id: c.id, img: c.img, from: c.from }))));
"""], cwd=ROOT))
    for c in coins:
        out = ROOT / c['img']
        if out.exists():
            continue
        for wait in (0, 30, 90):
            time.sleep(wait)
            got = subprocess.run(['curl', '-sf', '-A', AGENT, c['from']], capture_output=True)
            if got.returncode == 0:
                break
        else:
            raise SystemExit(f"{c['id']}: could not fetch {c['from']}")
        im = Image.open(io.BytesIO(got.stdout))
        im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
        im.thumbnail((500, 500))
        out.parent.mkdir(parents=True, exist_ok=True)
        im.save(out, 'WEBP', quality=82)
        print(f"{c['img']}: {im.size[0]}x{im.size[1]}, {out.stat().st_size // 1024} KB")
        time.sleep(2)


if __name__ == '__main__':
    main()
