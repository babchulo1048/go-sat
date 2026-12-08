// Chemistry test prep — textbook pages 100–130 (test Thu 10 Dec 2026).
// One 3-hour session on Wednesday after school. Deliberately compact: it
// points to her existing Unit 2 notes and never repeats the book; only the
// summary, the decision rules, the traps and a practice test live here.
// Planned with Fable (8 Dec 2026); answers checked against the textbook.
//
// Pages are the PRINTED page numbers (PDF page = printed + 15).
// Section ids are append-only.

const yt = (id, title, channel, minutes) => ({
  url: `https://www.youtube.com/watch?v=${id}`,
  title,
  channel,
  minutes,
});

export const SUBJECTS = [
  { id: "chemistry", name: "Chemistry", grade: "Grade 11", sort_order: 1 },
];

const testprep = {
  id: "chem-g11-u2-testprep",
  subject_id: "chemistry",
  unit: "Test prep · pages 100–130",
  title: "Thursday’s test: your 3-hour plan",
  source: "Textbook pages 100–130 (shapes, polarity, forces, metals, hybridization)",
  exam_date: "2026-12-10",
  sort_order: 0,
  intro:
    "One session, about 3 hours, Wednesday after school. **Don’t reread the whole book.** Learn one skill — **counting electron groups on the central atom** — because shape, angle, hybridization and polarity all come from that number. Then test yourself.",
  sections: [
    {
      id: "tp-1-plan",
      title: "The plan — 3 hours",
      book_ref: "pages 100–130",
      big_idea: "For each part: short video → moving drawing → summary → the book pages it points to. Then test yourself.",
      body: [
        {
          kind: "table",
          head: ["Min", "Do"],
          rows: [
            ["45", "**Section 2 — shapes.** Video, the two drawings, the tables. Then cover them and redraw from memory."],
            ["30", "**Section 3 — polarity and forces.** Two short videos, the tug-of-war drawing, the rules."],
            ["35", "**Section 4 — σ/π, hybridization, metals.** Three short videos and three drawings."],
            ["10", "Break."],
            ["35", "**Section 6 — practice test.** On paper, no notes, timed."],
            ["25", "Mark it, fix your mistakes, then **Section 5 — traps**."],
          ],
        },
        {
          kind: "callout",
          tone: "idea",
          title: "Draw, don’t just read",
          text: "Each drawing animates the way you would sketch it — tap **Replay** to watch again. Then **draw it yourself on paper** without looking. Drawing is what makes it stick.",
        },
        {
          kind: "callout",
          tone: "book",
          title: "Your textbook",
          text: "Each section ends with a **“Look in your book”** box: only the pages and figures worth opening. You don’t need to reread pages 100–130 from start to end.",
        },
        {
          kind: "callout",
          tone: "warn",
          text: "Always **write the lone-pair count before naming a shape**, and write each answer on paper before tapping “Show answer”.",
        },
      ],
      checks: [],
      videos: [],
    },
    {
      id: "tp-2-one-screen",
      title: "Shapes on one screen",
      book_ref: "p. 100–130",
      big_idea: "Count the electron groups on the central atom — that one number gives the arrangement, the hybrid and the ideal angle.",
      body: [
        {
          kind: "p",
          text: "**Electron groups** = bonds + lone pairs on the central atom. A double or triple bond counts as **one** group. The groups push each other as far apart as possible.",
        },
        { kind: "diagram", name: "draw-tetrahedral", caption: "How to draw CH₄ in 3-D — try it on paper" },
        { kind: "heading", text: "A — the count decides the hybrid" },
        {
          kind: "table",
          head: ["Groups", "Arrangement", "Hybrid", "Angle"],
          rows: [
            ["2", "Linear", "sp", "180°"],
            ["3", "Trigonal planar", "sp²", "120°"],
            ["4", "Tetrahedral", "sp³", "109.5°"],
            ["5", "Trigonal bipyramidal", "sp³d", "90°, 120°"],
            ["6", "Octahedral", "sp³d²", "90°"],
          ],
        },
        { kind: "heading", text: "B — lone pairs decide the shape" },
        { kind: "diagram", name: "lone-pair-squeeze", caption: "Same 4 groups, more lone pairs → smaller angle" },
        {
          kind: "table",
          head: ["Bonds + lone pairs", "Shape", "Angle", "Example · polar?"],
          rows: [
            ["2 + 0", "Linear", "180°", "CO₂ · no"],
            ["3 + 0", "Trigonal planar", "120°", "BF₃ · no"],
            ["2 + 1", "Bent", "< 120°", "SO₂ · yes"],
            ["4 + 0", "Tetrahedral", "109.5°", "CH₄ · no"],
            ["3 + 1", "Trigonal pyramidal", "107°", "NH₃ · yes"],
            ["2 + 2", "Bent", "104.5°", "H₂O · yes"],
            ["5 + 0", "Trigonal bipyramidal", "90°, 120°", "PCl₅ · no"],
            ["4 + 1", "Seesaw", "< 90°, < 120°", "SF₄ · yes"],
            ["2 + 3", "Linear", "180°", "I₃⁻ · no"],
            ["6 + 0", "Octahedral", "90°", "SF₆ · no"],
            ["5 + 1", "Square pyramidal", "≈ 90°", "IF₅ · yes"],
            ["4 + 2", "Square planar", "90°", "XeF₄ · no"],
          ],
        },
        {
          kind: "callout",
          tone: "idea",
          text: "Lone pairs never change the **arrangement** or the **hybrid** — only the **shape name**, and they squeeze the angle (lone–lone > lone–bond > bond–bond). NH₃: sp³, tetrahedral arrangement, **trigonal pyramidal shape**.",
        },
        {
          kind: "callout",
          tone: "book",
          title: "Look in your book",
          text: "**p. 101, Figure 2.7** — the five basic shapes as ball-and-stick models. **p. 102–103** — the drawings of SO₂, NH₃, H₂O and SF₄ (where the lone pair sits).",
        },
      ],
      checks: [
        { q: "H₂O: groups, hybrid, shape, angle?", a: "4 groups (2 bonds + 2 lone pairs) → sp³, bent, 104.5°." },
        { q: "When are the shape and the arrangement the same?", a: "When the central atom has no lone pairs." },
      ],
      videos: [yt("Q9-JjyAEqnU", "VSEPR Theory and Molecular Geometry", "Professor Dave Explains", 7)],
    },
    {
      id: "tp-3-decide-fast",
      title: "Polarity and forces between molecules",
      book_ref: "p. 103–110",
      big_idea: "Shape decides polarity; polarity decides the forces between molecules; the forces decide the boiling point.",
      body: [
        { kind: "heading", text: "Polar or not?" },
        { kind: "diagram", name: "polarity-tug", caption: "Each polar bond pulls like a rope — does the shape cancel them?" },
        {
          kind: "p",
          text: "**Polar** if the central atom has lone pairs **or** the outer atoms are different. Symmetric shapes with identical outer atoms cancel: CO₂, BF₃, CCl₄ are non-polar even though their bonds are polar.",
        },
        { kind: "heading", text: "Which forces between molecules?" },
        {
          kind: "steps",
          items: [
            "Ions? → ionic attraction, the strongest.",
            "H bonded **directly** to N, O or F? → hydrogen bonding.",
            "Polar molecule? → dipole–dipole.",
            "**Always** London forces too — bigger molecule, stronger London.",
          ],
        },
        {
          kind: "p",
          text: "Higher boiling point = stronger forces. Compare the strongest force first; if it’s the same type, the bigger molecule wins.",
        },
        {
          kind: "callout",
          tone: "book",
          title: "Look in your book",
          text: "**p. 104–105** — CO₂ vs H₂O and cis vs trans dichloroethene (the diagram with the dipole arrows). **p. 108–109** — the hydrogen-bond examples (F–H…, O–H…, N–H…). **Exercise 2.10, p. 110** — do Q2 and Q3.",
        },
      ],
      checks: [
        { q: "Is PCl₃ polar? BCl₃?", a: "PCl₃ yes — its lone pair makes it pyramidal. BCl₃ no — flat and symmetric." },
        { q: "Which forces in HBr?", a: "Dipole–dipole + London. No hydrogen bonding — Br is not N, O or F." },
        { q: "Higher boiling point: CH₃NH₂ or CH₃F?", a: "CH₃NH₂ — its N–H hydrogen-bonds; in CH₃F the H atoms are on carbon." },
      ],
      videos: [
        yt("PoQjsnQmxok", "The Chemical Bond: Covalent vs. Ionic and Polar vs. Nonpolar", "Professor Dave Explains", 4),
        yt("DK2JuW8F6O0", "How to Identify the Intermolecular Force a Compound Has", "Conquer Chemistry", 6),
      ],
    },
    {
      id: "tp-9-bonds-inside",
      title: "σ and π, hybridization, metals",
      book_ref: "p. 111–130",
      big_idea: "Bonds form where orbitals overlap; atoms mix their orbitals to point in the right directions; metals share a sea of electrons.",
      body: [
        { kind: "heading", text: "σ and π" },
        { kind: "diagram", name: "sigma-pi", caption: "Head-on overlap makes σ; side-by-side makes π" },
        {
          kind: "bullets",
          items: [
            "Single = **1σ** · double = **1σ + 1π** · triple = **1σ + 2π**. Count every C–H as σ.",
            "σ is stronger (more overlap). π blocks rotation — that’s why ethene stays flat.",
          ],
        },
        { kind: "heading", text: "Hybridization" },
        { kind: "diagram", name: "sp3-boxes", caption: "Draw these three rows on paper — exams love this diagram" },
        {
          kind: "bullets",
          items: [
            "Number of hybrids = number of electron groups: **2 → sp · 3 → sp² · 4 → sp³ · 5 → sp³d · 6 → sp³d²**.",
            "Leftover p orbitals make the π bonds: **sp³ → 0 π · sp² → 1 π · sp → 2 π**.",
            "Only period 3 and below can use d orbitals: PCl₅ exists, NCl₅ doesn’t.",
          ],
        },
        { kind: "heading", text: "Metals" },
        { kind: "diagram", name: "electron-sea" },
        {
          kind: "p",
          text: "Free electrons → conduct heat and electricity. Layers slide but the sea still holds them → bend instead of shatter. **More** delocalized electrons and **smaller** ions → stronger bond (Mg melts higher than Na).",
        },
        {
          kind: "callout",
          tone: "book",
          title: "Look in your book",
          text: "**p. 118, Figure 2.12** — the π bond. **p. 122–124, Figures 2.18–2.21** — the box diagrams and shapes for CH₄, NH₃, H₂O. **p. 129–130, Figures 2.25 and 2.27** — σ and π in ethene and ethyne. **p. 112, Figure 2.8** — the electron sea.",
        },
      ],
      checks: [
        { q: "How many σ and π in H–C≡C–H?", a: "3 σ (two C–H, one C–C) and 2 π." },
        { q: "Hybridization of C in ethene, and why is the molecule flat?", a: "sp². The leftover p orbitals overlap side by side to form the π bond, which only works if both carbons stay in the same plane." },
        { q: "Why does a metal conduct electricity even when solid?", a: "Its valence electrons are delocalized — free to move through the whole metal." },
      ],
      videos: [
        yt("pT8nrBrTOm4", "Sigma and Pi Bonds Explained", "The Organic Chemistry Tutor", 6),
        yt("_OZQbemzx_c", "EASY Method to Find the Hybridization of an Atom", "QuickSci", 4),
        yt("S08qdOTd0w0", "What Are Metallic Bonds?", "FuseSchool", 4),
      ],
    },
    {
      id: "tp-7-traps",
      title: "Eight traps that cost marks",
      book_ref: "p. 100–130",
      big_idea: "Most mistakes on this topic are the same eight.",
      body: [
        {
          kind: "table",
          head: ["Trap", "Fix"],
          rows: [
            ["Naming the arrangement instead of the shape", "NH₃ is trigonal **pyramidal**, not tetrahedral"],
            ["Counting a double bond as 2 groups", "Any multiple bond = **1** group"],
            ["“Polar bonds, so polar molecule”", "CO₂, BF₃, CCl₄ are **non-polar**"],
            ["Ideal angle when the real one is asked", "NH₃ **107°**, H₂O **104.5°**"],
            ["Hydrogen bonding wherever there is H", "Only H on **N, O or F**"],
            ["“Boiling breaks covalent bonds”", "Boiling separates **molecules**"],
            ["σ/π slips", "Double = 1σ + 1π; a π bond holds **one** pair"],
            ["Hybrid from the number of bonds", "Use **groups**: H₂O is sp³"],
          ],
        },
      ],
      checks: [],
      videos: [],
    },
    {
      id: "tp-8-practice-test",
      title: "Practice test — 20 questions, 35 minutes",
      book_ref: "p. 100–130",
      big_idea: "On paper, timed, no notes. Then mark it and fix only what you missed.",
      body: [
        {
          kind: "table",
          head: ["If you missed", "Open in Unit 2"],
          rows: [
            ["1–4 (shapes)", "Part B · Section 5"],
            ["5–7 (polarity)", "Part B · Section 6"],
            ["8–11 (forces)", "Part B · Section 7"],
            ["12–13 (metals)", "Part C · Section 1"],
            ["14–16 (σ/π)", "Part C · Sections 2 and 5"],
            ["17–20 (hybrids)", "Part C · Sections 3 and 4"],
          ],
        },
      ],
      checks: [
        { q: "1. Shape of SF₄? (a) tetrahedral (b) square planar (c) seesaw (d) trigonal bipyramidal", a: "(c) Seesaw — 4 bonds + 1 lone pair." },
        { q: "2. Smallest bond angle? (a) CH₄ (b) NH₃ (c) H₂O (d) BF₃", a: "(c) H₂O, 104.5° — two lone pairs." },
        { q: "3. Order by increasing F–A–F angle: BF₃, BeF₂, CF₄, NF₃, OF₂", a: "OF₂ < NF₃ < CF₄ < BF₃ < BeF₂." },
        { q: "4. What happens to the shape when PCl₅ becomes PCl₄⁺ and PCl₆⁻ in the solid?", a: "Trigonal bipyramidal → tetrahedral (109.5°) and octahedral (90°)." },
        { q: "5. Which is non-polar? (a) NH₃ (b) SO₂ (c) CHCl₃ (d) CS₂", a: "(d) CS₂ — linear, the pulls cancel." },
        { q: "6. BCl₃ and PCl₃ both have polar bonds. Which molecule is polar, and why?", a: "PCl₃ — its lone pair makes it pyramidal, so the pulls don’t cancel." },
        { q: "7. Which dichloroethene has μ = 0, and which boils higher?", a: "Trans has μ = 0. Cis boils higher — it is polar, so it adds dipole–dipole forces." },
        { q: "8. Forces between HBr molecules? (a) London only (b) London + dipole–dipole (c) hydrogen bonding (d) ionic", a: "(b)." },
        { q: "9. Which hydrogen-bonds with itself? (a) CH₃OCH₃ (b) CH₄ (c) CH₃CH₂OH (d) CHCl₃", a: "(c) Ethanol — the only one with H on O." },
        { q: "10. Higher boiling point: MgCl₂ or PCl₃?", a: "MgCl₂ — ionic attractions are far stronger than intermolecular forces." },
        { q: "11. Order by boiling point: n-pentane, 2-methylbutane, 2,2-dimethylpropane", a: "2,2-dimethylpropane < 2-methylbutane < n-pentane — same mass, more contact → stronger London forces." },
        { q: "12. Why does Mg melt far higher than Na?", a: "Mg gives 2 electrons to the sea and forms a smaller 2+ ion → stronger metallic bonding." },
        { q: "13. Why does a metal bend when hammered, while an ionic crystal shatters?", a: "Metal layers slide and the electron sea holds them; in an ionic crystal like charges meet and repel." },
        { q: "14. True or false: a double bond is two σ bonds.", a: "False — one σ and one π." },
        { q: "15. Which orbitals overlap in HCl? In Cl₂?", a: "HCl: H 1s with Cl 3p. Cl₂: 3p with 3p. Both head-on → σ." },
        { q: "16. Propene, CH₃–CH=CH₂: number of σ and π bonds?", a: "8 σ (6 C–H + 2 C–C) and 1 π." },
        { q: "17. Hybridization of S in SO₃?", a: "sp² — 3 groups, no lone pair." },
        { q: "18. Hybridization and shape of I₃⁻?", a: "sp³d, linear — 2 bonds + 3 lone pairs." },
        { q: "19. CO₂: hybridization of C, number of σ and π?", a: "sp; 2 σ and 2 π." },
        { q: "20. Why does PCl₅ exist but NCl₅ doesn’t?", a: "N (period 2) has no d orbitals, so it can’t make 5 hybrids; P uses 3d (sp³d)." },
      ],
      videos: [],
    },
  ],
};

export const CHAPTERS = [testprep];
