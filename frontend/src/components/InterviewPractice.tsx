import Link from "next/link";
import { interviewUrlFor } from "@/lib/interview";
import type { Catalog, InterviewPrep } from "@/lib/types";

/** Links an interview lesson to the same question in the interview panel, and to the lessons it builds on.
 *  The panel is a private Claude page, so only an admin gets the button. */
export default function InterviewPractice({
  topicId, prep, catalog, canPractise,
}: {
  topicId: string;
  prep: InterviewPrep;
  catalog: Catalog;
  canPractise: boolean;
}) {
  const related = prep.related.map((id) => catalog.topics.find((t) => t.id === id)).filter((t) => t !== undefined);
  return (
    <section className="prep-card" aria-label="Interview practice">
      {canPractise && (
        <div className="prep-go">
          <div>
            <b>Ready to say it out loud?</b>
            <p className="muted small">The interview panel opens on this question in a new tab. Speak your answer there and get a score.</p>
          </div>
          <a className="btn primary" href={interviewUrlFor(topicId)} target="_blank" rel="noopener noreferrer">
            Practise in interview panel<span aria-hidden="true">&nbsp;↗</span>
          </a>
        </div>
      )}
      <p className="small"><b>Asked for:</b> {prep.roles.join(", ")}</p>
      {related.length > 0 && (
        <p className="small"><b>Helpful lessons:</b>{" "}
          {related.map((t, i) => (
            <span key={t.id}>{i > 0 && " · "}<Link href={`/topics/${t.id}`}>{t.title}</Link></span>
          ))}
        </p>
      )}
    </section>
  );
}
