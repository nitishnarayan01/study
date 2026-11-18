# Listen in Hinglish: Quick Start

Your lessons now have free Hinglish audio. Listen while commuting, travelling, or doing chores.

## What's ready
- **Phase 1**: All 44 narration scripts written (Hinglish, 450–650 words each). Audio generation in progress (~2.5 hours total).
- **Frontend player**: Shows a "Listen in Hinglish" button above each lesson. Speed control: 1x, 1.25x, 1.5x, 2x.
- **Backend endpoint**: `/api/topics/{topic_id}/audio` streams the MP3 (login required, like lessons).

## Run it now (on your computer)

```bash
# 1. Make sure you have Python 3.12+ and edge-tts installed
pip install edge-tts

# 2. Generate the remaining audio files (if not all 44 MP3s exist yet)
python content-source/scripts/make_audio.py

# 3. Start the app
docker compose up --build

# 4. Open http://localhost:3000, log in, pick a Phase 1 topic, and hit "▶ Play audio"
```

The first time you click play, the app downloads the MP3 to your phone. It plays offline after that (on your machine; the hosted site doesn't have audio yet).

## What's inside

| File/Folder | Purpose |
|---|---|
| `content-source/narration/<topic_id>.txt` | Spoken narration script. Can be edited; just re-run `make_audio.py` to update the MP3. |
| `audio/<topic_id>.mp3` | Generated MP3 (not in Git, too large). Backend serves it. |
| `content-source/scripts/make_audio.py` | Turns .txt scripts into .mp3 files using free Microsoft Hindi voices (no API key). |
| `frontend/src/components/AudioPlayer.tsx` | React player component. |
| `backend/app/routers/catalog.py` | Backend audio endpoint. |

## Add more phases

1. Write narration scripts in `content-source/narration/` (one `.txt` file per topic). Match the style of the Phase 1 examples.
2. Run `python content-source/scripts/make_audio.py <topic_id>` for a single topic, or no args for all.
3. The UI will show the play button automatically.

## Customise the voice

```bash
# List available voices
python -m edge_tts --list-voices | grep hi-IN

# Use a different voice or speed (examples)
python content-source/scripts/make_audio.py --voice hi-IN-MadhurNeural
python content-source/scripts/make_audio.py --rate -10%  # 10% slower
```

## Notes

- **Free**: No API key, no cost. Uses Microsoft's free Azure speech synthesis.
- **Offline works**: Downloaded MP3s play offline on your computer.
- **Hosted site**: The `audio/` folder is not yet included in the cloud deployment. Coming later.
- **Quality**: The voice is natural. Devanagari text reads smoothly. English tech terms stay clear.
- **Re-use**: Edit a `.txt` script, re-run the script, and the MP3 updates. Old MP3s are overwritten.
