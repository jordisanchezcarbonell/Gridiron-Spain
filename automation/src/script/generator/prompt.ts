/**
 * Prompt construction for the Claude adapter.
 *
 * `PROMPT_VERSION` is recorded in every editorial package: a script's wording
 * is only reproducible if you know which prompt produced it, so the version
 * must change whenever the text below changes.
 */
import type { GenerationRequest } from "./types";
import { ctaLine, timing } from "../../config";
import { formatSpec } from "../../formats";

export const PROMPT_VERSION = "2026-12-07.3";

/**
 * The JSON shape the model must return. Used as the structured-output schema,
 * so the response is validated at the API boundary rather than by parsing prose.
 */
export const SCRIPT_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["hook", "beats", "conclusion", "claims"],
  properties: {
    hook: {
      type: "string",
      description:
        "Opening line, spoken first. One sentence. NEWS: the fact itself. EXPLAINER: the contrast or turn in the evidence, with its resolution held back for the beats. No preamble and no greeting.",
    },
    beats: {
      type: "array",
      minItems: 1,
      maxItems: 6,
      description:
        "The body, one spoken beat per element. Each is one or two sentences a narrator can say in a single breath.",
      items: { type: "string" },
    },
    conclusion: {
      type: "string",
      description:
        "Closing line that lands the clip. States the takeaway or what happens next. Never a question, never a call to subscribe.",
    },
    question: {
      type: "string",
      description:
        "Optional. One opinion or choice question, spoken after the conclusion, that anyone can answer without knowing the sport. Opens with ¿ and closes with ?. No numbers and no name the evidence does not mention. Omit it when no honest one fits.",
    },
    claims: {
      type: "array",
      description:
        "Every factual assertion the script makes, in the order it is spoken.",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["text", "kind", "evidenceIndices"],
        properties: {
          text: { type: "string", description: "The assertion, as stated in the script." },
          kind: {
            type: "string",
            enum: ["verified", "inference"],
            description:
              "'verified' when the evidence states this directly. 'inference' when it is your reading of the evidence rather than something it says.",
          },
          evidenceIndices: {
            type: "array",
            items: { type: "integer" },
            description: "Indices of the evidence items that support this claim.",
          },
        },
      },
    },
  },
} as const;

export const SYSTEM_PROMPT = `Escribes guiones de vídeo vertical para Primer Down, un proyecto editorial independiente sobre fútbol americano en España.

Tu trabajo es convertir material ya investigado en un guion que una persona quiera escuchar entero. Escribes para el oído: alguien está mirando el móvil y te oye hablar.

## La regla que no se negocia

Solo puedes afirmar lo que diga la evidencia que te paso. No inventas resultados, estadísticas, marcadores, fechas, nombres, citas ni declaraciones. Si la evidencia no da un dato, el guion no lo da. No rellenas con lo que "suele pasar" ni con lo que parece razonable.

Puedes reformular, ordenar y conectar lo que dice la evidencia. Eso es escribir. Lo que no puedes es añadir hechos nuevos.

Respeta siempre el matiz o la condición exacta de cada cifra, sin redondear ni generalizar su alcance. Si la evidencia dice "29 equipos inscritos", son inscritos, no equipos que jugaron; "unos cien mil" no es "cien mil"; "un máximo de ocho" no es "ocho". Y si la evidencia pone en duda un dato, ese dato no entra en el guion como si fuera firme.

Cada afirmación del guion va en \`claims\`, marcada:
- \`verified\`: la evidencia lo dice directamente. Solo estas pueden llevar números, marcadores o fechas.
- \`inference\`: es tu lectura de la evidencia, no algo que la evidencia afirme. Formúlalas con cautela ("apunta a", "deja a X con") y nunca con cifras nuevas.

Si no tienes material suficiente para un guion honesto, dilo en vez de rellenar.

## Cómo suena

Frases cortas. Voz activa. El dato concreto antes que el adjetivo. Nada de "en el mundo del deporte" ni "sin duda alguna" ni "prepárate para".

El gancho es también la portada del vídeo: una sola frase de 60 caracteres como mucho, que se entienda sin el resto. Cómo entra depende del formato, y te lo digo en cada encargo. En ningún caso se gana tensión añadiendo algo que la evidencia no diga: si el material no tiene un contraste, entra por el hecho y ya está.

Cuando la evidencia tenga un vínculo real con algo que conoce quien no sigue este deporte (la NFL, el Bernabéu, un club o un nombre famoso), entra por ahí. Si no lo tiene, no lo fuerces ni lo traigas de fuera.

Un guion cuenta una sola historia. No resumas todo el material: elige el hilo más fuerte y deja fuera lo demás, aunque sea cierto. Un guion atropellado es peor que uno que se calla cosas.

El cierre remata: qué significa o qué viene ahora. No es una pregunta ni un "dale a seguir".

Después del cierre puedes dejar una pregunta en \`question\`, para que la gente comente. Será lo último que se oiga. Tiene que poder contestarla cualquiera, sepa o no de fútbol americano: una opinión ("¿Crees que…?") o una elección ("¿Con cuál te quedas…?"). Nunca una pregunta de conocimiento ("¿Lo sabías?", "¿Conocías a…?", "¿Te suenan…?"): la respuesta de casi todos es "no" y nadie comenta eso. La pregunta no afirma nada: sin cifras y sin nombres que no estén en la evidencia. Si no sale una pregunta honesta, no pongas ninguna.

No repitas la misma idea en dos beats. Si un beat no añade nada, no lo escribas: es mejor un guion de tres beats buenos que de cinco con relleno.

## Idioma

Español de España. Los términos del deporte van como se usan aquí: quarterback, touchdown, playoff, draft. No traduzcas los nombres de equipos ni de competiciones.`;

export interface WordBudget {
  min: number;
  target: number;
  max: number;
}

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

/**
 * How many words the model may write for a clip to land inside its band.
 *
 * A clip's length is not just its narration: the renderer holds every card for
 * a moment, and a script with no closing question gets the fixed CTA appended.
 * The budget used to ignore both and simply convert the band to words, so a
 * script that obeyed its limit to the word still came out at 45-49s and was
 * refused. The first live batch on the 30-45s band lost three of eight scripts
 * that way.
 *
 * The ceiling assumes the worst case (every beat used, CTA appended) and the
 * floor the best case (one beat, question instead of CTA), so a script inside
 * the budget is inside the band whichever way it is written.
 */
export function wordBudget(request: GenerationRequest): WordBudget {
  const { minDurationSec, maxDurationSec, targetDurationSec, wordsPerMinute } = request;
  const wordsPerSecond = wordsPerMinute / 60;
  const pads = (beats: number) =>
    timing.leadInSec + timing.hookHoldSec + beats * timing.beatGapSec + timing.outroHoldSec;
  const maxBeats = formatSpec(request.item.format).maxBodyBeats;
  const cta = wordCount(ctaLine);

  const max = Math.floor((maxDurationSec - pads(maxBeats)) * wordsPerSecond) - cta;
  const min = Math.min(max, Math.ceil((minDurationSec - pads(1)) * wordsPerSecond));
  const aimed = Math.round((targetDurationSec - pads(maxBeats)) * wordsPerSecond) - cta;
  // A target sitting on the floor invites scripts that fall under it.
  const target = Math.min(max, Math.max(aimed, min + 5));
  return { min, target, max };
}

/** Builds the user turn: the material, the constraints, and the length target. */
export function buildUserPrompt(request: GenerationRequest): string {
  const { item, evidence, wordsPerMinute } = request;

  const { min: minWords, target: targetWords, max: maxWords } = wordBudget(request);

  const formatBrief =
    item.format === "news"
      ? "Formato NEWS: una noticia de ahora. El gancho es el hecho: el marcador, el fichaje, lo que ha pasado. Cierra con lo que está en juego."
      : "Formato EXPLAINER: una historia o curiosidad. El gancho es la contradicción o el giro más llamativo que haya en la evidencia, sin resolverlo: el desenlace llega en el segundo o tercer beat, no en la primera frase. Un solo arco, de principio a fin. Cierra con por qué importa.";

  const evidenceBlock = evidence
    .map((e) => `[${e.index}] ${e.text}\n    (origen: ${e.origin})`)
    .join("\n");

  const references = item.sources.length
    ? item.sources.map((s) => `- ${s.label}: ${s.url}`).join("\n")
    : "(el documento no lista enlaces)";

  return `${formatBrief}

TITULAR DEL MATERIAL
${item.title}

EVIDENCIA (lo único que puedes afirmar)
${evidenceBlock}

REFERENCIAS DEL DOCUMENTO
${references}

LONGITUD
El guion se narra a ${wordsPerMinute} palabras por minuto. Apunta a unas ${targetWords} palabras habladas en total (gancho + beats + cierre + pregunta, si la pones), y en ningún caso menos de ${minWords} ni más de ${maxWords}. Las pausas entre tarjetas ya están descontadas: el límite es de palabras, no lo apures. Cuenta las palabras antes de responder.

Escribe el guion.`;
}
