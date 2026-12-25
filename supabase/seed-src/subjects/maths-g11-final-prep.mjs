// Mathematics final-exam prep, week 1 (Dec 2026): watch, then test yourself.
// Same plan as chemistry-g11-final-prep.mjs: short videos per unit, then the
// unit quizzes and the final practice exam (school/maths-quizzes.mjs).
// Her maths final covers Units 2–5 (changed from 1–3 on 25 Dec 2026). Her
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
  unit: "Final exam · Units 2–5",
  title: "Final exam prep — week 1: watch, then test yourself",
  source: "Textbook Units 2–5 (pages 83–312)",
  exam_date: null,
  sort_order: -1,
  intro:
    "Same plan as chemistry. **This week is about finding out what you already know.** For each unit: watch the short videos, then take that unit’s quiz — no notes, no calculator, working on paper. At the end, take the final practice exam. Your results show which topics the notes for the next two weeks should cover.",
  sections: [
    {
      id: "math-fp-1-plan",
      title: "The plan for this week",
      book_ref: "Units 2–5",
      big_idea: "Your exam covers Units 2–5. One unit a day: videos first, then the quiz. The final practice exam on the last day.",
      body: [
        {
          kind: "table",
          head: ["Day", "Do", "Time"],
          rows: [
            ["1", "Unit 2 videos, then the **Unit 2 quiz**", "about 1 h"],
            ["2", "Unit 3 videos, then the **Unit 3 quiz**", "about 1 h"],
            ["3", "Unit 4 videos, then the **Unit 4 quiz**", "about 1 h"],
            ["4", "Unit 5 videos, then the **Unit 5 quiz**", "about 1 h"],
            ["5", "The **final practice exam** — all four units", "about 1 h 20"],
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
      id: "math-fp-6-unit4",
      title: "Unit 4 — Determinants",
      book_ref: "Unit 4 · pages 207–250",
      big_idea: "One number that tells you everything about a square matrix: if it is 0, the matrix has no inverse. It also gives you inverses (adjoint), solves systems (Cramer) and finds areas.",
      body: [
        {
          kind: "bullets",
          items: [
            "**4.1–4.3** 2 × 2: ad − bc. Minors Mᵢⱼ and cofactors Cᵢⱼ = (−1)^(i+j) Mᵢⱼ. 3 × 3: expand along any row — pick the row with the most zeros.",
            "**4.4** Properties: triangular → product of the diagonal; swap rows → sign flips; |kA| = kⁿ|A|; det(AB) = det A · det B; det Aᵗ = det A; det A⁻¹ = 1/det A.",
            "**4.5** Inverse: A⁻¹ = (1/|A|) Adj(A), where Adj(A) is the transpose of the cofactor matrix. det A = 0 → no inverse.",
            "**4.6** Cramer’s rule: x = Dₓ/D, y = D_y/D, z = D_z/D. If D = 0, use elimination instead.",
            "**4.7** Area of a triangle = ½|det| with a column of 1s; collinear points → det = 0.",
          ],
        },
        {
          kind: "callout",
          tone: "book",
          title: "Look in your book",
          text: "**pp. 217–218** — expanding along a row and the + − sign pattern. **pp. 223–228** — the properties, including Example 6 (det(2ABᵗ)). **pp. 230–234** — the adjoint and the 3 × 3 inverse. **pp. 237–238 and 244–246** — Cramer for 3 variables, area and collinearity. Careful: in this book **Aᵢⱼ means the crossed-out submatrix**, not the cofactor — the cofactor is **Cᵢⱼ**.",
        },
        { kind: "callout", tone: "idea", title: "Then", text: "Take the **Unit 4 quiz**. " + QUIZ_NOTE },
      ],
      checks: [],
      videos: [
        yt("KMKd993vG9Q", "Matrices — Minors and Cofactors", "Don't Memorise", 4),
        yt("ZMuWKZya2E0", "Determinant of a 3x3 Matrix Using Cofactor Expansion", "Engineer4Free", 7),
        yt("72UbJDJEm50", "Inverse of a 3x3 Matrix Using the Adjoint Method", "codemaths", 6),
        yt("fir9bSMloJg", "Cramer's Rule — 3x3 System Fully Worked Example", "The Complete Guide to Everything", 4),
      ],
    },
    {
      id: "math-fp-7-unit5",
      title: "Unit 5 — Vectors",
      book_ref: "Unit 5 · pages 251–312",
      big_idea: "An arrow with a size and a direction. The dot product tells you the angle (0 → perpendicular); the cross product gives a perpendicular vector whose length is an area.",
      body: [
        {
          kind: "bullets",
          items: [
            "**5.1–5.2** Scalars vs vectors, components PQ→ = (x₂ − x₁, y₂ − y₁), adding, scalar multiples, i j form, length |u| and unit vector û = u/|u|, parallel vectors (u = kv).",
            "**5.3** Dot product u · v = |u||v| cos θ = u₁v₁ + u₂v₂ (+ u₃v₃). Cross product u × v by the i j k determinant; |u × v| = area of the parallelogram.",
            "**5.4** Angles, work W = F · d, triangle area ½|PQ→ × PR→|, torque.",
            "**5.5** Lines (vector and parametric form), circles, tangent lines.",
          ],
        },
        {
          kind: "callout",
          tone: "book",
          title: "Look in your book",
          text: "**pp. 269–272** — length, unit and parallel vectors. **pp. 275–280** — the dot product notes and Example 5. **pp. 287–295** — the cross product, areas, work and torque. **pp. 296–305** — lines, circles and tangents. Book slip: **Review question 10 (p. 312)** — neither point is actually on that circle, so skip it.",
        },
        { kind: "callout", tone: "idea", title: "Then", text: "Take the **Unit 5 quiz**. " + QUIZ_NOTE },
      ],
      checks: [],
      videos: [
        yt("KBSCMTYaH1s", "Introduction to Vectors and Their Operations", "Professor Dave Explains", 10),
        yt("f5DHYCKyVRo", "How To Find The Unit Vector", "The Organic Chemistry Tutor", 5),
        yt("0iNrGpwZwog", "The Vector Dot Product", "Professor Dave Explains", 7),
        yt("gPnWm-IXoAY", "The Vector Cross Product", "Professor Dave Explains", 7),
      ],
    },
    {
      id: "math-fp-5-final",
      title: "The final practice exam",
      book_ref: "Units 2–5",
      big_idea: "32 questions from Units 2–5 in 64 minutes — the closest thing to the real final.",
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
