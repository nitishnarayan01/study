"use client";

import { useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";
import type { AudioLang } from "@/lib/types";

const SPEEDS = [1, 1.25, 1.5, 2];
const LANG_NAME: Record<AudioLang, string> = { hi: "Hinglish", en: "English" };
const LANG_KEY = "lh_audio_lang";

function savedLang(langs: AudioLang[]): AudioLang {
  try {
    const v = localStorage.getItem(LANG_KEY) as AudioLang | null;
    if (v && langs.includes(v)) return v;
  } catch {
    /* storage unavailable */
  }
  return langs[0];
}

/** "Listen to this lesson" bar. Audio is only downloaded when the user asks for it. */
export default function AudioPlayer({ topicId, langs }: { topicId: string; langs: AudioLang[] }) {
  const [lang, setLang] = useState<AudioLang>(langs[0]);
  const [src, setSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLAudioElement>(null);

  // Use the language the listener picked last time (read after mount so server and browser HTML match).
  useEffect(() => { setLang(savedLang(langs)); }, [langs]);
  // Free the downloaded audio when it is replaced or the topic is left.
  useEffect(() => () => { if (src) URL.revokeObjectURL(src); }, [src]);
  useEffect(() => { if (ref.current) ref.current.playbackRate = speed; }, [speed, src]);

  async function load(l: AudioLang) {
    setLoading(true);
    setError("");
    try {
      setSrc(await api.topicAudio(topicId, l));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load the audio.");
    } finally {
      setLoading(false);
    }
  }

  function pickLang(l: AudioLang) {
    if (l === lang) return;
    setLang(l);
    try {
      localStorage.setItem(LANG_KEY, l);
    } catch {
      /* storage unavailable */
    }
    // If audio was already loaded, switch straight to the new language and start it.
    if (src) {
      setSrc(null);
      setPlaying(false);
      void load(l);
    }
  }

  return (
    <section className="audio-bar" aria-label="Listen to this lesson">
      <div className="audio-head">
        <b>Listen to this lesson</b>
        <span className="muted small">A short spoken version, handy while travelling.</span>
      </div>
      {langs.length > 1 && (
        <div className="audio-speed" role="group" aria-label="Audio language">
          {langs.map((l) => (
            <button key={l} className={`btn sm${l === lang ? " primary" : ""}`} onClick={() => pickLang(l)}
              aria-pressed={l === lang}>{LANG_NAME[l]}</button>
          ))}
        </div>
      )}
      {!src ? (
        <button className="btn primary" onClick={() => load(lang)} disabled={loading}>
          {loading ? "Loading audio…" : `▶ Play in ${LANG_NAME[lang]}`}
        </button>
      ) : (
        <div className="audio-row">
          <button className="btn primary" aria-label={playing ? "Pause audio" : "Play audio"}
            onClick={() => { const a = ref.current; if (a) { if (a.paused) void a.play(); else a.pause(); } }}>
            {playing ? "⏸ Pause" : "▶ Play"}
          </button>
          <audio ref={ref} src={src} controls autoPlay preload="auto"
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
          <div className="audio-speed" role="group" aria-label="Playback speed">
            {SPEEDS.map((s) => (
              <button key={s} className={`btn sm${s === speed ? " primary" : ""}`} onClick={() => setSpeed(s)}
                aria-pressed={s === speed}>{s}x</button>
            ))}
          </div>
        </div>
      )}
      {error && <p className="small" role="alert" style={{ color: "var(--danger)" }}>{error}</p>}
    </section>
  );
}
