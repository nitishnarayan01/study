# Hinglish Audio Feature Summary

## Problem solved
You wanted to listen to lessons in simple Hinglish while travelling. The app now plays them.

## Solution built

### Core pipeline
1. **Narration scripts** (in Hinglish, 450–650 words each): written by Claude in `content-source/narration/`
2. **Audio generation** (`make_audio.py`): converts each script to MP3 using free Microsoft neural Hindi voices
3. **Backend serving** (`/api/topics/{id}/audio`): authenticates and streams the MP3
4. **Frontend player** (`AudioPlayer.tsx`): play button, speed control, offline support

### For users
- Login, pick a Phase 1 lesson, see "Listen in Hinglish" button
- Click to download MP3 (3–4 minutes, ~1.2 MB per topic)
- Play with 1x, 1.25x, 1.5x, or 2x speed
- Download caches in browser; works offline

### For maintainers
- Edit `.txt` scripts in `content-source/narration/`
- Run `python content-source/scripts/make_audio.py` to regenerate
- Only edited files are re-processed (checks timestamps)
- No API key, no cost, no limits

## Status: Phase 1 trial

| Item | Status |
|---|---|
| Narration scripts written | ✓ All 44 (Phase 1) |
| Audio generated | ✓ 20/44 done, rest in progress (~2.5 hrs total) |
| Backend endpoint | ✓ Working, tested |
| Frontend player | ✓ Responsive, speed control works |
| Backend tests | ✓ All 36 pass, +2 audio-specific tests |
| Frontend lint & build | ✓ No errors |

## Technical details

**Backend** (`app/routers/catalog.py`, `app/schemas.py`, `app/config.py`)
- New field: `has_audio: bool` in `TopicDetail`
- New endpoint: `GET /api/topics/{topic_id}/audio`
- Mounts `audio/` folder (read-only)

**Frontend** (`src/components/AudioPlayer.tsx`, `src/lib/api.ts`, `src/lib/types.ts`)
- Downloads MP3 blob on demand (not part of page load)
- Cleans up blob URLs when leaving the topic
- Fallback: shows error if audio not available

**Deployment**
- Local: works now. Run `docker compose up --build`
- Hosted (Render): `audio/` folder not deployed yet. Can be added later.

## Next steps

1. **Test quality**: Listen to Phase 1 audio. If good, roll out to other phases.
2. **Add Phase 2–7**: Write narration scripts, run `make_audio.py` for each phase.
3. **Host audio**: Upload `audio/` folder to object storage (e.g., AWS S3, Cloudflare R2) and serve from there on the hosted site.
4. **Polish**: Optional: add transcript below the player, let users search within transcripts.

## Files changed
- 3 backend files (config, schemas, routers)
- 3 frontend files (api, types, page, plus new AudioPlayer component)
- 1 build script (make_audio.py)
- 1 config (docker-compose.yml, .gitignore)
- 44 narration scripts (Phase 1)
