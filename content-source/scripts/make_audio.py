"""Turn narration scripts (Hinglish and Indian English) into MP3 files.

Reads  content-source/narration/<lang>/<topic id>.txt    lang: hi (Hinglish) or en (Indian English)
Writes audio/<lang>/<topic id>.mp3   (the backend serves these)

Free: uses the `edge-tts` package (Microsoft neural voices, no API key).
Only redoes files whose script changed. Use --force to redo all.

    pip install edge-tts
    python content-source/scripts/make_audio.py                     # every script, both languages
    python content-source/scripts/make_audio.py hsw01 hsw02         # just these topics
    python content-source/scripts/make_audio.py --lang en           # only English
    python content-source/scripts/make_audio.py --voice hi-IN-MadhurNeural --lang hi --force
"""
import argparse
import asyncio
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parents[2]
NARRATION = ROOT / "content-source" / "narration"
AUDIO = ROOT / "audio"
VOICES = {"hi": "hi-IN-SwaraNeural", "en": "en-IN-NeerjaNeural"}


async def make(txt: Path, out: Path, voice: str, rate: str) -> None:
    tmp = out.with_suffix(".part")
    await edge_tts.Communicate(txt.read_text(encoding="utf-8"), voice, rate=rate).save(str(tmp))
    tmp.replace(out)


async def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("ids", nargs="*", help="topic ids; default is every script")
    ap.add_argument("--lang", choices=sorted(VOICES), action="append", help="hi or en; default both")
    ap.add_argument("--voice", help="override the voice (use with one --lang)")
    ap.add_argument("--rate", default="-5%", help="speaking speed, e.g. -10%% slower")
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args()

    langs = a.lang or sorted(VOICES)
    failed = 0
    for lang in langs:
        (AUDIO / lang).mkdir(parents=True, exist_ok=True)
        src = NARRATION / lang
        files = [src / f"{i}.txt" for i in a.ids] if a.ids else sorted(src.glob("*.txt"))
        for txt in files:
            out = AUDIO / lang / f"{txt.stem}.mp3"
            tag = f"{lang}/{txt.stem}"
            if not txt.is_file():
                print(f"missing script: {tag}")
                failed += 1
            elif not a.force and out.is_file() and out.stat().st_mtime >= txt.stat().st_mtime:
                print(f"skip   {tag} (up to date)")
            else:
                try:
                    await make(txt, out, a.voice or VOICES[lang], a.rate)
                    print(f"made   {tag}")
                except Exception as e:  # network hiccup: keep going, rerun later
                    print(f"FAILED {tag}: {e}")
                    failed += 1
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
