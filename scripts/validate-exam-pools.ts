// Validates every course final-exam question pool.
//
// Run: npx tsx scripts/validate-exam-pools.ts            (all exams)
//      npx tsx scripts/validate-exam-pools.ts advanced   (one exam by name)
//
// Pool contract (documented on ExamQuestion in src/data/course/exam.ts):
//   - originals omit `slot`; their id is the slot number
//   - variants set `slot` and use id = slot * 100 + n
//   - every slot has exactly VARIANTS_PER_SLOT questions, same unit + category
//   - 4 options, exactly one correct, no duplicate option text (CourseExam
//     maps a click back to the answer by option text)
//   - Spanish fields contain no Iberian markers and no usted register

import type { ExamQuestion } from "../src/data/course/exam";

const VARIANTS_PER_SLOT = 3;

type ExamSource = {
  name: string;
  load: () => Promise<{ originals: ExamQuestion[]; variants: ExamQuestion[] | null }>;
};

async function optional<T>(fn: () => Promise<T>): Promise<T | null> {
  try {
    return await fn();
  } catch (err) {
    const msg = String((err as Error)?.message ?? err);
    if (/Cannot find module|ERR_MODULE_NOT_FOUND|Failed to load/i.test(msg)) return null;
    throw err;
  }
}

const EXAMS: ExamSource[] = [
  {
    name: "beginners",
    load: async () => ({
      originals: (await import("../src/data/course/exam")).examQuestions,
      variants: await optional(
        async () => (await import("../src/data/course/exam-variants")).examVariants,
      ),
    }),
  },
  {
    name: "elementary",
    load: async () => ({
      originals: (await import("../src/data/elementary/exam")).examQuestions,
      variants: await optional(
        async () => (await import("../src/data/elementary/exam-variants")).examVariants,
      ),
    }),
  },
  {
    name: "intermediate",
    load: async () => ({
      originals: (await import("../src/data/intermediate/exam")).examQuestions,
      variants: await optional(
        async () => (await import("../src/data/intermediate/exam-variants")).examVariants,
      ),
    }),
  },
  {
    name: "advanced",
    load: async () => ({
      originals: (await import("../src/data/advanced/exam")).examQuestions,
      variants: await optional(
        async () => (await import("../src/data/advanced/exam-variants")).examVariants,
      ),
    }),
  },
  {
    name: "vp-foundations",
    load: async () => ({
      originals: (await import("../src/data/verb-patterns/exam-foundations"))
        .foundationsExamQuestions,
      variants: await optional(
        async () =>
          (await import("../src/data/verb-patterns/exam-foundations-variants"))
            .foundationsExamVariants,
      ),
    }),
  },
  {
    name: "vp-patterns",
    load: async () => ({
      originals: (await import("../src/data/verb-patterns/exam-patterns")).patternsExamQuestions,
      variants: await optional(
        async () =>
          (await import("../src/data/verb-patterns/exam-patterns-variants")).patternsExamVariants,
      ),
    }),
  },
  {
    name: "vp-mastery",
    load: async () => ({
      originals: (await import("../src/data/verb-patterns/exam-mastery")).masteryExamQuestions,
      variants: await optional(
        async () =>
          (await import("../src/data/verb-patterns/exam-mastery-variants")).masteryExamVariants,
      ),
    }),
  },
  {
    name: "executive",
    load: async () => {
      const originals = await optional(
        async () => (await import("../src/data/executive/exam")).examQuestions,
      );
      if (!originals) throw new Error("src/data/executive/exam.ts is missing");
      return {
        originals,
        variants: await optional(
          async () => (await import("../src/data/executive/exam-variants")).examVariants,
        ),
      };
    },
  },
];

// Iberian markers (whole words) and usted-register markers. NYET Spanish is
// Mexican Professional Spanish addressed as tú (AGENTS.md).
const FORBIDDEN_ES = [
  /\bvosotr[oa]s\b/i,
  /\bvuestr[oa]s?\b/i,
  /\bvale\b[.!,]/i,
  /\bcog(er|e|es|ió|iste|iendo|ido)\b/i,
  /\bmóvil(es)?\b/i,
  /\bordenador(es)?\b/i,
  /\bcoches?\b/i,
  /\baparcar\b/i,
  /\bhabéis\b/i,
  /\bsois\b/i,
  /\btenéis\b/i,
  /\bgafas\b/i,
  /\bjersey\b/i,
  /\bpatatas?\b/i,
  /\bzumos?\b/i,
  /\bguay\b/i,
  /\busted(es)?\b/i,
  /\bUd\.\b/,
  /\bVd\.\b/,
];

type Problem = { exam: string; id: number | string; msg: string };

function checkQuestion(exam: string, q: ExamQuestion, problems: Problem[]) {
  const p = (msg: string) => problems.push({ exam, id: q.id, msg });
  for (const f of ["prompt", "promptEs", "explanation", "explanationEs"] as const) {
    if (typeof q[f] !== "string" || q[f].trim().length === 0) p(`empty ${f}`);
  }
  if (!Array.isArray(q.options) || q.options.length !== 4)
    p(`expected 4 options, got ${q.options?.length}`);
  const correct = q.options.filter((o) => o.correct).length;
  if (correct !== 1) p(`expected exactly 1 correct option, got ${correct}`);
  const texts = q.options.map((o) => o.text.trim().toLowerCase());
  if (new Set(texts).size !== texts.length) p("duplicate option text");
  if (q.options.some((o) => !o.text.trim())) p("empty option text");
  for (const f of ["promptEs", "explanationEs"] as const) {
    for (const re of FORBIDDEN_ES) {
      if (re.test(q[f] ?? "")) p(`${f} contains forbidden es-MX marker ${re}`);
    }
  }
}

async function main() {
  const only = process.argv[2];
  const exams = only ? EXAMS.filter((e) => e.name === only) : EXAMS;
  if (exams.length === 0) {
    console.error(`Unknown exam "${only}". Known: ${EXAMS.map((e) => e.name).join(", ")}`);
    process.exit(2);
  }

  const problems: Problem[] = [];
  for (const exam of exams) {
    let loaded;
    try {
      loaded = await exam.load();
    } catch (err) {
      problems.push({ exam: exam.name, id: "-", msg: String((err as Error).message ?? err) });
      continue;
    }
    const { originals, variants } = loaded;
    if (!variants) {
      problems.push({ exam: exam.name, id: "-", msg: "variants file missing" });
    }
    const pool = [...originals, ...(variants ?? [])];

    const ids = new Set<number>();
    for (const q of pool) {
      if (ids.has(q.id)) problems.push({ exam: exam.name, id: q.id, msg: "duplicate id" });
      ids.add(q.id);
      checkQuestion(exam.name, q, problems);
    }

    const originalsBySlot = new Map<number, ExamQuestion>();
    for (const q of originals) {
      if (q.slot !== undefined)
        problems.push({ exam: exam.name, id: q.id, msg: "original must not set slot" });
      originalsBySlot.set(q.id, q);
    }

    const bySlot = new Map<number, ExamQuestion[]>();
    for (const q of originals) bySlot.set(q.id, [q]);
    for (const v of variants ?? []) {
      if (v.slot === undefined) {
        problems.push({ exam: exam.name, id: v.id, msg: "variant missing slot" });
        continue;
      }
      const orig = originalsBySlot.get(v.slot);
      if (!orig) {
        problems.push({
          exam: exam.name,
          id: v.id,
          msg: `slot ${v.slot} has no original question`,
        });
        continue;
      }
      if (Math.floor(v.id / 100) !== v.slot) {
        problems.push({
          exam: exam.name,
          id: v.id,
          msg: `id should be slot*100+n (slot ${v.slot})`,
        });
      }
      if (v.unit !== orig.unit)
        problems.push({
          exam: exam.name,
          id: v.id,
          msg: `unit ${v.unit} != original ${orig.unit}`,
        });
      if (v.category !== orig.category) {
        problems.push({
          exam: exam.name,
          id: v.id,
          msg: `category ${v.category} != original ${orig.category}`,
        });
      }
      bySlot.get(v.slot)!.push(v);
    }

    if (variants) {
      for (const [slot, qs] of bySlot) {
        if (qs.length !== VARIANTS_PER_SLOT) {
          problems.push({
            exam: exam.name,
            id: `slot ${slot}`,
            msg: `has ${qs.length} variants, expected ${VARIANTS_PER_SLOT}`,
          });
        }
        const prompts = qs.map((q) => q.prompt.trim().toLowerCase());
        if (new Set(prompts).size !== prompts.length) {
          problems.push({
            exam: exam.name,
            id: `slot ${slot}`,
            msg: "two variants share the same prompt",
          });
        }
      }
    }

    const correctPositions = pool.map((q) => q.options.findIndex((o) => o.correct));
    const longestIsCorrect = pool.filter((q) => {
      const lens = q.options.map((o) => o.text.length);
      const max = Math.max(...lens);
      return (
        q.options.findIndex((o) => o.correct) === lens.indexOf(max) &&
        lens.filter((l) => l === max).length === 1
      );
    }).length;
    console.log(
      `${exam.name}: ${bySlot.size} slots, ${pool.length} questions in pool` +
        ` · correct answer is the uniquely longest option in ${longestIsCorrect}/${pool.length}` +
        ` · correct-position spread ${[0, 1, 2, 3].map((i) => correctPositions.filter((x) => x === i).length).join("/")}`,
    );
  }

  if (problems.length) {
    console.error(`\n${problems.length} problem(s):`);
    for (const pr of problems) console.error(`  [${pr.exam}] ${pr.id}: ${pr.msg}`);
    process.exit(1);
  }
  console.log("\nAll exam pools valid.");
}

main();
