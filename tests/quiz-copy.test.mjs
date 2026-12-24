/**
 * What the quizzes are allowed to say. Added 2026-12-23.
 *
 * The quizzes are self-assessments: the score comes from answers the visitor
 * picks. The pages used to quote statistics with no source ("67% of
 * executives", "$1M opportunity cost"), promise a 30-day roadmap nobody
 * received, and label people "Credibility Gap". These checks keep that out.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  buildAssessmentPrompt,
  buildQuizTakerEmailHtml,
  tierLabel,
  TIER_COPY,
} from "../api/_lib/quiz-copy.ts";
import { executivesConfig } from "../src/data/quiz/configs/executives.ts";
import { highStakesConfig } from "../src/data/quiz/configs/high-stakes.ts";
import { itServicesConfig } from "../src/data/quiz/configs/it-services.ts";
import { professionalServicesConfig } from "../src/data/quiz/configs/professional-services.ts";
import { calculateQuizScore } from "../src/data/quiz/scoring.ts";

const configs = [executivesConfig, highStakesConfig, itServicesConfig, professionalServicesConfig];
const TIERS = ["Executive Presence", "Passive Proficiency", "Credibility Gap"];
const INTERNAL =
  /Executive Presence|Passive Proficiency|Credibility Gap|Brecha de Credibilidad|Dominio Pasivo/;

const BANNED = [
  [/\d\s?%/, "a percentage"],
  [/\$\s?\d/, "a money figure"],
  [/top 1|FAANG|Fortune 500/i, "a prestige claim"],
  [
    /costing you|cost you|te (est[áa] )?cuesta(n)? (contratos|negocios|ascensos|credibilidad)|costando/i,
    "a cost claim",
  ],
  [/30[- ](day|d[ií]as)|roadmap|hoja de ruta/i, "a roadmap the report does not contain"],
  [/research shows|studies show|los estudios muestran|predictor/i, "research with no source"],
  [/don't trust you|no conf[ií]an en ti|junior dev/i, "a judgment about the visitor"],
];

function assertClean(text, where) {
  for (const [re, what] of BANNED) {
    const hit = text.match(re);
    assert.equal(hit, null, `${where} contains ${what}: "${hit?.[0]}"`);
  }
}

test("quiz pages make no unsupported claims", () => {
  for (const lang of ["en", "es"]) {
    const files = ["executives", "high-stakes", "it-services", "professional-services"].map(
      (q) => `src/pages/${lang}/quiz/${q}/index.astro`,
    );
    files.push(
      `src/pages/${lang}/assessments/index.astro`,
      `src/pages/${lang}/quiz/[quizType]/report.astro`,
    );
    for (const file of files) {
      const text = readFileSync(new URL(`../${file}`, import.meta.url), "utf8").split("<style")[0];
      assertClean(text, file);
      // "Executive Presence" is also the ordinary name of a skill on these pages.
      assert.doesNotMatch(
        text,
        /Passive Proficiency|Credibility Gap|Brecha de Credibilidad|Dominio Pasivo/,
        `${file} shows an internal tier name`,
      );
    }
  }
});

test("report copy exists in both languages and makes no unsupported claims", () => {
  for (const config of configs) {
    for (const lang of ["en", "es"]) {
      const { results, gapDefinitions } = config[lang];
      for (const tier of TIERS)
        assert.ok(results.tiers[tier].title && results.tiers[tier].description);
      assert.equal(results.eliteComparison.items.length, 5);
      assertClean(JSON.stringify({ results, gapDefinitions }), `${config.quizId} ${lang}`);
    }
    assert.notEqual(config.en.results.impactTitle, config.es.results.impactTitle);
  }
});

test("a skill the quiz never asks about is never named as a focus area", () => {
  for (const config of configs) {
    for (const lang of ["en", "es"]) {
      const asked = new Set(config[lang].questions.map((q) => q.category));
      for (let index = 0; index < 4; index++) {
        const answers = Object.fromEntries(config[lang].questions.map((q) => [`q${q.id}`, index]));
        const score = calculateQuizScore(answers, config[lang]);
        assert.ok(
          asked.has(score.primaryGap.category),
          `${config.quizId}: ${score.primaryGap.category}`,
        );
        assert.ok(
          asked.has(score.secondaryGap.category),
          `${config.quizId}: ${score.secondaryGap.category}`,
        );
        assert.notEqual(score.primaryGap.category, score.secondaryGap.category);
      }
    }
  }
});

test("the results email shows the friendly label in the reader's language", () => {
  for (const lang of ["en", "es"]) {
    for (const tier of TIERS) {
      const html = buildQuizTakerEmailHtml({
        name: "Ana López",
        language: lang,
        totalScore: 55,
        scoreTier: tier,
        primaryGapName: "X",
        primaryGapImpact: "Y",
        secondaryGapName: "Z",
        secondaryGapImpact: "W",
      });
      assert.ok(html.includes(TIER_COPY[tier][lang].name));
      assert.doesNotMatch(html, INTERNAL);
      assert.ok(html.includes(lang === "es" ? "/es/reservar/" : "/en/book/"));
      assert.ok(
        html.includes(lang === "es" ? "No son una evaluación formal" : "not a formal evaluation"),
      );
    }
  }
  assert.equal(tierLabel("anything unknown", "es"), TIER_COPY["Credibility Gap"].es.name);
});

test("the AI is told it is a self-assessment and asked for Mexican Spanish", () => {
  const es = buildAssessmentPrompt(
    { language: "es", scoreTier: "Credibility Gap", primaryGapName: "A", secondaryGapName: "B" },
    "Quiz",
  );
  assert.match(es, /Mexican Professional Spanish/);
  assert.match(es, /self-assessment/);
  assert.doesNotMatch(es, INTERNAL);
  const long = buildAssessmentPrompt(
    { language: "en", scoreTier: "x", primaryGapName: "A".repeat(5000) },
    "Quiz",
  );
  assert.ok(long.length < 2500);
});
