"""Find lessons whose spoken script may be out of date.

When a narration script is written, we stamp a fingerprint of the lesson it was based on
(content-source/narration/manifest.json). If the lesson changes later, the fingerprint no longer
matches and this check lists that topic, so you know to update both scripts and re-run make_audio.py.

    python content-source/scripts/check_narration.py              # report problems (exit 1 if any)
    python content-source/scripts/check_narration.py --stamp hsw01 hsw02   # "scripts now match the lesson"
    python content-source/scripts/check_narration.py --stamp-all  # same, for every topic that has scripts

Run the export first (node content-source/scripts/export.js) so content.json is current.
"""
import argparse
import hashlib
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CONTENT = ROOT / "backend" / "app" / "seed" / "content.json"
NARRATION = ROOT / "content-source" / "narration"
MANIFEST = NARRATION / "manifest.json"
LANGS = ("hi", "en")


def fingerprint(lesson: dict) -> str:
    return hashlib.sha1(json.dumps(lesson, sort_keys=True, ensure_ascii=False).encode("utf-8")).hexdigest()[:12]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--stamp", nargs="+", metavar="ID")
    ap.add_argument("--stamp-all", action="store_true")
    a = ap.parse_args()

    lessons = json.loads(CONTENT.read_text(encoding="utf-8"))["lessons"]
    stamps = json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.is_file() else {}

    if a.stamp or a.stamp_all:
        ids = list(lessons) if a.stamp_all else a.stamp
        for i in ids:
            if i not in lessons:
                print(f"unknown topic: {i}")
                return 1
            if all((NARRATION / g / f"{i}.txt").is_file() for g in LANGS):
                stamps[i] = fingerprint(lessons[i])
            elif a.stamp:
                print(f"not stamped, a script is missing: {i}")
        MANIFEST.write_text(json.dumps(dict(sorted(stamps.items())), indent=1) + "\n", encoding="utf-8")
        print(f"stamped {len(stamps)} topics")
        return 0

    stale = [i for i, h in stamps.items() if i in lessons and fingerprint(lessons[i]) != h]
    missing = [f"{g}/{i}" for i in lessons for g in LANGS if not (NARRATION / g / f"{i}.txt").is_file()]
    unstamped = [i for i in lessons if i not in stamps and all((NARRATION / g / f"{i}.txt").is_file() for g in LANGS)]
    if stale:
        print(f"LESSON CHANGED, update both scripts then --stamp ({len(stale)}): {' '.join(stale)}")
    if unstamped:
        print(f"scripts exist but not stamped ({len(unstamped)}): {' '.join(unstamped)}")
    if missing:
        print(f"no script yet ({len(missing)}): " + (" ".join(missing[:12]) + (" ..." if len(missing) > 12 else "")))
    if not (stale or unstamped):
        print("no out-of-date scripts")
    return 1 if (stale or unstamped) else 0


if __name__ == "__main__":
    sys.exit(main())
