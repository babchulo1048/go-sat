import type { Question } from "@/types/db";

/**
 * Pure answer checking — no database, no side effects, so it can be tested
 * directly. Kept separate from scoring.ts for exactly that reason.
 */

/**
 * Parse "13/5", "2.6", ".5", "-3", "1,200" into a number. Null if not numeric.
 * Also scientific notation as typed on a phone: "3.3e-19", "3.3×10^-19",
 * "3.3x10^-19", "3.3*10^-19".
 */
export function toNumber(raw: string): number | null {
  const s = raw
    .trim()
    .replace(/\s+/g, "")
    .replace(/,/g, "")
    .replace(/[−–]/g, "-")
    .replace(/[x×*]10\^/i, "e");
  if (!s) return null;

  const fraction = /^(-?\d+)\/(-?\d+)$/.exec(s);
  if (fraction) {
    const denom = Number(fraction[2]);
    if (denom === 0) return null;
    return Number(fraction[1]) / denom;
  }

  if (!/^-?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/** For word answers: case, spaces and punctuation don't matter ("Hund's rule" = "hunds rule"). */
function normaliseText(raw: string): string {
  return raw.trim().replace(/\s+/g, "").replace(/[,.'’‘`"-]/g, "").toLowerCase();
}

/**
 * accepted_answers may carry one "tol:<fraction>" entry: a relative tolerance
 * for calculation answers, e.g. "tol:0.02" accepts within 2%, so an answer
 * worked by hand with rounded constants still counts. Default is 0.1%.
 */
const TOL_PREFIX = "tol:";

/**
 * Student-produced responses accept any equivalent form: 13/5, 2.6 and 2.60
 * are the same answer. Numeric comparison is the primary route, with a
 * relative tolerance so a correctly truncated or rounded entry (the real test
 * asks for the answer to fill the entry field) still counts.
 */
export function checkAnswer(question: Question, selected: string | null): boolean {
  if (selected === null || selected.trim() === "") return false;

  if (question.question_type === "mc") {
    return (
      selected.trim().toUpperCase() === question.correct_answer.trim().toUpperCase()
    );
  }

  const extra = question.accepted_answers ?? [];
  const tolEntry = extra.find((c) => c.startsWith(TOL_PREFIX));
  const relTol = tolEntry ? Number(tolEntry.slice(TOL_PREFIX.length)) || 1e-3 : 1e-3;
  const candidates = [question.correct_answer, ...extra.filter((c) => !c.startsWith(TOL_PREFIX))];

  // Text matching is only for word answers. Numbers go through toNumber, because
  // normaliseText drops "-" and "." — "3" would otherwise match "-3", and
  // "1.200" would match "1,200".
  const given = normaliseText(selected);
  if (candidates.some((c) => toNumber(c) === null && normaliseText(c) === given)) return true;

  const givenNum = toNumber(selected);
  if (givenNum === null) return false;

  return candidates.some((c) => {
    const n = toNumber(c);
    if (n === null) return false;
    if (n === givenNum) return true;
    // SAT questions keep their original rule; a "tol:" question scales with the
    // answer so tiny values like 3.3e-19 are compared fairly.
    const tolerance = tolEntry ? Math.abs(n) * relTol : Math.max(Math.abs(n) * 1e-3, 1e-6);
    return Math.abs(n - givenNum) <= tolerance;
  });
}
