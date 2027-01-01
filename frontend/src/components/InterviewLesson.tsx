"use client";

import { useEffect, useState } from "react";
import { loadAnswers, peekAnswers, saveAnswers } from "@/lib/cache";
import { interviewUrlFor, topicTestUrlFor } from "@/lib/interview";
import type { Lesson, PrivateAnswer } from "@/lib/types";

/** An interview lesson: the full answer, its technical points, then practice and test. Nothing else.
 *  The answer belongs to one person. They load it once from a file, and the server returns it only to them.
 *  The interview panel is a private Claude page, so only an admin gets its buttons. */
export default function InterviewLesson({ topicId, lesson, isAdmin }: { topicId: string; lesson: Lesson; isAdmin: boolean }) {
  const [answers, setAnswers] = useState<PrivateAnswer[] | null>(peekAnswers);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    loadAnswers().then(setAnswers).catch((e) => setMsg(e instanceof Error ? e.message : "Couldn't load your answer."));
  }, []);

  async function onFile(file: File | undefined) {
    if (!file) return;
    setMsg("Loading…");
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data?.answers)) throw new SyntaxError();
      const saved = await saveAnswers(data.answers);
      setAnswers(saved);
      setMsg(`Done. ${saved.length} answers are in your lessons.`);
    } catch (e) {
      setMsg(e instanceof SyntaxError ? "This is not an answers file. Choose my-answers.json." : e instanceof Error ? e.message : "Couldn't load the file.");
    }
  }

  const mine = answers?.find((a) => a.topic_id === topicId);
  const points = mine?.points.length ? mine.points : lesson.sections.flatMap((s) => s.gloss ?? []);
  const picker = (label: string, cls: string) => (
    <label className={`btn iq-file ${cls}`}>
      {label}
      <input type="file" accept=".json,application/json" onChange={(e) => { onFile(e.target.files?.[0]); e.target.value = ""; }} />
    </label>
  );

  return (
    <div className="iq">
      {mine && (
        <section className="iq-answer">
          <h2>Full answer</h2>
          {mine.answer.split(/\n+/).filter(Boolean).map((t, i) => <p key={i}>{t}</p>)}
        </section>
      )}
      {answers && !mine && isAdmin && (
        <section className="iq-load">
          <p><b>Your full answers are not here yet.</b></p>
          <p>Choose the file my-answers.json once. Your answers then show in every question, and only your login can see them.</p>
          {picker("Choose file", "primary")}
        </section>
      )}
      {points.length > 0 && (
        <section>
          <h2>Technical points</h2>
          <dl className="iq-points">
            {points.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}
          </dl>
        </section>
      )}
      {isAdmin && (
        <div className="iq-go">
          <a className="btn primary" href={interviewUrlFor(topicId)} target="_blank" rel="noopener noreferrer">
            Practise this question<span aria-hidden="true">&nbsp;↗</span>
          </a>
          <a className="btn" href={topicTestUrlFor(topicId)} target="_blank" rel="noopener noreferrer">
            Take topic test<span aria-hidden="true">&nbsp;↗</span>
          </a>
          {mine && picker("Update answers", "ghost")}
        </div>
      )}
      {msg && <p className="muted small" role="status">{msg}</p>}
    </div>
  );
}
