"""Turn Hinglish narration scripts into MP3 files.

Reads  content-source/narration/<topic id>.txt
Writes audio/<topic id>.mp3   (the backend serves these)

Free: uses the `edge-tts` package (Microsoft neural Hindi voices, no API key).
Only redoes files whose script changed. Use --force to redo all.

    pip install edge-tts
    python content-source/scripts/make_audio.py            # all scripts
    python content-source/scripts/make_audio.py hsw01 hsw02
    python content-source/scripts/make_audio.py --voice hi-IN-MadhurNeural
"""
import argparse
import asyncio
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "content-source" / "narration"
OUT = ROOT / "audio"


async def make(txt: Path, voice: str, rate: str) -> None:
    out = OUT / f"{txt.stem}.mp3"
    tmp = out.with_suffix(".part")
    await edge_tts.Communicate(txt.read_text(encoding="utf-8"), voice, rate=rate).save(str(tmp))
    tmp.replace(out)


async def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("ids", nargs="*", help="topic ids; default is every script")
    ap.add_argument("--voice", default="hi-IN-SwaraNeural")
    ap.add_argument("--rate", default="-5%", help="speaking speed, e.g. -10%% slower")
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args()

    OUT.mkdir(exist_ok=True)
    files = [SRC / f"{i}.txt" for i in a.ids] if a.ids else sorted(SRC.glob("*.txt"))
    failed = 0
    for txt in files:
        out = OUT / f"{txt.stem}.mp3"
        if not txt.is_file():
            print(f"missing script: {txt.name}")
            failed += 1
        elif not a.force and out.is_file() and out.stat().st_mtime >= txt.stat().st_mtime:
            print(f"skip   {txt.stem} (up to date)")
        else:
            try:
                await make(txt, a.voice, a.rate)
                print(f"made   {txt.stem}")
            except Exception as e:  # network hiccup: keep going, rerun later
                print(f"FAILED {txt.stem}: {e}")
                failed += 1
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
