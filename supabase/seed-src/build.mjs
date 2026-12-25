// Generates re-runnable seed SQL files under supabase/seed/ from the authored
// question bank in this folder. Run: node supabase/seed-src/build.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { createHash } from "node:crypto";
import { DOMAINS, SKILLS, scaleFor } from "./taxonomy.mjs";
import { MOCK_RW_1, MOCK_RW_2 } from "./mock-rw.mjs";
import { MOCK_MATH_1, MOCK_MATH_2 } from "./mock-math.mjs";
import { MOCK2_RW_1, MOCK2_RW_2 } from "./mock2-rw.mjs";
import { MOCK2_MATH_1, MOCK2_MATH_2 } from "./mock2-math.mjs";
import { MOCK3_RW_1, MOCK3_RW_2 } from "./mock3-rw.mjs";
import { MOCK3_MATH_1, MOCK3_MATH_2 } from "./mock3-math.mjs";
import { DRILLS } from "./drills.mjs";
import { WEEK1_DAYS } from "./week1-daily.mjs";
import * as CHEM_G11_U1 from "./subjects/chemistry-g11-u1.mjs";
import * as CHEM_G11_U2 from "./subjects/chemistry-g11-u2.mjs";
import * as CHEM_G11_U2_TEST from "./subjects/chemistry-g11-u2-testprep.mjs";
import * as CHEM_G11_FINAL from "./subjects/chemistry-g11-final-prep.mjs";
import * as MATH_G11_FINAL from "./subjects/maths-g11-final-prep.mjs";
import { CHEM_DOMAINS, CHEM_QUIZZES } from "./school/chemistry-quizzes.mjs";
import { MATH_DOMAINS, MATH_QUIZZES, RETIRED_SLUGS as MATH_RETIRED_SLUGS, RETIRED_DOMAINS as MATH_RETIRED_DOMAINS } from "./school/maths-quizzes.mjs";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "seed");
mkdirSync(OUT, { recursive: true });

const q = (v) => (v === null || v === undefined ? "null" : `'${String(v).replace(/'/g, "''")}'`);
const jsonb = (v) => (v === null || v === undefined ? "null" : `${q(JSON.stringify(v))}::jsonb`);

// Deterministic UUIDv5-ish ids so re-running the seed never duplicates rows.
function uuid(ns) {
  const h = createHash("sha1").update(ns).digest("hex");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

const RW_ORDER = [
  "craft_structure",
  "information_ideas",
  "standard_conventions",
  "expression_ideas",
];
const DIFF_ORDER = { easy: 0, medium: 1, hard: 2 };

/** RW: order by domain (fixed official sequence) then easiest -> hardest.
 *  Math: order easiest -> hardest across the whole module. */
function orderQuestions(list, section) {
  const copy = list.map((item, i) => ({ item, i }));
  copy.sort((a, b) => {
    if (section === "rw") {
      const d = RW_ORDER.indexOf(a.item.d) - RW_ORDER.indexOf(b.item.d);
      if (d !== 0) return d;
    }
    const diff = DIFF_ORDER[a.item.diff] - DIFF_ORDER[b.item.diff];
    if (diff !== 0) return diff;
    return a.i - b.i;
  });
  return copy.map((c) => c.item);
}

/**
 * Rotate each question's choices so the correct answer lands in a target slot,
 * cycling A, B, C, D down the module.
 *
 * Without this the key skews badly — authoring naturally puts the correct
 * answer first — which lets a student score above chance by always guessing A
 * and trains nothing. The other three choices keep their relative order, and
 * any "Choice X" reference inside the explanation is remapped to match.
 *
 * Only applied to tests that opt in, so already-seeded tests keep the answers
 * students have already been scored against.
 */
const LETTERS = ["A", "B", "C", "D"];

function balanceChoices(x, slot) {
  if (x.type !== "mc") return x;
  const from = LETTERS.indexOf(x.ans);
  if (from < 0) return x;
  const to = slot % 4;

  // Correct answer takes the target slot; the rest fill the gaps in order.
  const others = x.choices.filter((_, i) => i !== from);
  const rearranged = [];
  let k = 0;
  for (let slot = 0; slot < 4; slot++) {
    rearranged[slot] = slot === to ? x.choices[from] : others[k++];
  }

  // old letter -> new letter, for rewriting the explanation
  const map = {};
  map[LETTERS[from]] = LETTERS[to];
  let j = 0;
  for (let slot = 0; slot < 4; slot++) {
    if (slot === to) continue;
    const originalIndex = x.choices.indexOf(others[j]);
    map[LETTERS[originalIndex]] = LETTERS[slot];
    j++;
  }

  // Matches only "Choice X" / "Choices X and Y" — never cos(A) or angle A.
  const exp = x.exp.replace(
    /\b([Cc]hoices?) ([A-D])(( and )([A-D]))?/g,
    (_m, word, a, _pair, joiner, b) =>
      b ? `${word} ${map[a]}${joiner}${map[b]}` : `${word} ${map[a]}`,
  );

  return { ...x, choices: rearranged, ans: LETTERS[to], exp };
}

/**
 * Target slots for "shuffled" balancing. A plain round-robin makes the key run
 * A, B, C, D, A, B… down the module, which a student can spot and exploit.
 * Here every run of four still uses each letter exactly once (so the key stays
 * balanced), but the order inside each run is a deterministic permutation
 * derived from the part id — stable across rebuilds, unpredictable to her.
 */
function shuffledSlots(n, seed) {
  const slots = [];
  for (let b = 0; b * 4 < n; b++) {
    const h = createHash("sha1").update(`${seed}:${b}`).digest();
    const perm = [0, 1, 2, 3];
    for (let i = 3; i > 0; i--) {
      const j = h[i] % (i + 1);
      [perm[i], perm[j]] = [perm[j], perm[i]];
    }
    slots.push(...perm);
  }
  return slots;
}

function questionSql(testSlug, partId, partSection, list, balance) {
  let ordered = orderQuestions(list, partSection);
  // true = round-robin (Mock 2, already seeded — must not change); "shuffled" = new tests.
  if (balance === "shuffled") {
    const slots = shuffledSlots(ordered.length, partId);
    ordered = ordered.map((x, i) => balanceChoices(x, slots[i]));
  } else if (balance === "shuffled-mc") {
    // Like "shuffled", but only multiple-choice questions take slots, so a quiz
    // with many typed answers still gets an even A–D spread. (Mock 3 stays on
    // "shuffled": changing its keys would rescore her past attempts.)
    const slots = shuffledSlots(ordered.filter((x) => x.type === "mc").length, partId);
    let k = 0;
    ordered = ordered.map((x) => (x.type === "mc" ? balanceChoices(x, slots[k++]) : x));
  } else if (balance) {
    ordered = ordered.map((x, i) => balanceChoices(x, i));
  }
  return ordered
    .map((x, idx) => {
      const id = uuid(`${testSlug}:${partId}:${idx + 1}`);
      const choices =
        x.type === "spr"
          ? null
          : x.choices.map((text, i) => ({ key: "ABCD"[i], text }));
      return `insert into public.questions (id, part_id, order_index, domain_id, skill_id, difficulty, question_type, passage, prompt, choices, correct_answer, accepted_answers, explanation) values (${q(id)}, ${q(partId)}, ${idx + 1}, ${q(x.d)}, ${q(x.s)}, ${q(x.diff)}, ${q(x.type)}, ${q(x.passage ?? null)}, ${q(x.prompt)}, ${jsonb(choices)}, ${q(x.ans)}, ${jsonb(x.alt ?? null)}, ${q(x.exp)}) on conflict (id) do nothing;`;
    })
    .join("\n");
}

function testSql({ slug, title, subtitle, test_type, section_scope, focus, difficulty, description, sort, parts, balanceAnswers }) {
  const testId = uuid(`test:${slug}`);
  const lines = [
    `insert into public.tests (id, slug, title, subtitle, test_type, section_scope, focus_domain_id, difficulty, description, sort_order) values (${q(testId)}, ${q(slug)}, ${q(title)}, ${q(subtitle)}, ${q(test_type)}, ${q(section_scope)}, ${q(focus ?? null)}, ${q(difficulty)}, ${q(description)}, ${sort}) on conflict (slug) do nothing;`,
  ];
  parts.forEach((p, i) => {
    const partId = uuid(`part:${slug}:${i + 1}`);
    lines.push(
      `insert into public.test_parts (id, test_id, part_index, title, section, duration_seconds) values (${q(partId)}, ${q(testId)}, ${i + 1}, ${q(p.title)}, ${q(p.section)}, ${p.duration}) on conflict (test_id, part_index) do nothing;`,
    );
    lines.push(questionSql(slug, partId, p.section, p.questions, balanceAnswers));
  });
  return lines.join("\n") + "\n";
}

// ---- 00 taxonomy -----------------------------------------------------------
let sql = "-- Reference taxonomy: official SAT domains and skills. Re-runnable.\n";
for (const d of DOMAINS)
  sql += `insert into public.domains (id, section, name, weight_pct, sort_order) values (${q(d.id)}, ${q(d.section)}, ${q(d.name)}, ${d.weight}, ${d.order}) on conflict (id) do nothing;\n`;
SKILLS.forEach(([id, dom, name], i) => {
  sql += `insert into public.skills (id, domain_id, name, sort_order) values (${q(id)}, ${q(dom)}, ${q(name)}, ${i + 1}) on conflict (id) do nothing;\n`;
});
writeFileSync(join(OUT, "00_domains_skills.sql"), sql);

// ---- 01 score conversions --------------------------------------------------
sql =
  "-- Derived from College Board official scoring guides for paper practice tests 4-11,\n" +
  "-- averaged across all eight forms and resampled to our 54 RW / 44 Math question counts.\n" +
  "-- DO UPDATE, not DO NOTHING: this deliberately replaces the earlier invented curve.\n" +
  "comment on table public.score_conversions is 'Midpoint of the official College Board bands from practice tests 4-11, resampled to this app''s question counts. Still an estimate: these tests are linear, the real SAT is adaptive.';\n";
for (let r = 0; r <= 54; r++)
  sql += `insert into public.score_conversions (section, raw_score, scaled) values ('rw', ${r}, ${scaleFor(r, 54)}) on conflict (section, raw_score) do update set scaled = excluded.scaled;\n`;
for (let r = 0; r <= 44; r++)
  sql += `insert into public.score_conversions (section, raw_score, scaled) values ('math', ${r}, ${scaleFor(r, 44)}) on conflict (section, raw_score) do update set scaled = excluded.scaled;\n`;
writeFileSync(join(OUT, "01_score_conversions.sql"), sql);

// ---- 10 full mock ----------------------------------------------------------
const mock = {
  slug: "full-mock-1",
  title: "Full Mock 1",
  subtitle: "Complete digital SAT practice test",
  test_type: "full_mock",
  section_scope: "both",
  focus: null,
  difficulty: "mixed",
  description:
    "Four timed parts: two Reading and Writing modules of 27 questions and two Math modules of 22 questions. 98 questions, 2 hours 14 minutes of testing time.",
  sort: 1,
  parts: [
    { title: "Reading and Writing — Module 1", section: "rw", duration: 32 * 60, questions: MOCK_RW_1 },
    { title: "Reading and Writing — Module 2", section: "rw", duration: 32 * 60, questions: MOCK_RW_2 },
    { title: "Math — Module 1", section: "math", duration: 35 * 60, questions: MOCK_MATH_1 },
    { title: "Math — Module 2", section: "math", duration: 35 * 60, questions: MOCK_MATH_2 },
  ],
};
writeFileSync(join(OUT, "10_full_mock_1.sql"), testSql(mock));

// ---- 11 full mock 2 --------------------------------------------------------
// Harder than Mock 1, which tested too easy in Math. Calibrated against the
// hard end of College Board's official Practice Test 4 and written as the
// UPPER adaptive path — the harder second module a student scoring in the
// 1300s would actually be routed into on the real test.
const mock2 = {
  slug: "full-mock-2",
  title: "Full Mock 2",
  subtitle: "Harder practice test — upper adaptive path",
  test_type: "full_mock",
  section_scope: "both",
  focus: null,
  difficulty: "hard",
  description:
    "Four timed parts: two Reading and Writing modules of 27 questions and two Math modules of 22 questions. Pitched harder than Mock 1, matching the difficulty of the second module you would be routed into after a strong first module.",
  sort: 2,
  // Mock 1 is deliberately NOT balanced: it is already seeded and her recorded
  // attempt was scored against those answers.
  balanceAnswers: true,
  parts: [
    { title: "Reading and Writing — Module 1", section: "rw", duration: 32 * 60, questions: MOCK2_RW_1 },
    { title: "Reading and Writing — Module 2", section: "rw", duration: 32 * 60, questions: MOCK2_RW_2 },
    { title: "Math — Module 1", section: "math", duration: 35 * 60, questions: MOCK2_MATH_1 },
    { title: "Math — Module 2", section: "math", duration: 35 * 60, questions: MOCK2_MATH_2 },
  ],
};
writeFileSync(join(OUT, "11_full_mock_2.sql"), testSql(mock2));

// ---- 12 full mock 3 --------------------------------------------------------
// Measures the week of daily practice (Oct 2026), so it follows the official
// distribution rather than her weak areas. Fixes Mock 2's two calibration
// errors: Conventions at the official (harder) level, and Cross-Text exactly
// once in the whole test. Module 1 is a broad mix; Module 2 the upper module.
const mock3 = {
  slug: "full-mock-3",
  title: "Full Mock 3",
  subtitle: "End-of-week check — official question mix",
  test_type: "full_mock",
  section_scope: "both",
  focus: null,
  difficulty: "hard",
  description:
    "Four timed parts: two Reading and Writing modules of 27 questions and two Math modules of 22 questions. Same difficulty as Mock 2, with Conventions at the level of the official test. Take it in one sitting.",
  sort: 3,
  balanceAnswers: "shuffled",
  parts: [
    { title: "Reading and Writing — Module 1", section: "rw", duration: 32 * 60, questions: MOCK3_RW_1 },
    { title: "Reading and Writing — Module 2", section: "rw", duration: 32 * 60, questions: MOCK3_RW_2 },
    { title: "Math — Module 1", section: "math", duration: 35 * 60, questions: MOCK3_MATH_1 },
    { title: "Math — Module 2", section: "math", duration: 35 * 60, questions: MOCK3_MATH_2 },
  ],
};
writeFileSync(join(OUT, "12_full_mock_3.sql"), testSql(mock3));

// ---- 20..33 drills ---------------------------------------------------------
for (const d of DRILLS) {
  writeFileSync(
    join(OUT, `${d.file}.sql`),
    testSql({
      slug: d.slug,
      title: d.title,
      subtitle: d.subtitle,
      test_type: "drill",
      section_scope: d.section,
      focus: d.focus,
      difficulty: "mixed",
      description: d.description,
      sort: d.sort,
      parts: [
        {
          title: d.title,
          section: d.section,
          duration: d.questions.length * (d.section === "rw" ? 75 : 100),
          questions: d.questions,
        },
      ],
    }),
  );
}

// ---- 40 week 1 daily practice ----------------------------------------------
// Short daily sets aimed at her official PT4 weak domains. Seeded as drills so
// attempts, results and the mistake log work unchanged; the app recognises the
// "week1-" slug prefix to group them and to show each day's teaching card.
// Timed duration is real test pace (71 s RW, 95 s Math), not drill pace.
sql = "-- Week 1 daily practice. Generated by build.mjs; re-runnable.\n";
for (const d of WEEK1_DAYS) {
  sql += testSql({
    slug: d.slug,
    title: d.title,
    subtitle: d.subtitle,
    test_type: "drill",
    section_scope: d.section,
    focus: d.focus,
    difficulty: "mixed",
    description: `Day ${d.day} of this week's practice. Read the card first, answer untimed, then read every explanation — right or wrong.`,
    sort: 100 + d.day,
    parts: [
      {
        title: d.title,
        section: d.section,
        duration: d.questions.length * (d.section === "rw" ? 71 : 95),
        questions: d.questions,
      },
    ],
  });
}
writeFileSync(join(OUT, "40_week1_daily.sql"), sql);

// ---- 50 study notes ----------------------------------------------------------
// School-subject summaries. DO UPDATE, not DO NOTHING: notes are corrected
// after review, and re-running this file must apply the corrections. Sections
// removed from the source are deleted, so the app never shows stale ones.
{
  const STUDY = [CHEM_G11_U1, CHEM_G11_U2, CHEM_G11_U2_TEST, CHEM_G11_FINAL, MATH_G11_FINAL];
  let s = "-- Study notes for school subjects. Generated by build.mjs; re-runnable.\n";
  s += "-- Run supabase/migrations/20261011120000_subjects.sql once before this file.\n";
  const blockKinds = new Set(["heading", "p", "steps", "bullets", "rows", "formula", "table", "callout", "example", "diagram"]);
  // Must match the DIAGRAMS keys in src/features/study/diagrams.tsx.
  const diagramNames = new Set(["draw-tetrahedral", "lone-pair-squeeze", "polarity-tug", "sigma-pi", "sp3-boxes", "electron-sea"]);
  const allSectionIds = new Set(); // chapter_sections.id is a global primary key
  for (const mod of STUDY) {
    for (const sub of mod.SUBJECTS)
      s += `insert into public.subjects (id, name, grade, sort_order) values (${q(sub.id)}, ${q(sub.name)}, ${q(sub.grade)}, ${sub.sort_order}) on conflict (id) do update set name = excluded.name, grade = excluded.grade, sort_order = excluded.sort_order;\n`;
    for (const ch of mod.CHAPTERS) {
      s += `insert into public.subject_chapters (id, subject_id, unit, title, source, intro, exam_date, sort_order) values (${q(ch.id)}, ${q(ch.subject_id)}, ${q(ch.unit)}, ${q(ch.title)}, ${q(ch.source)}, ${q(ch.intro)}, ${q(ch.exam_date)}, ${ch.sort_order}) on conflict (id) do update set subject_id = excluded.subject_id, unit = excluded.unit, title = excluded.title, source = excluded.source, intro = excluded.intro, exam_date = excluded.exam_date, sort_order = excluded.sort_order;\n`;
      const ids = new Set();
      ch.sections.forEach((sec, i) => {
        if (ids.has(sec.id) || allSectionIds.has(sec.id)) throw new Error(`duplicate section id ${sec.id}`);
        ids.add(sec.id);
        allSectionIds.add(sec.id);
        for (const b of sec.body) if (!blockKinds.has(b.kind)) throw new Error(`${sec.id}: unknown block kind ${b.kind}`);
        for (const b of sec.body) if (b.kind === "diagram" && !diagramNames.has(b.name)) throw new Error(`${sec.id}: unknown diagram ${b.name}`);
        for (const v of sec.videos ?? []) if (!/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(v.url)) throw new Error(`${sec.id}: bad video url ${v.url}`);
        s += `insert into public.chapter_sections (id, chapter_id, sort_order, title, book_ref, big_idea, body, checks, videos, updated_at) values (${q(sec.id)}, ${q(ch.id)}, ${i + 1}, ${q(sec.title)}, ${q(sec.book_ref)}, ${q(sec.big_idea)}, ${jsonb(sec.body)}, ${jsonb(sec.checks ?? [])}, ${jsonb(sec.videos ?? [])}, now()) on conflict (id) do update set chapter_id = excluded.chapter_id, sort_order = excluded.sort_order, title = excluded.title, book_ref = excluded.book_ref, big_idea = excluded.big_idea, body = excluded.body, checks = excluded.checks, videos = excluded.videos, updated_at = now();\n`;
      });
      s += `delete from public.chapter_sections where chapter_id = ${q(ch.id)} and id not in (${[...ids].map(q).join(", ")});\n`;
    }
  }
  writeFileSync(join(OUT, "50_study_notes.sql"), s);
}

// ---- 60/61 school-subject quizzes -------------------------------------------
// Same tables and quiz engine as the SAT tests, but test_type "school", a
// school part section ("chem", "smath") and their own domains, so the app
// keeps them out of every SAT screen. Listed in the Study tab under their
// subject (section_scope = subject id).
const SCHOOL = [
  {
    file: "60_chemistry_quizzes.sql",
    header: "-- School-subject quizzes (Chemistry Grade 11). Generated by build.mjs; re-runnable.\n",
    scope: "chemistry",
    section: "chem",
    domains: CHEM_DOMAINS,
    quizzes: CHEM_QUIZZES,
    description: "Work the calculations on paper, then type only the final number. Multiple choice, fill in the blank and calculations. After you finish, review every explanation.",
  },
  {
    file: "61_maths_quizzes.sql",
    header: "-- School-subject quizzes (Mathematics Grade 11). Generated by build.mjs; re-runnable.\n",
    scope: "mathematics",
    section: "smath",
    domains: MATH_DOMAINS,
    quizzes: MATH_QUIZZES,
    retiredSlugs: MATH_RETIRED_SLUGS,
    retiredDomains: MATH_RETIRED_DOMAINS,
    description: "No calculator — paper and pen, like the real exam. Type only the final number; fractions like 3/4 are fine. Matrices are written row by row: [1 2 ; 3 4]. After you finish, review every explanation.",
  },
];
for (const sub of SCHOOL) {
  let s = sub.header;
  // Retired quizzes: delete them (parts and questions cascade) unless she has
  // an attempt on one — then only unpublish it, so her history stays intact.
  if (sub.retiredSlugs?.length) {
    const slugs = sub.retiredSlugs.map(q).join(", ");
    s += `delete from public.tests t where t.slug in (${slugs}) and not exists (select 1 from public.attempts a where a.test_id = t.id);\n`;
    s += `update public.tests set is_published = false where slug in (${slugs});\n`;
  }
  for (const id of sub.retiredDomains ?? [])
    s += `delete from public.domains d where d.id = ${q(id)} and not exists (select 1 from public.questions x where x.domain_id = d.id) and not exists (select 1 from public.tests t where t.focus_domain_id = d.id);\n`;
  for (const d of sub.domains)
    s += `insert into public.domains (id, section, name, weight_pct, sort_order) values (${q(d.id)}, ${q(d.section)}, ${q(d.name)}, ${d.weight}, ${d.order}) on conflict (id) do update set name = excluded.name, section = excluded.section;\n`;
  for (const z of sub.quizzes) {
    s += testSql({
      slug: z.slug,
      title: z.title,
      subtitle: z.subtitle,
      test_type: "school",
      section_scope: sub.scope,
      focus: null,
      difficulty: "mixed",
      description: sub.description,
      sort: z.sort,
      balanceAnswers: "shuffled-mc",
      parts: [{ title: z.title, section: sub.section, duration: z.minutes * 60, questions: z.questions }],
    });
  }
  writeFileSync(join(OUT, sub.file), s);

  const domainIds = new Set(sub.domains.map((d) => d.id));
  const bad = [];
  for (const d of sub.domains) if (d.section !== sub.section) bad.push(`domain ${d.id} has section ${d.section}`);
  for (const z of sub.quizzes)
    for (const x of z.questions) {
      const where = `${z.slug}: ${x.prompt.slice(0, 50)}`;
      if (!domainIds.has(x.d)) bad.push(`unknown domain ${x.d} — ${where}`);
      if (x.type === "mc" && (x.choices?.length !== 4 || new Set(x.choices).size !== 4)) bad.push(`choices — ${where}`);
      if (x.type === "mc" && !"ABCD".includes(x.ans)) bad.push(`answer — ${where}`);
      if (x.type === "spr" && (x.choices || !x.ans)) bad.push(`spr shape — ${where}`);
      if (!x.exp || x.exp.length < 40) bad.push(`explanation — ${where}`);
      if (/\b[Cc]hoices? [A-D]\b/.test(x.exp)) bad.push(`explanation cites a choice letter — ${where}`);
    }
  if (bad.length) throw new Error(`${sub.scope} quiz problems:\n` + bad.join("\n"));
}

// ---- sanity checks ---------------------------------------------------------
const problems = [];
let mockCount = 0;
for (const m of [mock, mock2, mock3]) {
  const n = m.parts.reduce((acc, p) => acc + p.questions.length, 0);
  mockCount += n;
  if (n !== 98) problems.push(`${m.title} has ${n} questions, expected 98`);
  m.parts.forEach((p, i) => {
    const expected = p.section === "rw" ? 27 : 22;
    if (p.questions.length !== expected)
      problems.push(`${m.title} part ${i + 1} has ${p.questions.length}, expected ${expected}`);
  });
  // Official domain weightings, per module.
  const WANT = { rw: { craft_structure: 8, information_ideas: 7, standard_conventions: 7, expression_ideas: 5 },
                 math: { algebra: 8, advanced_math: 8, psda: 3, geometry_trig: 3 } };
  m.parts.forEach((p, i) => {
    const counts = {};
    p.questions.forEach((x) => (counts[x.d] = (counts[x.d] ?? 0) + 1));
    for (const [dom, want] of Object.entries(WANT[p.section]))
      if ((counts[dom] ?? 0) !== want)
        problems.push(`${m.title} part ${i + 1}: ${dom} has ${counts[dom] ?? 0}, expected ${want}`);
  });
  // Student-produced responses should be roughly a quarter of Math.
  const mathQs = m.parts.filter((p) => p.section === "math").flatMap((p) => p.questions);
  const spr = mathQs.filter((x) => x.type === "spr").length;
  if (spr < 9 || spr > 13)
    problems.push(`${m.title} has ${spr} SPR math questions, expected 9-13 (~25% of 44)`);
}
for (const d of DRILLS)
  if (d.questions.length < 8) problems.push(`${d.slug} has only ${d.questions.length} questions`);
const skillIds = new Set(SKILLS.map((s) => s[0]));
const all = [
  ...mock.parts.flatMap((p) => p.questions),
  ...mock2.parts.flatMap((p) => p.questions),
  ...mock3.parts.flatMap((p) => p.questions),
  ...DRILLS.flatMap((d) => d.questions),
  ...WEEK1_DAYS.flatMap((d) => d.questions),
];
for (const d of WEEK1_DAYS) {
  const keys = {};
  d.questions.forEach((x) => x.type === "mc" && (keys[x.ans] = (keys[x.ans] ?? 0) + 1));
  if (Object.values(keys).some((n) => n > 5)) problems.push(`${d.slug} answer key skewed: ${JSON.stringify(keys)}`);
}
for (const x of all) {
  if (x.s && !skillIds.has(x.s)) problems.push(`unknown skill ${x.s}`);
  if (!x.exp || x.exp.length < 60) problems.push(`weak explanation: ${x.prompt.slice(0, 50)}`);
  if (x.type === "mc" && (!x.choices || x.choices.length !== 4))
    problems.push(`bad choices: ${x.prompt.slice(0, 50)}`);
  if (x.type === "mc" && !"ABCD".includes(x.ans)) problems.push(`bad answer: ${x.prompt.slice(0, 40)}`);
}
if (problems.length) {
  console.error("SEED PROBLEMS:\n" + problems.join("\n"));
  process.exit(1);
}
console.log(`OK — 3 mocks (${mockCount} questions), ${DRILLS.length} drills, ${WEEK1_DAYS.length} daily sets, ${all.length} total.`);
