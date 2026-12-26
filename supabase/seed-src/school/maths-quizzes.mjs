// Grade 11 Mathematics (new curriculum) — final-exam diagnostic quizzes (Dec 2026).
//
// Units 2–5 of her textbook (her final covers 2–5): Rational expressions and
// functions, Matrices, Determinants, Vectors. Four unit quizzes (15 questions,
// 30 min) and one final (32 questions, 8 per unit, 64 min). Same quiz engine as the SAT tests, but a
// school subject: test_type "school", part section "smath" (NOT "math", so
// nothing here touches her SAT Math stats). No calculator: her exam is on paper.
//
// Notation follows the book: ⌊x⌋ greatest integer, sgn x signum, Dom/Ran,
// R⁻¹, g∘f = g(f(x)), Aᵗ transpose, Rⱼ → Rⱼ + kRᵢ row operations. Matrices are
// typed row by row: [1 2 ; 3 4] has first row 1 2 and second row 3 4.
//
// Question kinds: mc; spr word (fill in the blank); spr number (worked on
// paper, final number typed). Every number answer was recomputed with sympy
// before seeding. Explanations never cite choice letters: keys are shuffled.

export const MATH_DOMAINS = [
  { id: "smath_u2", section: "smath", name: "Unit 2 · Rational expressions and functions", weight: 25, order: 112 },
  { id: "smath_u3", section: "smath", name: "Unit 3 · Matrices", weight: 25, order: 113 },
  { id: "smath_u4", section: "smath", name: "Unit 4 · Determinants", weight: 25, order: 114 },
  { id: "smath_u5", section: "smath", name: "Unit 5 · Vectors", weight: 25, order: 115 },
];

const MC = "Choose the best answer.";
const BLANK = "Fill in the blank with one word.";
const NUM = "Work it out on paper, then type only the final number (fractions like 3/4 are fine).";

/* ============================================================= UNIT 2 */

const U2 = [
  { d: "smath_u2", diff: "easy", type: "mc", prompt: `${MC} Which of these is NOT a rational expression?`,
    choices: ["(2x² + x)/√(x² + 1)", "(x + 1)/(x − 3)", "x³ + 3x − 1", "5/(x² + 1)"], ans: "A",
    exp: "A rational expression is p(x)/q(x) with p and q both POLYNOMIALS. √(x² + 1) is not a polynomial. A polynomial such as x³ + 3x − 1 still counts, because it equals (x³ + 3x − 1)/1." },
  { d: "smath_u2", diff: "easy", type: "mc", prompt: `${MC} What is the domain of 3/(x² + 5x + 6)?`,
    choices: ["{x ∈ ℝ : x ≠ −2 and x ≠ −3}", "{x ∈ ℝ : x ≠ 2 and x ≠ 3}", "ℝ", "{x ∈ ℝ : x ≠ −6}"], ans: "A",
    exp: "Exclude the zeros of the denominator: x² + 5x + 6 = (x + 2)(x + 3) = 0 when x = −2 or x = −3. Everything else is allowed." },
  { d: "smath_u2", diff: "medium", type: "mc", prompt: `${MC} Simplify (x² − 5x + 6)/(x² − 4) to lowest terms.`,
    choices: ["(x − 3)/(x + 2), for x ≠ 2, −2", "(x − 3)/(x − 2), for x ≠ 2, −2", "(x + 3)/(x + 2), for x ≠ 2, −2", "(x − 2)/(x + 3), for x ≠ −3"], ans: "A",
    exp: "Factorise both: (x − 2)(x − 3) / ((x − 2)(x + 2)). Cancel the common factor (x − 2) to get (x − 3)/(x + 2). The restrictions come from the ORIGINAL denominator, so x ≠ 2 and x ≠ −2." },
  { d: "smath_u2", diff: "medium", type: "mc", prompt: `${MC} Solve (x + 1)/(x − 1) > 0.`,
    choices: ["(−∞, −1) ∪ (1, ∞)", "(−1, 1)", "(−∞, −1] ∪ [1, ∞)", "[−1, 1)"], ans: "A",
    exp: "Sign chart. The critical numbers are −1 (numerator zero) and 1 (denominator zero). Test each interval: x = −2 gives (−)/(−) = +; x = 0 gives (+)/(−) = −; x = 2 gives (+)/(+) = +. The inequality is strict (> 0), so −1 is not included, and 1 is never included." },
  { d: "smath_u2", diff: "medium", type: "mc", prompt: `${MC} What are the asymptotes of f(x) = (3x² + 1)/(x² + 4x + 4)?`,
    choices: ["VA x = −2, HA y = 3", "VA x = 2, HA y = 3", "VA x = −2, HA y = 0", "VA x = −2, no horizontal asymptote"], ans: "A",
    exp: "Denominator (x + 2)² = 0 at x = −2, and the numerator is not 0 there, so x = −2 is a vertical asymptote. The degrees are equal (2 and 2), so the HA is the ratio of the leading coefficients: y = 3/1 = 3." },
  { d: "smath_u2", diff: "medium", type: "mc", prompt: `${MC} What is the oblique asymptote of f(x) = (x³ + 3x + 1)/(x² + 1)?`,
    choices: ["y = x", "y = x + 3", "y = 0", "There is none"], ans: "A",
    exp: "The degree of the top (3) is exactly one more than the bottom (2), so there is an oblique asymptote. Long division: (x³ + 3x + 1)/(x² + 1) = x + (2x + 1)/(x² + 1). The remainder part → 0, so the graph approaches y = x." },
  { d: "smath_u2", diff: "hard", type: "mc", prompt: `${MC} Write (5x + 6)/(x² − 4) in partial fractions.`,
    choices: ["4/(x − 2) + 1/(x + 2)", "1/(x − 2) + 4/(x + 2)", "3/(x − 2) + 2/(x + 2)", "2/(x − 2) + 3/(x + 2)"], ans: "A",
    exp: "x² − 4 = (x − 2)(x + 2), so write A/(x − 2) + B/(x + 2). Then 5x + 6 = A(x + 2) + B(x − 2) = (A + B)x + 2A − 2B. Equate coefficients: A + B = 5 and 2A − 2B = 6, so A − B = 3. Adding gives A = 4, B = 1. Check: 4(x + 2) + (x − 2) = 5x + 6 ✓." },
  { d: "smath_u2", diff: "hard", type: "mc", prompt: `${MC} Where does f(x) = (x + 1)/(x² + 3x + 2) have a vertical asymptote?`,
    choices: ["Only at x = −2", "At x = −1 and x = −2", "Only at x = −1", "Nowhere"], ans: "A",
    exp: "Factorise: (x + 1)/((x + 1)(x + 2)) = 1/(x + 2) for x ≠ −1. At x = −1 both top and bottom are 0, so that is a hole, not an asymptote. Only x = −2 is a vertical asymptote." },
  { d: "smath_u2", diff: "hard", type: "mc", prompt: `${MC} Solve 2x/(x − 4) ≤ 1.`,
    choices: ["[−4, 4)", "[−4, 4]", "(−4, 4)", "(−∞, −4] ∪ (4, ∞)"], ans: "A",
    exp: "Do NOT multiply by (x − 4): its sign is unknown. Instead bring everything to one side: 2x/(x − 4) − 1 = (2x − (x − 4))/(x − 4) = (x + 4)/(x − 4) ≤ 0. Critical numbers −4 and 4. The quotient is negative between them, 0 at x = −4 (included, since ≤), and undefined at 4 (excluded). Answer [−4, 4)." },
  { d: "smath_u2", diff: "easy", type: "spr", prompt: `${BLANK} A rational expression p(x)/q(x) where the degree of p is LESS than the degree of q is called ______.`,
    ans: "proper", alt: [],
    exp: "Proper. If the degree of p is greater than or equal to the degree of q, it is improper, and you divide first (long division) before using partial fractions." },
  { d: "smath_u2", diff: "medium", type: "spr", prompt: `${BLANK} If the degree of the numerator is exactly one more than the degree of the denominator, the graph has an ______ asymptote.`,
    ans: "oblique", alt: ["slant", "inclined"],
    exp: "An oblique (slant) asymptote, y = ax + b, found by long division. If the top is two or more degrees higher, there is no horizontal or oblique asymptote." },
  { d: "smath_u2", diff: "medium", type: "spr", prompt: `${BLANK} If p(a) = 0 and q(a) = 0, the graph of p(x)/q(x) has a ______ at x = a (not an asymptote), once the common factor is cancelled.`,
    ans: "hole", alt: ["gap", "removable discontinuity"],
    exp: "A hole. The common factor (x − a) cancels, so the graph follows the simplified function but is missing the single point at x = a." },
  { d: "smath_u2", diff: "medium", type: "spr", prompt: `Solve 3/(x − 2) = 5/(x + 2).\n\n${NUM}`,
    ans: "8", alt: [],
    exp: "Cross-multiply: 3(x + 2) = 5(x − 2), so 3x + 6 = 5x − 10, so 16 = 2x and x = 8. Check that it is in the domain: 8 ≠ 2 and 8 ≠ −2 ✓." },
  { d: "smath_u2", diff: "medium", type: "spr", prompt: `Zeru can do a job in 5 days and Tulu can do it in 3 days. Working together, how many days do they need?\n\n${NUM}`,
    ans: "15/8", alt: ["1.875", "tol:0.01"],
    exp: "Add the RATES, not the times. Zeru does 1/5 of the job per day and Tulu 1/3. Together: 1/5 + 1/3 = 3/15 + 5/15 = 8/15 of the job per day. Time = 1 ÷ (8/15) = 15/8 = 1.875 days." },
  { d: "smath_u2", diff: "easy", type: "spr", prompt: `Find the y-intercept of f(x) = (x + 1)/(x² + 5x + 6). Type the y-value only.\n\n${NUM}`,
    ans: "1/6", alt: ["0.167", "tol:0.025"],
    exp: "The y-intercept is f(0) = (0 + 1)/(0 + 0 + 6) = 1/6 ≈ 0.167. So the graph crosses the y-axis at (0, 1/6)." },
];

/* ============================================================= UNIT 3 */

const MATRIX_NOTE = "Matrices are written row by row: [1 2 ; 3 4] means first row 1 2, second row 3 4.";

const U3 = [
  { d: "smath_u3", diff: "easy", type: "mc", prompt: `${MC} ${MATRIX_NOTE} What is the size of B = [−2 10 ; 3 −1 ; 0 5]?`,
    choices: ["3 × 2", "2 × 3", "3 × 3", "6 × 1"], ans: "A",
    exp: "Size = rows × columns. B has 3 rows ([−2 10], [3 −1], [0 5]) and 2 columns, so it is 3 × 2 (“3 by 2”)." },
  { d: "smath_u3", diff: "easy", type: "mc", prompt: `${MC} A is a 3 × 2 matrix and B is a 2 × 4 matrix. What is the size of AB?`,
    choices: ["3 × 4", "2 × 2", "4 × 3", "AB is not defined"], ans: "A",
    exp: "(m × p)(p × n) = m × n. The inside numbers (2 and 2) match, so AB is defined, and the outside numbers give its size: 3 × 4. Note BA is NOT defined: (2 × 4)(3 × 2), and 4 ≠ 3." },
  { d: "smath_u3", diff: "medium", type: "mc", prompt: `${MC} For square matrices A and B of the same size, which statement is true in general?`,
    choices: ["AB and BA can be different", "AB = BA always", "If AB = 0, then A = 0 or B = 0", "If AB = AC, then B = C"], ans: "A",
    exp: "Matrix multiplication is not commutative: e.g. A = [1 1 ; 1 1], B = [1 1 ; 2 2] gives AB = [3 3 ; 3 3] but BA = [2 2 ; 4 4]. The two ‘number rules’ also fail: [1 2 ; 1 2][2 −2 ; −1 1] = 0 though neither factor is 0, and you cannot cancel A from AB = AC." },
  { d: "smath_u3", diff: "medium", type: "mc", prompt: `${MC} Which is equal to (AB)ᵗ?`,
    choices: ["BᵗAᵗ", "AᵗBᵗ", "AB", "BA"], ans: "A",
    exp: "The transpose of a product reverses the order: (AB)ᵗ = BᵗAᵗ. The same ‘reverse the order’ rule holds for inverses: (AB)⁻¹ = B⁻¹A⁻¹." },
  { d: "smath_u3", diff: "medium", type: "mc", prompt: `${MC} ${MATRIX_NOTE} What type is A = [0 2 −1 ; −2 0 3 ; 1 −3 0]?`,
    choices: ["Skew-symmetric", "Symmetric", "Upper triangular", "Diagonal"], ans: "A",
    exp: "Compare aᵢⱼ with aⱼᵢ: a₁₂ = 2 and a₂₁ = −2, a₁₃ = −1 and a₃₁ = 1, a₂₃ = 3 and a₃₂ = −3. Every pair is opposite and the diagonal is all 0, so Aᵗ = −A: skew-symmetric." },
  { d: "smath_u3", diff: "medium", type: "mc", prompt: `${MC} How many solutions does the system x − y = 0, −2x + 2y = 3 have?`,
    choices: ["No solution (inconsistent)", "Exactly one", "Infinitely many", "Only x = 0, y = 0"], ans: "A",
    exp: "Multiply the first equation by 2 and add it to the second: 0 = 3, which is false. The lines are parallel (same slope, different intercepts), so there is no solution and the system is inconsistent." },
  { d: "smath_u3", diff: "hard", type: "mc", prompt: `${MC} ${MATRIX_NOTE} What is the inverse of A = [1 1 ; 1 2]?`,
    choices: ["[2 −1 ; −1 1]", "[−2 1 ; 1 −1]", "[1 −1 ; −1 2]", "[2 1 ; 1 1]"], ans: "A",
    exp: "Reduce (A | I): [1 1 | 1 0 ; 1 2 | 0 1]. R₂ → R₂ − R₁ gives [1 1 | 1 0 ; 0 1 | −1 1]. R₁ → R₁ − R₂ gives [1 0 | 2 −1 ; 0 1 | −1 1]. The left is I, so A⁻¹ = [2 −1 ; −1 1]. Check: A·A⁻¹ = [2−1  −1+1 ; 2−2  −1+2] = I ✓." },
  { d: "smath_u3", diff: "medium", type: "mc", prompt: `${MC} ${MATRIX_NOTE} Which matrix is in reduced row echelon form (RREF)?`,
    choices: ["[1 0 2 ; 0 1 3]", "[1 2 3 ; 0 2 1]", "[0 1 2 ; 1 0 3]", "[1 3 0 ; 0 1 2]"], ans: "A",
    exp: "RREF needs: each leading entry is 1, and it is the only non-zero number in its column. [1 0 2 ; 0 1 3] passes. [1 2 3 ; 0 2 1] is REF but its second leading entry is 2. [0 1 2 ; 1 0 3] has its leading 1s in the wrong order. [1 3 0 ; 0 1 2] has a 3 above the second leading 1." },
  { d: "smath_u3", diff: "easy", type: "mc", prompt: `${MC} Which row operation undoes R₂ → R₂ + 3R₁?`,
    choices: ["R₂ → R₂ − 3R₁", "R₂ → R₂ + 3R₁", "R₂ → (1/3)R₂", "R₁ ↔ R₂"], ans: "A",
    exp: "Adding 3 times row 1 to row 2 is undone by subtracting it again: R₂ → R₂ − 3R₁. Row 1 itself was not changed, so the same 3R₁ can be taken away." },
  { d: "smath_u3", diff: "easy", type: "spr", prompt: `${BLANK} A square matrix that has NO inverse is called ______.`,
    ans: "singular", alt: ["non-invertible", "noninvertible"],
    exp: "Singular. An invertible matrix is called nonsingular. You find out by reducing (A | I): if the left side cannot become I (a row of zeros appears), A is singular." },
  { d: "smath_u3", diff: "easy", type: "spr", prompt: `${BLANK} A system of linear equations with at least one solution is called ______.`,
    ans: "consistent", alt: [],
    exp: "Consistent. A system with no solution is inconsistent. A consistent system has exactly one solution or infinitely many." },
  { d: "smath_u3", diff: "easy", type: "spr", prompt: `${BLANK} A square matrix with A = Aᵗ (so aᵢⱼ = aⱼᵢ) is called ______.`,
    ans: "symmetric", alt: [],
    exp: "Symmetric: it is a mirror image across the main diagonal. If instead Aᵗ = −A, it is skew-symmetric, and its diagonal must be all zeros." },
  { d: "smath_u3", diff: "medium", type: "spr", prompt: `${MATRIX_NOTE} A = [1 3 ; 2 7] and B = [0 1 −2 ; 4 9 3]. Find the entry in row 2, column 3 of AB.\n\n${NUM}`,
    ans: "17", alt: [],
    exp: "Entry (2, 3) = row 2 of A · column 3 of B = (2)(−2) + (7)(3) = −4 + 21 = 17. (The full product is AB = [12 28 7 ; 28 65 17].)" },
  { d: "smath_u3", diff: "easy", type: "spr", prompt: `${MATRIX_NOTE} Find the trace of A = [1 2 3 ; −4 3 8 ; 6 −10 5].\n\n${NUM}`,
    ans: "9", alt: [],
    exp: "The trace is the sum of the main-diagonal entries: tr(A) = a₁₁ + a₂₂ + a₃₃ = 1 + 3 + 5 = 9." },
  { d: "smath_u3", diff: "hard", type: "spr", prompt: `Solve by Gaussian elimination: x + y + z = 1, y + z = 3, x − 2y + z = −5. What is the value of y?\n\n${NUM}`,
    ans: "2", alt: [],
    exp: "Augmented matrix [1 1 1 | 1 ; 0 1 1 | 3 ; 1 −2 1 | −5]. R₃ → R₃ − R₁: [0 −3 0 | −6]. So −3y = −6 and y = 2. Then from row 2, z = 3 − 2 = 1, and from row 1, x = 1 − 2 − 1 = −2. Solution (−2, 2, 1)." },
];

/* ============================================================= UNIT 4 */

const U4 = [
  { d: "smath_u4", diff: "easy", type: "mc", prompt: `${MC} In the book’s notation, Mᵢⱼ is the minor of aᵢⱼ. What is the cofactor Cᵢⱼ?`,
    choices: ["(−1)^(i+j) Mᵢⱼ", "Mᵢⱼ", "−Mᵢⱼ", "(−1)^(i·j) Mᵢⱼ"], ans: "A",
    exp: "Cᵢⱼ = (−1)^(i+j) Mᵢⱼ. The sign follows the checkerboard + − + / − + − / + − +: when i + j is even the cofactor equals the minor, and when it is odd you change the sign." },
  { d: "smath_u4", diff: "easy", type: "mc", prompt: `${MC} B is made from A by swapping two rows. How is det B related to det A?`,
    choices: ["det B = −det A", "det B = det A", "det B = 0", "det B = 2 det A"], ans: "A",
    exp: "Theorem 4.3: swapping two rows changes the sign of the determinant. Multiplying a row by k multiplies the determinant by k. Adding a multiple of one row to another does not change it." },
  { d: "smath_u4", diff: "medium", type: "mc", prompt: `${MC} A is a 3 × 3 matrix with det A = 2. What is det(4A)?`,
    choices: ["128", "8", "32", "24"], ans: "A",
    exp: "|kA| = kⁿ|A|, where n is the order. 4A multiplies EACH of the 3 rows by 4, so det(4A) = 4³ × 2 = 64 × 2 = 128. The common mistake is 4 × 2 = 8." },
  { d: "smath_u4", diff: "medium", type: "mc", prompt: `${MC} A is invertible and det A = 4. What is det(A⁻¹)?`,
    choices: ["1/4", "−4", "4", "1/16"], ans: "A",
    exp: "Theorem 4.5: det(A⁻¹) = 1/det A = 1/4. Reason: A·A⁻¹ = I, so det A × det A⁻¹ = det I = 1." },
  { d: "smath_u4", diff: "medium", type: "mc", prompt: `${MC} ${MATRIX_NOTE} Which matrix is NOT invertible?`,
    choices: ["[1 2 3 ; 4 5 6 ; 7 8 9]", "[1 2 ; 3 4]", "[2 0 0 ; 0 1 0 ; 0 0 3]", "[1 1 ; 0 2]"], ans: "A",
    exp: "A matrix is invertible exactly when its determinant is not 0. |1 2 3 ; 4 5 6 ; 7 8 9| = 1(45 − 48) − 2(36 − 42) + 3(32 − 35) = −3 + 12 − 9 = 0, so it is singular. The others have determinants −2, 6 and 2." },
  { d: "smath_u4", diff: "medium", type: "mc", prompt: `${MC} ${MATRIX_NOTE} What is Adj(A) for A = [1 2 ; 3 4]?`,
    choices: ["[4 −2 ; −3 1]", "[4 −3 ; −2 1]", "[−4 2 ; 3 −1]", "[1 −2 ; −3 4]"], ans: "A",
    exp: "Cofactors: C₁₁ = 4, C₁₂ = −3, C₂₁ = −2, C₂₂ = 1. Adj(A) is the TRANSPOSE of the cofactor matrix: [4 −2 ; −3 1]. For any 2 × 2: swap the diagonal, change the sign of the other two. Then A⁻¹ = (1/|A|) Adj(A) = (1/−2)[4 −2 ; −3 1]." },
  { d: "smath_u4", diff: "medium", type: "mc", prompt: `${MC} Use Cramer’s rule to solve x + y = 1, 2x + y = 5.`,
    choices: ["x = 4, y = −3", "x = −4, y = 5", "x = 3, y = −2", "x = 2, y = −1"], ans: "A",
    exp: "D = |1 1 ; 2 1| = 1 − 2 = −1. Dₓ = |1 1 ; 5 1| = 1 − 5 = −4, so x = −4/−1 = 4. D_y = |1 1 ; 2 5| = 5 − 2 = 3, so y = 3/−1 = −3. Check: 4 − 3 = 1 ✓, 8 − 3 = 5 ✓." },
  { d: "smath_u4", diff: "medium", type: "mc", prompt: `${MC} You try Cramer’s rule and find D = 0. What does that tell you?`,
    choices: ["There is no unique solution: either none or infinitely many", "The solution is x = y = z = 0", "There is exactly one solution", "You made an arithmetic mistake"], ans: "A",
    exp: "Cramer’s rule divides by D, so it only works when D ≠ 0. When D = 0 the system has no solution or infinitely many. The book then uses elimination on the augmented matrix to find out which." },
  { d: "smath_u4", diff: "medium", type: "mc", prompt: `${MC} When are the points (x₁, y₁), (x₂, y₂), (x₃, y₃) collinear (on one line)?`,
    choices: ["When |x₁ y₁ 1 ; x₂ y₂ 1 ; x₃ y₃ 1| = 0", "When that determinant equals 1", "When that determinant is positive", "When x₁ + x₂ + x₃ = 0"], ans: "A",
    exp: "½|det| is the area of the triangle the three points make. If they are on one line, that ‘triangle’ is flat and has area 0, so the determinant is 0." },
  { d: "smath_u4", diff: "easy", type: "spr", prompt: `${BLANK} Adj(A) is the transpose of the ______ matrix.`,
    ans: "cofactor", alt: ["cofactors"],
    exp: "The cofactor matrix: replace every entry by its cofactor Cᵢⱼ, then transpose. Then A⁻¹ = (1/|A|) Adj(A)." },
  { d: "smath_u4", diff: "easy", type: "spr", prompt: `${BLANK} The determinant of a triangular matrix is the ______ of its diagonal entries.`,
    ans: "product", alt: [],
    exp: "Theorem 4.2: for an upper or lower triangular matrix, |A| = a₁₁a₂₂…aₙₙ. Example: |2 1 3 ; 0 −1 4 ; 0 0 1| = 2 × (−1) × 1 = −2." },
  { d: "smath_u4", diff: "easy", type: "spr", prompt: `${BLANK} The method x = Dₓ/D, y = D_y/D, z = D_z/D is called ______’s rule.`,
    ans: "Cramer", alt: ["Cramers", "Cramer's"],
    exp: "Cramer’s rule. Dₓ is D with its first column (the x-coefficients) replaced by the constants on the right-hand side; D_y and D_z replace the 2nd and 3rd columns." },
  { d: "smath_u4", diff: "easy", type: "spr", prompt: `${MATRIX_NOTE} Find det [3 −2 ; 4 1].\n\n${NUM}`,
    ans: "11", alt: [],
    exp: "For a 2 × 2: ad − bc = (3)(1) − (−2)(4) = 3 + 8 = 11. Watch the double negative." },
  { d: "smath_u4", diff: "hard", type: "spr", prompt: `${MATRIX_NOTE} Find det [2 1 3 ; 1 −2 0 ; −1 2 4].\n\n${NUM}`,
    ans: "-20", alt: [],
    exp: "Expand along row 2 (it has a 0): signs − + −. = −1·|1 3 ; 2 4| + (−2)·|2 3 ; −1 4| − 0 = −1(4 − 6) − 2(8 + 3) = 2 − 22 = −20." },
  { d: "smath_u4", diff: "medium", type: "spr", prompt: `Find the area of the triangle with vertices P(1, 1), Q(1, 3) and R(4, 5).\n\n${NUM}`,
    ans: "3", alt: [],
    exp: "Area = ½ |det| of [1 1 1 ; 1 3 1 ; 4 5 1]. det = 1(3 − 5) − 1(1 − 4) + 1(5 − 12) = −2 + 3 − 7 = −6. Area = ½ × |−6| = 3 square units (an area is never negative)." },
];

/* ============================================================= UNIT 5 */

const U5 = [
  { d: "smath_u5", diff: "easy", type: "mc", prompt: `${MC} Which of these is a vector quantity?`,
    choices: ["Velocity", "Mass", "Time", "Temperature"], ans: "A",
    exp: "A vector has magnitude AND direction. Velocity (e.g. 60 km/h north-east) has both. Mass, time and temperature only have a size, so they are scalars." },
  { d: "smath_u5", diff: "easy", type: "mc", prompt: `${MC} What is the vector PQ→ from P(1, 2) to Q(6, 7)?`,
    choices: ["(5, 5)", "(7, 9)", "(−5, −5)", "(6, 7)"], ans: "A",
    exp: "PQ→ = end − start = (6 − 1, 7 − 2) = (5, 5). Start minus end, (−5, −5), is QP→, which points the other way." },
  { d: "smath_u5", diff: "medium", type: "mc", prompt: `${MC} What is the unit vector in the direction of v = (3, 4)?`,
    choices: ["(3/5, 4/5)", "(3, 4)", "(1/3, 1/4)", "(4/5, 3/5)"], ans: "A",
    exp: "|v| = √(3² + 4²) = √25 = 5. The unit vector is v̂ = v/|v| = (3/5, 4/5). It has length 1 and the same direction as v." },
  { d: "smath_u5", diff: "medium", type: "mc", prompt: `${MC} If u · v = 0 for two non-zero vectors, what is the angle between them?`,
    choices: ["90° (they are perpendicular)", "0° (same direction)", "180° (opposite directions)", "45°"], ans: "A",
    exp: "u · v = |u||v| cos θ. The lengths are not 0, so cos θ = 0, which means θ = 90°. A zero dot product is the test for perpendicular (orthogonal) vectors." },
  { d: "smath_u5", diff: "medium", type: "mc", prompt: `${MC} Which vector is parallel to u = 2i + j?`,
    choices: ["−4i − 2j", "i − 2j", "2i − j", "i + 2j"], ans: "A",
    exp: "Parallel means v = k u for some number k. −4i − 2j = −2(2i + j), so k = −2: parallel, pointing the opposite way. i − 2j is perpendicular to u (dot product 2 − 2 = 0)." },
  { d: "smath_u5", diff: "easy", type: "mc", prompt: `${MC} What is i × j?`,
    choices: ["k", "−k", "0", "1"], ans: "A",
    exp: "i × j = k, j × k = i, k × i = j (going round the cycle i → j → k). Reversing the order gives the negative: j × i = −k. A cross product is a VECTOR, so it can’t be the number 1." },
  { d: "smath_u5", diff: "medium", type: "mc", prompt: `${MC} How is u × v related to v × u?`,
    choices: ["u × v = −(v × u)", "u × v = v × u", "u × v = 0 always", "u × v = (v × u)²"], ans: "A",
    exp: "Theorem 5.6: the cross product is anti-commutative. Swapping the order flips the direction (right-hand rule), so u × v = −(v × u). The dot product, by contrast, is commutative." },
  { d: "smath_u5", diff: "medium", type: "mc", prompt: `${MC} Are u = i + 5k and v = 10i + 3j − 2k orthogonal, parallel or neither?`,
    choices: ["Orthogonal", "Parallel", "Neither", "They point in the same direction"], ans: "A",
    exp: "u · v = (1)(10) + (0)(3) + (5)(−2) = 10 + 0 − 10 = 0, so they are orthogonal (perpendicular). Note u has no j part, so its j-component is 0." },
  { d: "smath_u5", diff: "medium", type: "mc", prompt: `${MC} Which are parametric equations of the line through (1, 4) with direction vector (1, −2)?`,
    choices: ["x = 1 + t, y = 4 − 2t", "x = 1 − 2t, y = 4 + t", "x = t, y = −2t", "x = 1 + 4t, y = 1 − 2t"], ans: "A",
    exp: "r→ = r₀→ + t v gives (x, y) = (1, 4) + t(1, −2), so x = 1 + t and y = 4 − 2t. The point goes in the constant part; the direction is multiplied by t." },
  { d: "smath_u5", diff: "easy", type: "spr", prompt: `${BLANK} A quantity that has only magnitude and no direction, such as mass or time, is called a ______.`,
    ans: "scalar", alt: [],
    exp: "A scalar. A vector has both magnitude and direction." },
  { d: "smath_u5", diff: "easy", type: "spr", prompt: `${BLANK} u · v is called the dot product, and u × v is called the cross product or the ______ product.`,
    ans: "vector", alt: [],
    exp: "The vector product: u × v is a vector, perpendicular to both u and v. The dot product is the scalar product, because u · v is a number." },
  { d: "smath_u5", diff: "medium", type: "spr", prompt: `${BLANK} |u × v| is the area of the ______ that has u and v as adjacent sides.`,
    ans: "parallelogram", alt: [],
    exp: "The parallelogram (Theorem 5.7). Half of it, ½|u × v|, is the area of the triangle with sides u and v." },
  { d: "smath_u5", diff: "easy", type: "spr", prompt: `Find (5i + 3j) · (7i − 2j).\n\n${NUM}`,
    ans: "29", alt: [],
    exp: "Multiply matching components and add: (5)(7) + (3)(−2) = 35 − 6 = 29. The dot product is a number, not a vector." },
  { d: "smath_u5", diff: "easy", type: "spr", prompt: `Find |2i − 3j + 6k|.\n\n${NUM}`,
    ans: "7", alt: [],
    exp: "|v| = √(x² + y² + z²) = √(4 + 9 + 36) = √49 = 7." },
  { d: "smath_u5", diff: "medium", type: "spr", prompt: `A force of 8 N pulls an object 50 m. The angle between the force and the motion is 60°. How much work is done, in joules?\n\n${NUM}`,
    ans: "200", alt: [],
    exp: "W = F · d = |F||d| cos θ = 8 × 50 × cos 60° = 400 × ½ = 200 J. Only the part of the force along the motion does work." },
];

/* ============================================================= FINAL */

const FINAL = [
  // ---- Unit 2
  { d: "smath_u2", diff: "medium", type: "mc", prompt: `${MC} What is the horizontal asymptote of f(x) = (4x² − 1)/(2x² + 3)?`,
    choices: ["y = 2", "y = 4", "y = 0", "y = −1/3"], ans: "A",
    exp: "Top and bottom both have degree 2, so the HA is the ratio of the leading coefficients: y = 4/2 = 2. (y = −1/3 is f(0), the y-intercept, not an asymptote.)" },
  { d: "smath_u2", diff: "medium", type: "mc", prompt: `${MC} Solve (x + 3)/(x − 1) > 0.`,
    choices: ["(−∞, −3) ∪ (1, ∞)", "(−3, 1)", "(−∞, −3] ∪ (1, ∞)", "(1, ∞)"], ans: "A",
    exp: "Critical numbers −3 and 1. Test: x = −4 gives (−)/(−) = +; x = 0 gives (+)/(−) = −; x = 2 gives (+)/(+) = +. Strict >, so −3 is excluded, and 1 is never allowed." },
  { d: "smath_u2", diff: "medium", type: "mc", prompt: `${MC} What is the correct form of the partial fractions for (x + 5)/(x² + 4x + 4)?`,
    choices: ["A/(x + 2) + B/(x + 2)²", "A/(x + 2) + B/(x − 2)", "(Ax + B)/(x² + 4x + 4)", "A/(x + 2)"], ans: "A",
    exp: "x² + 4x + 4 = (x + 2)², a REPEATED linear factor (Case II), so you need one fraction for each power: A/(x + 2) + B/(x + 2)². Here A = 1 and B = 3." },
  { d: "smath_u2", diff: "hard", type: "mc", prompt: `${MC} Which is true about f(x) = (x³ + x² + x + 1)/(x + 2)?`,
    choices: ["It has the vertical asymptote x = −2 and no horizontal or oblique asymptote", "It has the horizontal asymptote y = 1", "It has an oblique asymptote", "It has no asymptotes at all"], ans: "A",
    exp: "x = −2 makes the bottom 0 but not the top (−8 + 4 − 2 + 1 = −5), so x = −2 is a VA. The top’s degree (3) is two more than the bottom’s (1), so there is no horizontal or oblique asymptote." },
  { d: "smath_u2", diff: "medium", type: "mc", prompt: `${MC} What is the solution set of x + 4/(x + 3) = 2?`,
    choices: ["{1, −2}", "{−1, 2}", "{1}", "{−2}"], ans: "A",
    exp: "Multiply by (x + 3), with x ≠ −3: x(x + 3) + 4 = 2(x + 3), so x² + 3x + 4 = 2x + 6 and x² + x − 2 = 0. This factors as (x + 2)(x − 1) = 0, so x = −2 or x = 1. Neither is −3, so both are kept." },
  { d: "smath_u2", diff: "easy", type: "spr", prompt: `${BLANK} A rational expression where the degree of the numerator is greater than or equal to the degree of the denominator is called ______.`,
    ans: "improper", alt: [],
    exp: "Improper. You divide first (long division): p/q = f(x) + r(x)/q(x), and then write the proper part r/q in partial fractions." },
  { d: "smath_u2", diff: "easy", type: "spr", prompt: `The ratio of boys to girls in a school is 4 : 5, and there are 1260 students. How many boys are there?\n\n${NUM}`,
    ans: "560", alt: [],
    exp: "4 + 5 = 9 parts, so one part = 1260 ÷ 9 = 140 students. Boys = 4 × 140 = 560 (and girls = 5 × 140 = 700)." },
  { d: "smath_u2", diff: "medium", type: "spr", prompt: `The concentration of a tank is C(t) = (5 + t)/(100 + 10t). Find C(10).\n\n${NUM}`,
    ans: "0.075", alt: ["3/40", "tol:0.01"],
    exp: "C(10) = (5 + 10)/(100 + 100) = 15/200 = 0.075." },
  // ---- Unit 3
  { d: "smath_u3", diff: "medium", type: "mc", prompt: `${MC} ${MATRIX_NOTE} What is [1 2 ; 1 2] × [2 −2 ; −1 1]?`,
    choices: ["[0 0 ; 0 0]", "[2 −4 ; −1 2]", "[1 0 ; 0 1]", "[4 −4 ; 4 −4]"], ans: "A",
    exp: "Row times column: (1)(2) + (2)(−1) = 0 and (1)(−2) + (2)(1) = 0, the same for row 2. The product is the zero matrix even though neither factor is zero. Matrices can do this; numbers can’t." },
  { d: "smath_u3", diff: "medium", type: "mc", prompt: `${MC} ${MATRIX_NOTE} Which matrix is singular (has no inverse)?`,
    choices: ["[2 −1 ; −4 2]", "[1 3 ; 1 4]", "[1 1 ; 1 2]", "[2 0 ; 0 1]"], ans: "A",
    exp: "Row 2 of [2 −1 ; −4 2] is −2 times row 1. R₂ → R₂ + 2R₁ turns it into a row of zeros, so (A | I) can never reduce to (I | …). The other three reduce to I." },
  { d: "smath_u3", diff: "medium", type: "mc", prompt: `${MC} How many solutions does the system x + 2y = 3, 3x + 6y = 9 have?`,
    choices: ["Infinitely many", "Exactly one", "None", "Exactly two"], ans: "A",
    exp: "The second equation is exactly 3 times the first, so they are the same line. R₂ → R₂ − 3R₁ gives 0 = 0, and every point on x + 2y = 3 is a solution." },
  { d: "smath_u3", diff: "hard", type: "mc", prompt: `${MC} A is a 3 × 2 matrix and B is an m × n matrix. For which m and n are BOTH AB and BA defined?`,
    choices: ["m = 2 and n = 3", "m = 3 and n = 2", "m = 2 and n = 2", "m = 3 and n = 3"], ans: "A",
    exp: "AB = (3 × 2)(m × n) needs m = 2. BA = (m × n)(3 × 2) needs n = 3. So B must be 2 × 3." },
  { d: "smath_u3", diff: "medium", type: "spr", prompt: `${BLANK} A homogeneous system AX = 0 always has at least the ______ solution (all variables equal to 0).`,
    ans: "trivial", alt: [],
    exp: "The trivial solution, x = y = z = … = 0, works for every homogeneous system. Any other solution is called non-trivial." },
  { d: "smath_u3", diff: "medium", type: "spr", prompt: `${MATRIX_NOTE} Find a so that A = [2 a+1 ; 5 3] is symmetric.\n\n${NUM}`,
    ans: "4", alt: [],
    exp: "Symmetric means a₁₂ = a₂₁. So a + 1 = 5, which gives a = 4." },
  { d: "smath_u3", diff: "medium", type: "spr", prompt: `Solve x + y + z = 1, x − y − z = 5, x + y − z = 3. What is the value of x?\n\n${NUM}`,
    ans: "3", alt: [],
    exp: "R₂ → R₂ − R₁: −2y − 2z = 4. R₃ → R₃ − R₁: −2z = 2, so z = −1. Then −2y + 2 = 4 gives y = −1. Then x − 1 − 1 = 1 gives x = 3. Solution (3, −1, −1). (Fast check: adding the first two equations gives 2x = 6.)" },
  { d: "smath_u3", diff: "hard", type: "spr", prompt: `In a triangle, the smallest angle is 10° more than half the largest, and the middle angle is 12° more than the smallest. Find the LARGEST angle in degrees.\n\n${NUM}`,
    ans: "74", alt: [],
    exp: "Let the angles be x (smallest), y (middle), z (largest). x = 10 + z/2, y = x + 12, and x + y + z = 180. Substitute: (10 + z/2) + (22 + z/2) + z = 180, so 2z + 32 = 180 and z = 74°. Then x = 47° and y = 59°." },
  // ---- Unit 4
  { d: "smath_u4", diff: "medium", type: "mc", prompt: `${MC} A is a 2 × 2 matrix with det A = −2. What is det(3A)?`,
    choices: ["−18", "−6", "18", "−9"], ans: "A",
    exp: "|kA| = kⁿ|A| with n = 2: det(3A) = 3² × (−2) = 9 × (−2) = −18. Multiplying the matrix by 3 multiplies EACH of its 2 rows by 3." },
  { d: "smath_u4", diff: "easy", type: "mc", prompt: `${MC} ${MATRIX_NOTE} What is det [2 1 3 ; 0 −1 4 ; 0 0 1]?`,
    choices: ["−2", "2", "0", "8"], ans: "A",
    exp: "It is upper triangular (zeros below the diagonal), so the determinant is the product of the diagonal: 2 × (−1) × 1 = −2. No expansion needed." },
  { d: "smath_u4", diff: "medium", type: "mc", prompt: `${MC} In Cramer’s rule for a 3 × 3 system, how is Dₓ formed?`,
    choices: ["Replace the first column of D by the constants", "Replace the first row of D by the constants", "Delete the first row and column of D", "Multiply D by x"], ans: "A",
    exp: "Column 1 of D holds the x-coefficients. Replace that COLUMN with the right-hand-side constants to get Dₓ; then x = Dₓ/D. D_y replaces column 2, D_z column 3." },
  { d: "smath_u4", diff: "easy", type: "spr", prompt: `${BLANK} Mᵢⱼ, the determinant left after crossing out row i and column j, is called the ______ of aᵢⱼ.`,
    ans: "minor", alt: [],
    exp: "The minor. Attach the checkerboard sign and you get the cofactor: Cᵢⱼ = (−1)^(i+j) Mᵢⱼ." },
  { d: "smath_u4", diff: "hard", type: "spr", prompt: `A and B are 3 × 3 matrices with det A = 4 and det B = 5. Find det(2ABᵗ).

${NUM}`,
    ans: "160", alt: [],
    exp: "det(2ABᵗ) = 2³ × det A × det Bᵗ = 8 × 4 × 5 = 160. Use |kA| = kⁿ|A| (n = 3), det(AB) = det A·det B, and det Bᵗ = det B." },
  { d: "smath_u4", diff: "medium", type: "spr", prompt: `${MATRIX_NOTE} Find x if det [1 x ; 2 x+1] = 0.

${NUM}`,
    ans: "1", alt: [],
    exp: "det = (1)(x + 1) − (x)(2) = x + 1 − 2x = 1 − x. Setting 1 − x = 0 gives x = 1. (Check: [1 1 ; 2 2] has det 2 − 2 = 0 ✓.)" },
  { d: "smath_u4", diff: "hard", type: "spr", prompt: `Use Cramer’s rule: 2x + 3y − 5z = 1, x + y − z = 2, 2y + z = 8. What is y?

${NUM}`,
    ans: "3", alt: [],
    exp: "D = |2 3 −5 ; 1 1 −1 ; 0 2 1| = −7 and D_y = |2 1 −5 ; 1 2 −1 ; 0 8 1| = −21, so y = −21/−7 = 3. (Full solution x = 1, y = 3, z = 2. Check in the 3rd equation: 2(3) + 2 = 8 ✓.)" },
  { d: "smath_u4", diff: "medium", type: "spr", prompt: `Find the area of the triangle with vertices (−3, 0), (0, 3) and (1, 1).

${NUM}`,
    ans: "9/2", alt: ["4.5", "tol:0.01"],
    exp: "det [−3 0 1 ; 0 3 1 ; 1 1 1] = −3(3 − 1) − 0 + 1(0 − 3) = −6 − 3 = −9. Area = ½ × |−9| = 4.5 square units." },
  // ---- Unit 5
  { d: "smath_u5", diff: "medium", type: "mc", prompt: `${MC} What is cos θ for the angle between u = 2i + 3j and v = −2i + 3j?`,
    choices: ["5/13", "−5/13", "13/5", "0"], ans: "A",
    exp: "cos θ = u · v / (|u||v|). u · v = −4 + 9 = 5. |u| = |v| = √13. So cos θ = 5/(√13 × √13) = 5/13." },
  { d: "smath_u5", diff: "easy", type: "mc", prompt: `${MC} For any vector u, what is u × u?`,
    choices: ["The zero vector 0", "|u|²", "u", "1"], ans: "A",
    exp: "u × u = 0: the angle between u and itself is 0, and |u × v| = |u||v| sin θ with sin 0 = 0. (Do not mix it up with u · u = |u|², which is a number.)" },
  { d: "smath_u5", diff: "medium", type: "mc", prompt: `${MC} What is the equation of the circle with centre (2, 3) and radius 4?`,
    choices: ["x² + y² − 4x − 6y − 3 = 0", "x² + y² + 4x + 6y − 3 = 0", "x² + y² − 4x − 6y − 16 = 0", "x² + y² − 2x − 3y − 4 = 0"], ans: "A",
    exp: "(x − 2)² + (y − 3)² = 16 expands to x² − 4x + 4 + y² − 6y + 9 = 16, so x² + y² − 4x − 6y − 3 = 0. Using the book’s form: A = −2x₀ = −4, B = −2y₀ = −6, C = x₀² + y₀² − r² = 4 + 9 − 16 = −3." },
  { d: "smath_u5", diff: "easy", type: "spr", prompt: `${BLANK} Two vectors whose dot product is 0 are called ______ (perpendicular).`,
    ans: "orthogonal", alt: ["perpendicular"],
    exp: "Orthogonal (perpendicular). The angle between them is 90°, and u · v = |u||v| cos 90° = 0." },
  { d: "smath_u5", diff: "medium", type: "spr", prompt: `Find the area of the parallelogram with adjacent sides 3i + j and 2i + 3j.

${NUM}`,
    ans: "7", alt: [],
    exp: "Area = |u × v|. With z = 0: u × v = (3·3 − 1·2)k = 7k, so the area is 7 square units." },
  { d: "smath_u5", diff: "medium", type: "spr", prompt: `A force F = 5i − 3j + 3k moves an object from P(1, 1, 1) to Q(9, 4, 7). Find the work done, W = F · PQ→.

${NUM}`,
    ans: "49", alt: [],
    exp: "PQ→ = (9 − 1, 4 − 1, 7 − 1) = (8, 3, 6). W = F · PQ→ = 5(8) + (−3)(3) + 3(6) = 40 − 9 + 18 = 49." },
  { d: "smath_u5", diff: "medium", type: "spr", prompt: `Find k so that (k, 2) and (3, −6) are perpendicular.

${NUM}`,
    ans: "4", alt: [],
    exp: "Perpendicular means the dot product is 0: 3k + (2)(−6) = 0, so 3k = 12 and k = 4." },
  { d: "smath_u5", diff: "hard", type: "spr", prompt: `Find the area of the triangle with vertices A(−1, 2), B(4, −1) and C(8, 7).

${NUM}`,
    ans: "26", alt: [],
    exp: "AB→ = (5, −3) and AC→ = (9, 5). AB→ × AC→ = (5·5 − (−3)·9)k = (25 + 27)k = 52k. Area = ½ × 52 = 26 square units." },
];

export const MATH_QUIZZES = [
  { slug: "math-g11-quiz-u2", title: "Unit 2 quiz · Rational expressions and functions", subtitle: "15 questions · choice, fill-in, calculation", sort: 212, minutes: 30, questions: U2 },
  { slug: "math-g11-quiz-u3", title: "Unit 3 quiz · Matrices", subtitle: "15 questions · choice, fill-in, calculation", sort: 213, minutes: 30, questions: U3 },
  { slug: "math-g11-quiz-u4", title: "Unit 4 quiz · Determinants", subtitle: "15 questions · choice, fill-in, calculation", sort: 215, minutes: 30, questions: U4 },
  { slug: "math-g11-quiz-u5", title: "Unit 5 quiz · Vectors", subtitle: "15 questions · choice, fill-in, calculation", sort: 216, minutes: 30, questions: U5 },
  { slug: "math-g11-final-u2-5", title: "Final practice exam · Units 2–5", subtitle: "32 questions · all four units", sort: 217, minutes: 64, questions: FINAL },
];

// Retired on 25 Dec 2026: her maths final covers Units 2–5, not 1–3. The
// build emits SQL that deletes these (or unpublishes them if attempted).
export const RETIRED_SLUGS = ["math-g11-quiz-u1", "math-g11-final"];
export const RETIRED_DOMAINS = ["smath_u1"];
