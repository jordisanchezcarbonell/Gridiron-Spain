/**
 * The closing question: the one line of a clip that asks instead of tells.
 *
 * It exists to give a viewer something to answer in the comments, so the bar is
 * that *anyone* can answer it. "¿Conocías a los Rookies?" fails that bar: the
 * honest reply from almost everyone is "no", and nobody comments "no".
 *
 * It is also the one line that is not a claim, which makes it the easiest place
 * for a new fact to slip in unaudited. So it may name nothing and count nothing
 * that the evidence does not already carry.
 */

/** Openers that test what the viewer knows rather than what they think. */
const KNOWLEDGE_OPENERS = [
  "sabias",
  "lo sabias",
  "sabes",
  "conocias",
  "lo conocias",
  "la conocias",
  "los conocias",
  "conoces",
  "te suena",
  "te suenan",
  "te sonaba",
  "te sonaban",
  "habias oido",
  "has oido",
  "recuerdas",
  "te acuerdas",
  "te lo esperabas",
];

export const QUESTION_MAX_WORDS = 16;

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Capitalised words after the first: the names a question brings with it. */
function properNouns(question: string): string[] {
  const tokens = question.replace(/[¿?¡!.,;:«»"()]/g, " ").split(/\s+/).filter(Boolean);
  return tokens.slice(1).filter((t) => /^[A-ZÁÉÍÓÚÑ]/.test(t));
}

/** The questions inside a block of narration, each with its marks. */
export function questionsIn(text: string): string[] {
  return text.match(/¿[^¿?]*\?/g) ?? [];
}

/**
 * Returns why a closing question is not acceptable, or `undefined` when it is.
 *
 * `grounding` is everything the clip is allowed to draw on: the evidence and
 * the headline.
 */
export function closingQuestionProblem(question: string, grounding: string[]): string | undefined {
  const text = question.replace(/\s+/g, " ").trim();
  if (!/^¿[^¿?]+\?$/.test(text)) {
    return "the closing question must be a single question, opened with ¿ and closed with ?";
  }

  const wordCount = text.split(/\s+/).length;
  if (wordCount > QUESTION_MAX_WORDS) {
    return `the closing question runs ${wordCount} words; the limit is ${QUESTION_MAX_WORDS}`;
  }

  const spoken = normalize(text);
  const opener = KNOWLEDGE_OPENERS.find((o) => spoken === o || spoken.startsWith(`${o} `));
  if (opener) {
    return `the closing question tests knowledge ("${opener}…"); ask for an opinion or a choice instead`;
  }

  if (/\d/.test(text)) {
    return "the closing question states a figure; a question may not carry numbers";
  }

  const allowed = normalize(grounding.join(" "));
  const unknown = properNouns(text).filter((name) => !allowed.includes(normalize(name)));
  if (unknown.length > 0) {
    return `the closing question names ${unknown.join(", ")}, which the evidence does not mention`;
  }

  return undefined;
}
