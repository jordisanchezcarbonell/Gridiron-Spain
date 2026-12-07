/**
 * The closing question: optional, opinion-only, and unable to carry a fact.
 */
import test from "node:test";
import assert from "node:assert/strict";

import type { RadarItem } from "../automation/src/types";
import type { GenerationRequest } from "../automation/src/script/generator/types";
import { assemble, estimateClipSeconds, evidenceFor, toScenes, type RawScript } from "../automation/src/script/generator/assemble";
import { closingQuestionProblem, questionsIn } from "../automation/src/script/question";
import { evaluate } from "../automation/src/script/evaluate";
import { SCRIPT_SCHEMA, SYSTEM_PROMPT, buildUserPrompt, wordBudget } from "../automation/src/script/generator/prompt";
import { FORMATS } from "../automation/src/formats";
import { ctaLine, tts } from "../automation/src/config";

const GROUNDING = [
  "La NFL jugó en el Bernabéu",
  "Los Dolphins y los Commanders jugaron en Madrid ante 78.610 espectadores.",
];

function item(): RadarItem {
  return {
    slug: "un-caso",
    title: "Florida salta 13 puestos y entra en el Top 10",
    body: [
      "Los Gators de Florida entran en el #8 del AP Poll tras aplastar a Ole Miss 52-28.",
      "Es el mayor salto de la semana.",
    ],
    confidence: "CONFIRMED",
    priority: 4,
    taggedForVideo: true,
    sources: [{ label: "Yahoo", url: "https://sports.yahoo.com/x" }],
    provenance: {
      briefingPath: "research/daily/2026-10-02.md",
      briefingDate: "2026-10-02",
      line: 11,
      section: "top-stories",
    },
    contentHash: "hash-a",
    format: "news",
  };
}

function request(): GenerationRequest {
  const radarItem = item();
  const spec = FORMATS[radarItem.format];
  return {
    item: radarItem,
    evidence: evidenceFor(radarItem),
    minDurationSec: spec.minDurationSec,
    maxDurationSec: spec.maxDurationSec,
    targetDurationSec: spec.targetDurationSec,
    wordsPerMinute: tts.rate,
  };
}

function raw(question?: string): RawScript {
  return {
    hook: "Florida salta 13 puestos y entra en el Top 10",
    beats: [
      "Los Gators de Florida entran en el #8 del AP Poll tras aplastar a Ole Miss 52-28.",
      "Es el mayor salto de la semana.",
      "Florida vuelve a ser relevante en la conversación de playoff",
    ],
    conclusion: "Florida vuelve a la conversación de playoff",
    ...(question ? { question } : {}),
    claims: [
      { text: "Los Gators aplastaron a Ole Miss 52-28.", kind: "verified", evidenceIndices: [1] },
      { text: "Es el mayor salto de la semana.", kind: "verified", evidenceIndices: [2] },
    ],
  };
}

function assembled(question?: string) {
  return assemble({
    request: request(),
    raw: raw(question),
    generator: "test",
    model: null,
    promptVersion: "t",
    usage: null,
    now: "2026-01-01",
  });
}

test("opinion and choice questions are accepted", () => {
  assert.equal(closingQuestionProblem("¿Crees que la NFL volverá a Madrid?", GROUNDING), undefined);
  assert.equal(closingQuestionProblem("¿Con cuál te quedas, Dolphins o Commanders?", GROUNDING), undefined);
});

test("knowledge questions are refused: almost everyone would answer no", () => {
  for (const question of [
    "¿Lo sabías?",
    "¿Sabías que la NFL jugó en Madrid?",
    "¿Conocías a los Dolphins?",
    "¿Te suenan los Commanders?",
    "¿Habías oído hablar del Bernabéu?",
  ]) {
    assert.match(closingQuestionProblem(question, GROUNDING) ?? "", /tests knowledge/, question);
  }
});

test("a question may not bring a name or a figure the evidence lacks", () => {
  assert.match(
    closingQuestionProblem("¿Crees que los Patriots llenarían el Bernabéu?", GROUNDING) ?? "",
    /names Patriots/,
  );
  assert.match(
    closingQuestionProblem("¿Crees que volverán a ir 78.610 personas?", GROUNDING) ?? "",
    /figure/,
  );
});

test("a question has to be one short question", () => {
  assert.match(closingQuestionProblem("Dinos qué opinas.", GROUNDING) ?? "", /single question/);
  assert.match(
    closingQuestionProblem("¿Volverá la NFL? ¿O fue cosa de un año?", GROUNDING) ?? "",
    /single question/,
  );
  assert.match(
    closingQuestionProblem(
      "¿Crees que la NFL volverá a Madrid el año que viene o que se irá a otra ciudad de Europa para siempre?",
      GROUNDING,
    ) ?? "",
    /limit/,
  );
});

test("the question is the last thing heard: it replaces the fixed CTA", () => {
  const outro = toScenes(raw("¿Crees que Florida aguantará ahí arriba?")).at(-1)!;
  assert.equal(
    outro.narration,
    "Florida vuelve a la conversación de playoff. ¿Crees que Florida aguantará ahí arriba?",
  );
  assert.equal(outro.caption, outro.narration);
  assert.ok(!outro.narration.includes(ctaLine), "asking for the follow would talk over the reply");
});

test("without a question the closing card still ends on the CTA", () => {
  const outro = toScenes(raw()).at(-1)!;
  assert.equal(outro.narration, `Florida vuelve a la conversación de playoff. ${ctaLine}`);
  assert.ok(outro.narration.endsWith(ctaLine), "replaying an approved script matches the CTA at the end");
});

test("a script with a bad question is rejected before it is rendered", () => {
  const knowledge = assembled("¿Conocías a los Gators?");
  assert.equal(knowledge.ok, false);
  assert.equal(knowledge.ok ? "" : knowledge.reason, "malformed-output");

  const invented = assembled("¿Crees que Florida ganará a Alabama?");
  assert.equal(invented.ok, false);
  assert.match(invented.ok ? "" : invented.detail, /names Alabama/);

  assert.equal(assembled("¿Crees que Florida aguantará ahí arriba?").ok, true);
});

test("the conclusion itself still may not be a question", () => {
  const outcome = assemble({
    request: request(),
    raw: { ...raw(), conclusion: "¿Aguantará Florida?" },
    generator: "test",
    model: null,
    promptVersion: "t",
    usage: null,
    now: "2026-01-01",
  });
  assert.equal(outcome.ok, false);
  assert.match(outcome.ok ? "" : outcome.detail, /conclusion is a question/);
});

test("the evaluator judges the question on the narration, not on the generator's word", () => {
  const good = assembled("¿Crees que Florida aguantará ahí arriba?");
  assert.equal(good.ok, true);
  if (!good.ok) return;
  assert.equal(evaluate(good.result.editorial, tts.rate).ok, true);

  // A package whose outro was tampered with after assembly is still caught.
  const pkg = structuredClone(good.result.editorial);
  const outro = pkg.script.scenes.at(-1)!;
  outro.narration = outro.narration.replace("¿Crees que Florida aguantará ahí arriba?", "¿Conocías a los Gators?");
  const report = evaluate(pkg, tts.rate);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some((e) => /tests knowledge/.test(e.message)));
});

test("questions are found wherever they sit in a line", () => {
  assert.deepEqual(questionsIn("Cierre. ¿Con cuál te quedas? Síguenos."), ["¿Con cuál te quedas?"]);
  assert.deepEqual(questionsIn("Cierre. Síguenos."), []);
});

test("the prompt asks for the question, optional, and separates the two hooks", () => {
  assert.ok(!SCRIPT_SCHEMA.required.includes("question" as never), "the question is optional");
  assert.ok("question" in SCRIPT_SCHEMA.properties);
  assert.match(SYSTEM_PROMPT, /Nunca una pregunta de conocimiento/);
  assert.match(SYSTEM_PROMPT, /Un guion cuenta una sola historia/);

  const news = buildUserPrompt(request());
  assert.match(news, /El gancho es el hecho/);

  const explainerItem: RadarItem = { ...item(), format: "explainer" };
  const explainer = buildUserPrompt({ ...request(), item: explainerItem });
  assert.match(explainer, /sin resolverlo/);
  assert.match(explainer, /Un solo arco/);
});

test("the word budget leaves room for the card pauses and the appended CTA", () => {
  for (const format of ["news", "explainer"] as const) {
    const spec = FORMATS[format];
    const req: GenerationRequest = {
      ...request(),
      item: { ...item(), format },
      minDurationSec: spec.minDurationSec,
      maxDurationSec: spec.maxDurationSec,
      targetDurationSec: spec.targetDurationSec,
    };
    const budget = wordBudget(req);
    assert.ok(budget.min < budget.target && budget.target <= budget.max, format);

    const word = (n: number) => Array.from({ length: n }, () => "palabra").join(" ");
    // Worst case for the ceiling: every beat used and no question, so the CTA is appended.
    const beats = spec.maxBodyBeats;
    const per = Math.floor((budget.max - 2) / beats);
    const longest = toScenes({
      hook: "Gancho",
      beats: [...Array.from({ length: beats - 1 }, () => word(per)), word(budget.max - 2 - per * (beats - 1))],
      conclusion: "Cierre",
      claims: [],
    });
    assert.ok(estimateClipSeconds(longest, tts.rate) <= spec.maxDurationSec, `${format} ceiling fits`);

    // Best case for the floor: one beat and a question, so no CTA.
    const shortest = toScenes({
      hook: "Gancho",
      beats: [word(budget.min - 4)],
      conclusion: "Cierre",
      question: "¿Qué opinas?",
      claims: [],
    });
    assert.ok(estimateClipSeconds(shortest, tts.rate) >= spec.minDurationSec, `${format} floor fits`);
  }

  // The old conversion handed an explainer 104 words for a 45s band.
  const explainer = wordBudget({
    ...request(),
    item: { ...item(), format: "explainer" },
    minDurationSec: 30,
    maxDurationSec: 45,
    targetDurationSec: 35,
  });
  assert.ok(explainer.max < 95, `explainer ceiling is ${explainer.max}`);
});

test("the prompt tells the model to keep the exact scope of a figure", () => {
  assert.match(SYSTEM_PROMPT, /matiz o la condición exacta de cada cifra/);
});
