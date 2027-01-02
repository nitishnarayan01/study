"use client";

import { api } from "./api";
import type { ProgMap } from "./curriculum";
import type { Catalog, PrivateAnswer, TopicDetail } from "./types";

/**
 * Cache for data that rarely changes while you study, so pages don't wait for the server again.
 * The course list and each topic's status are also kept in this browser, so the next visit shows them
 * straight away while fresh data loads. Notes and private answers are never kept there.
 * Everything is cleared on log out or when a different user signs in.
 */
const STORE_KEY = "lh_learning";

let owner: number | null = null;
let catalog: Catalog | null = null;
/** The copy saved on the last visit: fine to show, but still fetch a fresh one. */
let storedCatalog: Catalog | null = null;
let catalogReq: Promise<Catalog> | null = null;
let progress: ProgMap | null = null;
/** True once progress has come from the server in this tab, so it's safe to edit. */
let progressLive = false;
let answers: PrivateAnswer[] | null = null;
const topics = new Map<string, TopicDetail>();
const topicReqs = new Map<string, Promise<TopicDetail>>();

export function bindCacheTo(userId: number) {
  if (owner !== userId) {
    clearCache(false);
    owner = userId;
    restore(userId);
  }
}

/** Show what this browser saved on the last visit. */
function restore(userId: number) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) ?? "null");
    if (saved?.owner === userId && saved.catalog?.topics && saved.progress) {
      storedCatalog = saved.catalog;
      progress = saved.progress;
    } else {
      localStorage.removeItem(STORE_KEY);
    }
  } catch {
    /* storage unavailable or damaged: load from the server as usual */
  }
}

function store() {
  const shown = catalog ?? storedCatalog;
  if (owner === null || !shown || !progress || !progressLive) return;
  const light = Object.fromEntries(
    Object.entries(progress).map(([id, p]) => [id, { ...p, notes: "", key_points: [] }]),
  );
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ owner, catalog: shown, progress: light }));
  } catch {
    /* storage full or unavailable */
  }
}

export function clearCache(stored = true) {
  if (stored) {
    try {
      localStorage.removeItem(STORE_KEY);
    } catch {
      /* storage unavailable */
    }
  }
  owner = null;
  catalog = null;
  storedCatalog = null;
  catalogReq = null;
  progress = null;
  progressLive = false;
  answers = null;
  topics.clear();
  topicReqs.clear();
}

export const peekCatalog = () => catalog ?? storedCatalog;
export const isProgressLive = () => progressLive;
export const peekProgress = () => progress;
export const peekTopic = (id: string) => topics.get(id) ?? null;

export function rememberProgress(p: ProgMap) {
  progress = p;
  store();
}

export function loadCatalog(): Promise<Catalog> {
  if (catalog) return Promise.resolve(catalog);
  if (!catalogReq) {
    catalogReq = api.catalog()
      .then((c) => { catalog = c; store(); return c; })
      .finally(() => { catalogReq = null; });
  }
  return catalogReq;
}

export async function loadProgress(): Promise<ProgMap> {
  const forUser = owner;
  const list = await api.myProgress();
  if (owner !== forUser) return {}; // signed out or switched user while waiting
  progressLive = true;
  progress = Object.fromEntries(list.map((x) => [x.topic_id, x]));
  store();
  return progress;
}

export function loadTopic(id: string): Promise<TopicDetail> {
  const hit = topics.get(id);
  if (hit) return Promise.resolve(hit);
  let req = topicReqs.get(id);
  if (!req) {
    req = api.topic(id)
      .then((t) => { topics.set(id, t); return t; })
      .finally(() => { topicReqs.delete(id); });
    topicReqs.set(id, req);
  }
  return req;
}

/** Fetch a topic in the background so opening it next is instant. Errors are ignored. */
export function prefetchTopic(id: string) {
  if (!topics.has(id)) loadTopic(id).catch(() => undefined);
}

export const peekAnswers = () => answers;

export async function loadAnswers(): Promise<PrivateAnswer[]> {
  return answers ?? (answers = await api.myAnswers());
}

export async function saveAnswers(list: PrivateAnswer[]): Promise<PrivateAnswer[]> {
  return (answers = await api.saveAnswers(list));
}
