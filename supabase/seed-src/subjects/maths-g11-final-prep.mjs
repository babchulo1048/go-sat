// Mathematics final-exam prep, week 1 (Dec 2026): watch, then test yourself.
// Same plan as chemistry-g11-final-prep.mjs: short videos per unit, then the
// unit quizzes and the final practice exam (school/maths-quizzes.mjs). Her
// results decide what the notes for the next two weeks focus on.
//
// Textbook: Grade 11 Mathematics, new curriculum (MoE 2023). Pages are the
// PRINTED page numbers (PDF page = printed + 12). Book slips listed below were
// checked against the page images. Section ids append-only.

export const SUBJECTS = [
  { id: "mathematics", name: "Mathematics", grade: "Grade 11", sort_order: 2 },
];

const yt = (id, title, channel, minutes) => ({
  url: `https://www.youtube.com/watch?v=${id}`,
  title,
  channel,
  minutes,
});

const QUIZ_NOTE =
  "The quizzes are on the **Study** page, under **Mathematics → Quizzes** (below the chapters).";

const finalPrep = {
  id: "math-g11-final-prep",
  subject_id: "mathematics",
  unit: "Final exam · Units 1–3",
  title: "Final exam prep — week 1: watch, then test yourself",
  source: "Textbook Units 1–3 (pages 1–206)",
  exam_date: null,
  sort_order: -1,
  intro:
    "Same plan as chemistry. **This week is about finding out what you already know.** For each unit: watch the short videos, then take that unit’s quiz — no notes, no calculator, working on paper. At the end, take the final practice exam. Your results show which topics the notes for the next two weeks should cover.",
  sections: [
    {
      id: "math-fp-1-plan",
      title: "The plan for this week",
      book_ref: "Units 1–3",
      big_idea: "One unit a day: videos first, then the quiz. The final practice exam on the last day.",
      body: [
        {
          kind: "table",
          head: ["Day", "Do", "Time"],
          rows: [
            ["1", "Unit 1 videos (Section 2), then the **Unit 1 quiz**", "about 1 h"],
            ["2", "Unit 2 videos (Section 3), then the **Unit 2 quiz**", "about 1 h"],
            ["3", "Unit 3 videos (Section 4), then the **Unit 3 quiz**", "about 1 h"],
            ["4", "The **final practice exam** — all three units", "about 1 h 15"],
          ],
        },
        { kind: "callout", tone: "idea", title: "Where the quizzes are", text: QUIZ_NOTE },
        {
          kind: "steps",
          items: [
            "Take each quiz **without notes, the book or a calculator** — like the real exam.",
            "Keep **paper and pen** next to you. Work every calculation on paper, then type only the final number. Fractions like 15/8 are fine.",
            "Fill-in-the-blank: type one word. Capitals don’t matter; spelling does.",
            "Matrices are written row by row: **[1 2 ; 3 4]** means first row 1 2, second row 3 4.",
            "After the quiz, **read the explanation for every question** — right or wrong. Each one shows the full working.",
          ],
        },
        {
          kind: "callout",
          tone: "warn",
          text: "Don’t worry about the score. A low score this week is useful: it tells us exactly what to fix in the next two weeks.",
        },
      ],
      checks: [],
      videos: [],
    },
    {
      id: "math-fp-2-unit1",
      title: "Unit 1 — Relations and functions",
      book_ref: "Unit 1 · pages 1–82",
      big_idea: "A function is a machine with one output for each input. Learn the special machines (power, |x|, sgn x, ⌊x⌋), how to chain them (g∘f) and how to run them backwards (f⁻¹).",
      body: [
        {
          kind: "bullets",
          items: [
            "**1.1–1.2** Relations, Dom(R) and Ran(R), and the inverse relation R⁻¹ (swap every pair; reflect in y = x).",
            "**1.3** Types of functions: power functions xʳ, the absolute value |x|, the signum sgn x, and the greatest integer ⌊x⌋.",
            "**1.4** Composition: (g∘f)(x) = g(f(x)) — f first, then g.",
            "**1.5** Inverse functions: swap x and y, solve for y. Check with f(f⁻¹(x)) = x.",
            "**1.6** Applications: cost, profit and economy models.",
          ],
        },
        {
          kind: "callout",
          tone: "book",
          title: "Look in your book",
          text: "**pp. 29–43** — the ten domain/range cases for power functions (most likely exam table). **pp. 58–64** — ⌊x⌋ and equations like ⌊x + 3⌋ = 10. **pp. 64–75** — composition and inverses. Two slips in the **Summary on p. 80**: item 10 should say f(x) = ⌊x⌋, and item 11 has f∘g and g∘f the wrong way round — trust Definition 1.9: (g∘f)(x) = g(f(x)).",
        },
        { kind: "callout", tone: "idea", title: "Then", text: "Take the **Unit 1 quiz**. " + QUIZ_NOTE },
      ],
      checks: [],
      videos: [
        yt("ZFPkQkURSxk", "Composite Functions", "The Organic Chemistry Tutor", 5),
        yt("-l7U3dEAGa4", "How to Find the Inverse of a Function", "NancyPi", 5),
        yt("f0Ne5HIqnmI", "Greatest Integer Function", "Khan Academy India", 5),
        yt("7jrXMZpqewc", "Signum function", "Khan Academy India", 3),
      ],
    },
    {
      id: "math-fp-3-unit2",
      title: "Unit 2 — Rational expressions and rational functions",
      book_ref: "Unit 2 · pages 83–130",
      big_idea: "A fraction of two polynomials. Factor first — then you can simplify it, split it (partial fractions), solve it with a sign chart, and find where its graph runs off to infinity (asymptotes).",
      body: [
        {
          kind: "bullets",
          items: [
            "**2.1** Domain (denominator ≠ 0), simplifying, the four operations, and partial fractions (Cases I–IV, by equating coefficients).",
            "**2.2** Rational equations, and rational inequalities with a **sign chart**. Never multiply an inequality by something whose sign you don’t know.",
            "**2.3** Graphs: vertical asymptotes, horizontal asymptotes (compare degrees), oblique asymptotes (long division), holes.",
            "**2.4** Applications: work-rate (add the rates!), proportion and mixture problems.",
          ],
        },
        {
          kind: "callout",
          tone: "book",
          title: "Look in your book",
          text: "**pp. 115–116** — the six asymptote rules (learn these). **pp. 107–109** — sign charts. **pp. 96–102** — partial fractions. Book slips: **p. 90** says x ≠ −1 where it should be x ≠ 1; **Fig 2.4 (p. 121)** labels the vertical asymptote “y = −2” — it is **x = −2**; the table on **p. 123** gives −24 at x = −3, but it is **−26**.",
        },
        { kind: "callout", tone: "idea", title: "Then", text: "Take the **Unit 2 quiz**. " + QUIZ_NOTE },
      ],
      checks: [],
      videos: [
        yt("uVpsz-xpnPo", "Simplifying Rational Expressions", "The Organic Chemistry Tutor", 11),
        yt("1fR_9ke5-n8", "Solving Rational Equations", "The Organic Chemistry Tutor", 11),
        yt("wXkheTuo6Qk", "How to Solve a Rational Inequality with a Sign Chart", "Prof. Redden", 5),
        yt("HeqfhnKncjc", "Finding All Asymptotes of a Rational Function", "Patrick J", 7),
      ],
    },
    {
      id: "math-fp-4-unit3",
      title: "Unit 3 — Matrices",
      book_ref: "Unit 3 · pages 131–206",
      big_idea: "A matrix is a table of numbers with its own arithmetic. Row operations let you solve systems of equations and find inverses — the same moves every time.",
      body: [
        {
          kind: "bullets",
          items: [
            "**3.1–3.2** Size m × n, equality, addition, scalar multiples, multiplication (row × column), transpose. **AB ≠ BA** in general.",
            "**3.3** Special matrices: symmetric (Aᵗ = A), skew-symmetric (Aᵗ = −A), diagonal, scalar, triangular, trace.",
            "**3.4** Row operations, REF and RREF.",
            "**3.5–3.6** Systems: consistent / inconsistent, Gaussian elimination and Gauss–Jordan.",
            "**3.7** Inverse: reduce (A | I) to (I | A⁻¹). If a zero row appears, A is singular.",
          ],
        },
        {
          kind: "callout",
          tone: "book",
          title: "Look in your book",
          text: "**pp. 149–154** — matrix multiplication traps (AB ≠ BA, AB = 0 with A, B ≠ 0). **pp. 157–162** — special matrices. **pp. 168–173 and 189–192** — REF/RREF and Gaussian elimination. **pp. 196–199** — inverse by (A | I). Book slip on **p. 171**: “R₂ − 2R₂” should be **R₂ − 2R₁**, and the third row there is printed wrong — don’t copy it.",
        },
        { kind: "callout", tone: "idea", title: "Then", text: "Take the **Unit 3 quiz**. " + QUIZ_NOTE },
      ],
      checks: [],
      videos: [
        yt("2spTnAiQg4M", "How To Multiply Matrices — Quick & Easy", "The Organic Chemistry Tutor", 11),
        yt("OFWIENHUzXE", "What is a Skew-Symmetric Matrix?", "The Complete Guide to Everything", 4),
        yt("eYSASx8_nyg", "Gauss Jordan Elimination & Reduced Row Echelon Form", "The Organic Chemistry Tutor", 11),
        yt("cJg2AuSFdjw", "Inverse Matrix Using Gauss-Jordan / Row Reduction", "Patrick J", 5),
      ],
    },
    {
      id: "math-fp-5-final",
      title: "The final practice exam",
      book_ref: "Units 1–3",
      big_idea: "30 questions from all three units in 60 minutes — the closest thing to the real final.",
      body: [
        {
          kind: "steps",
          items: [
            "Take it **after** the three unit quizzes, in one sitting, timed.",
            "No notes, no book, no calculator. Paper and pen only.",
            "When you finish, look at the results by unit: the weakest unit is where next week starts.",
          ],
        },
        { kind: "callout", tone: "idea", title: "Where it is", text: QUIZ_NOTE },
      ],
      checks: [],
      videos: [],
    },
  ],
};

export const CHAPTERS = [finalPrep];
