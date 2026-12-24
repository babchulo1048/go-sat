// Chemistry final-exam prep, week 1 (Dec 2026): watch, then test yourself.
// She is home on break with about three weeks to the finals. This week is
// diagnosis: short videos per unit, then the unit quizzes and the final
// practice exam (supabase/seed-src/school/chemistry-quizzes.mjs). Her results
// decide what the notes for the next two weeks focus on.
//
// Pages are the PRINTED page numbers in her textbook. Section ids append-only.

export const SUBJECTS = [
  { id: "chemistry", name: "Chemistry", grade: "Grade 11", sort_order: 1 },
];

const yt = (id, title, channel, minutes) => ({
  url: `https://www.youtube.com/watch?v=${id}`,
  title,
  channel,
  minutes,
});

const QUIZ_NOTE =
  "The quizzes are on the **Study** page, under **Chemistry → Quizzes** (below the chapters).";

const finalPrep = {
  id: "chem-g11-final-prep",
  subject_id: "chemistry",
  unit: "Final exam · Units 1–3",
  title: "Final exam prep — week 1: watch, then test yourself",
  source: "Textbook Units 1–3 (pages 1–192)",
  exam_date: null,
  sort_order: -1,
  intro:
    "Three weeks to the final. **This week is about finding out what you already know.** For each unit: watch two or three short videos, then take that unit’s quiz — no notes, calculations on paper. At the end of the week, take the final practice exam. Your results show exactly which topics the notes for the next two weeks should cover, so nobody wastes time on what you already know.",
  sections: [
    {
      id: "fp-1-plan",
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
            "Take each quiz **without notes or the book** — this is to find out what you really know.",
            "For calculations, **work on paper**, then type only the final number. Small rounding differences are accepted.",
            "Fill-in-the-blank: type one word or short term. Capitals don’t matter; spelling does.",
            "After the quiz, **read the explanation for every question** — right or wrong. Each calculation shows the full working.",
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
      id: "fp-2-unit1",
      title: "Unit 1 — Atomic structure",
      book_ref: "Unit 1 · pages 1–65",
      big_idea: "From Dalton’s solid ball to clouds of probability: how we discovered what is inside an atom, and where its electrons are.",
      body: [
        {
          kind: "bullets",
          items: [
            "**1.1–1.2** Dalton’s atomic theory and the laws of conservation of mass, definite proportions and multiple proportions.",
            "**1.3–1.4** Discovery of the electron (Thomson), radioactivity (α, β, γ), the nucleus (Rutherford), isotopes and relative atomic mass.",
            "**1.5** Light: c = λν and E = hν, line spectra, and the Bohr model of hydrogen.",
            "**1.6–1.8** Quantum numbers and orbitals, electron configurations, and periodic trends.",
          ],
        },
        {
          kind: "callout",
          tone: "book",
          title: "Your notes",
          text: "Sections 1.5 (Bohr) to 1.8 already have notes here: **Unit 1 · Part II and Part III**. For 1.1–1.4, use your textbook — notes for those will come after the quiz shows what you need.",
        },
        { kind: "callout", tone: "idea", title: "Then", text: "Take the **Unit 1 quiz**. " + QUIZ_NOTE },
      ],
      checks: [],
      videos: [
        yt("xazQRcSCRaY", "The 2,400-year search for the atom", "TED-Ed", 5),
        yt("au2HCVn9IJI", "Bohr Model of the Hydrogen Atom", "Professor Dave Explains", 5),
        yt("Aoi4j8es4gQ", "Quantum Numbers, Atomic Orbitals, and Electron Configurations", "Professor Dave Explains", 9),
      ],
    },
    {
      id: "fp-3-unit2",
      title: "Unit 2 — Chemical bonding",
      book_ref: "Unit 2 · pages 66–143",
      big_idea: "Atoms give, share or pool electrons; the result decides a molecule’s shape, its polarity, and how strongly molecules stick together.",
      body: [
        {
          kind: "bullets",
          items: [
            "**2.1–2.2** Ionic bonds, Lewis symbols, lattice energy and the Born–Haber cycle.",
            "**2.3** Covalent bonds, Lewis structures, VSEPR shapes, polarity and intermolecular forces.",
            "**2.4–2.6** Metallic bonding, σ/π bonds and hybridization, MO theory, and crystal types.",
          ],
        },
        {
          kind: "callout",
          tone: "book",
          title: "Your notes",
          text: "This unit already has full notes: **Unit 2 · Parts A, B and C**, plus the test-prep chapter for pages 100–130 with the moving drawings.",
        },
        { kind: "callout", tone: "idea", title: "Then", text: "Take the **Unit 2 quiz**. " + QUIZ_NOTE },
      ],
      checks: [],
      videos: [
        yt("PoQjsnQmxok", "The Chemical Bond: Covalent vs. Ionic and Polar vs. Nonpolar", "Professor Dave Explains", 4),
        yt("PVL24HAesnc", "Polar & Non-Polar Molecules", "CrashCourse", 11),
        yt("pdJeQUd2g_4", "Hybridization of Atomic Orbitals — Sigma & Pi Bonds", "The Organic Chemistry Tutor", 11),
      ],
    },
    {
      id: "fp-4-unit3",
      title: "Unit 3 — Physical states of matter",
      book_ref: "Unit 3 · pages 144–192",
      big_idea: "Particles always move. How fast they move and how strongly they attract decide whether a substance is a solid, a liquid or a gas — and the gas laws follow.",
      body: [
        {
          kind: "bullets",
          items: [
            "**3.1–3.2** The states of matter and the kinetic theory.",
            "**3.3** Gases: Boyle, Charles, Gay-Lussac, the combined gas law, Avogadro, PV = nRT, and Graham’s law of diffusion.",
            "**3.4** Liquids: evaporation, vapor pressure, boiling point, heat of vaporization.",
            "**3.5** Solids and phase changes: melting, freezing, sublimation, heating curves.",
          ],
        },
        {
          kind: "formula",
          text: "PV = nRT",
          note: "R = 0.082 atm·L/(mol·K) · always use kelvin: K = °C + 273 · STP: 273 K, 1 atm, 22.4 L/mol",
        },
        {
          kind: "callout",
          tone: "book",
          title: "Your textbook",
          text: "No notes yet for this unit — use **pages 150–172** for the gas laws and their worked examples. Two slips in the book: Example 3.6 writes 193 K where it means **293 K** (20 °C), and Example 3.7 says “NH₃ diffuses faster” when it compares **O₂** with CO₂.",
        },
        { kind: "callout", tone: "idea", title: "Then", text: "Take the **Unit 3 quiz**. " + QUIZ_NOTE },
      ],
      checks: [],
      videos: [
        yt("BY9VGS2eXas", "The ABC’s of gas: Avogadro, Boyle, Charles", "TED-Ed", 3),
        yt("robEY-idcLU", "Kinetic Molecular Theory and the Ideal Gas Laws", "Professor Dave Explains", 5),
        yt("oc0ypeDELb0", "Phase Changes, Heats of Fusion and Vaporization", "Professor Dave Explains", 5),
        yt("ffBusZO-TO0", "Vapor Pressure and Boiling", "Wayne Breslyn", 2),
      ],
    },
    {
      id: "fp-5-final",
      title: "The final practice exam",
      book_ref: "Units 1–3",
      big_idea: "30 questions from all three units in 50 minutes — the closest thing to the real final.",
      body: [
        {
          kind: "steps",
          items: [
            "Take it **after** the three unit quizzes, in one sitting, timed.",
            "No notes, no book. Calculator allowed (tap **Calculator** at the top).",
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
