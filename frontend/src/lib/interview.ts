/** Mock interview tool. It is a private Claude page, so it only opens for its owner while signed in to Claude.
 *  The AI runs there, on the owner's Claude plan; this site holds no API key. */
export const INTERVIEW_URL = "https://claude.ai/artifact/LY1xmE1gbN6dBQArjifbGc";

/** Opens the tool on one question. It finds the question by the lesson's topic id (iq-...). */
export const interviewUrlFor = (topicId: string) => `${INTERVIEW_URL}#${topicId}`;

/** Opens the tool on the topic test: the main question plus its follow-ups, then a result. */
export const topicTestUrlFor = (topicId: string) => `${INTERVIEW_URL}#test-${topicId}`;
