"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "./api";
import { isProgressLive, loadCatalog, loadProgress, peekCatalog, peekProgress, rememberProgress, bindCacheTo } from "./cache";
import type { ProgMap } from "./curriculum";
import type { Catalog, Progress, User } from "./types";

/**
 * Loads the catalog and the signed-in user's progress, and saves status changes.
 * Shows cached data straight away and refreshes it quietly in the background.
 * `fresh` is false while progress is only the copy saved on the last visit, which has no notes:
 * wait for it before changing progress based on what is shown.
 */
export function useLearning(user: User | null) {
  if (user) bindCacheTo(user.id);
  const [catalog, setCatalog] = useState<Catalog | null>(() => (user ? peekCatalog() : null));
  const [prog, setProgState] = useState<ProgMap>(() => (user ? peekProgress() ?? {} : {}));
  const [fresh, setFresh] = useState(() => !!user && isProgressLive());
  const [error, setError] = useState("");

  const setProg = useCallback((next: ProgMap | ((p: ProgMap) => ProgMap)) => {
    setProgState((p) => {
      const value = typeof next === "function" ? next(p) : next;
      rememberProgress(value);
      return value;
    });
  }, []);

  useEffect(() => {
    if (!user) return;
    let live = true;
    // On a page reload the user arrives after the first draw, so pick up saved data here.
    const saved = peekCatalog();
    if (saved) {
      setCatalog(saved);
      setProgState(peekProgress() ?? {});
    }
    Promise.all([loadCatalog(), loadProgress()])
      .then(([c, p]) => {
        if (!live) return;
        setCatalog(c);
        setProgState(p);
        setFresh(true);
      })
      .catch((e) => live && setError(e instanceof Error ? e.message : "Couldn't load your courses."));
    return () => { live = false; };
  }, [user]);

  const setStatus = useCallback(async (topicId: string, status: number) => {
    setProg((p) => ({
      ...p,
      [topicId]: { ...(p[topicId] ?? { topic_id: topicId, confidence: 0, key_points: [], notes: "" }), status },
    }));
    try {
      const saved: Progress = await api.saveProgress(topicId, { status });
      setProg((p) => ({ ...p, [topicId]: saved }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Couldn't save.");
    }
  }, [setProg]);

  return { catalog, prog, fresh, setProg, error, setStatus };
}
