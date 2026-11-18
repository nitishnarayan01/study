"use client";

import { useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";

const SPEEDS = [1, 1.25, 1.5, 2];

/** "Listen in Hinglish" bar. The audio is only downloaded when the user asks for it. */
export default function AudioPlayer({ topicId }: { topicId: string }) {
  const [src, setSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [speed, setSpeed] = useState(1);
  const ref = useRef<HTMLAudioElement>(null);

  // Free the downloaded audio when leaving the topic.
  useEffect(() => () => { if (src) URL.revokeObjectURL(src); }, [src]);
  useEffect(() => { if (ref.current) ref.current.playbackRate = speed; }, [speed, src]);

  async function load() {
    setLoading(true);
    setError("");
    try {
      setSrc(await api.topicAudio(topicId));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load the audio.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="audio-bar" aria-label="Listen to this lesson">
      <div className="audio-head">
        <b>Listen in Hinglish</b>
        <span className="muted small">A short spoken version of this lesson, handy while travelling.</span>
      </div>
      {!src ? (
        <button className="btn primary" onClick={load} disabled={loading}>
          {loading ? "Loading audio…" : "▶ Play audio"}
        </button>
      ) : (
        <div className="audio-row">
          <audio ref={ref} src={src} controls autoPlay preload="auto" />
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
