import type { AuthoredLesson } from './types.ts';

export const FLAGSHIP_MATH_1: Record<string, AuthoredLesson> = {
  'les-math-1': {
    title: 'Indices, Logarithms and Surds: Algebraic Mastery from First Principles',
    outline: 'Index laws, hidden quadratics, log equations, surds',
    body: `## 1. Chapter Opening & Learning Objectives

Imagine a trader in Onitsha depositing **₦100,000** into a cooperative savings plan whose balance doubles every three years, or a geophysicist measuring an earthquake whose shockwave intensity multiplies tenfold for every integer rise on the Richter scale. Repeated multiplication—whether two raised to the tenth power or ten raised to a negative fractional exponent—is cumbersome to compute by longhand and impossible to invert unless we understand how powers behave. **Indices** give compact notation for repeated multiplication, **logarithms** invert exponents to reveal unknown powers cleanly, and **surds** preserve exact irrational square-root values without losing precision to rounding. In both WAEC/NECO theory papers and JAMB UTME CBT (where physical scientific calculators are banned or unnecessary), exact manipulation of indices, logarithms, and surds separates 50% candidates from 85%+ scorers.

**Learning & JAMB Syllabus Objectives:** By the end of this chapter, you should be able to (a) derive and apply all eight laws of positive, zero, negative, and fractional indices; (b) solve exponential equations including hidden quadratics; (c) prove and apply logarithm laws, change-of-base transformations, and domain checks; (d) simplify radical surds and rationalise monomial and binomial denominators via conjugates; and (e) solve multi-step WAEC theory and UTME CBT items accurately without decimals.

## 2. Core Exposition: First-Principles Derivation & Rules

### 2.1 Laws of Indices Derived from Repeated Multiplication

**Key Definition — Index (Exponent):** When a real base **a** is multiplied by itself **n** positive integer times (**a × a × … × a**, n factors), we write **aⁿ**, where **a** is the **base** and **n** is the **index (exponent/power)**.

Every index law follows directly from counting factors:

1. **Product Law:** Multiplying *m* factors of *a* by *n* factors of *a* yields *(m + n)* factors in total:
   **aᵐ × aⁿ = aᵐ⁺ⁿ**
2. **Quotient Law:** Cancelling *n* factors in the denominator against *m* factors in the numerator leaves *(m − n)* factors (for *a ≠ 0*):
   **aᵐ ÷ aⁿ = aᵐ⁻ⁿ**
3. **Zero Index (Derived via Quotient Law!):** Consider *aᵐ ÷ aᵐ*. On one hand, any non-zero number divided by itself equals **1**. On the other hand, the Quotient Law gives *aᵐ⁻ᵐ = a⁰*. Equating both results proves:
   **a⁰ = 1** (for all **a ≠ 0**; **0⁰** is indeterminate).
4. **Negative Index (Reciprocal Law):** Consider *a⁰ ÷ aⁿ = 1 ÷ aⁿ*. By the Quotient Law, *a⁰ ÷ aⁿ = a⁰⁻ⁿ = a⁻ⁿ*. Thus:
   **a⁻ⁿ = 1 / aⁿ** and **(a/b)⁻ⁿ = (b/a)ⁿ**. *(Notice a negative sign in the exponent flips the fraction—it NEVER makes a positive base negative!)*
5. **Power-of-a-Power Law:** Raising *aᵐ* to power *n* multiplies *aᵐ* by itself *n* times, giving *m + m + … + m* (*n* times) = **mn**:
   **(aᵐ)ⁿ = aᵐⁿ** and **(ab)ⁿ = aⁿbⁿ**.
6. **Fractional Indices (Roots & Powers):** If *x = a^(1/q)*, then by the Power Law *x^q = (a^(1/q))^q = a¹ = a*. Therefore *a^(1/q)* is strictly the **q-th root of a**:
   **a^(p/q) = (q√a)ᵖ = q√(aᵖ)** *(Always take the root q√a **first** before raising to power p so intermediate numbers stay small!)*

### 2.2 Exponential Equations & Hidden Quadratics

An **exponential (indicial) equation** places the unknown variable *x* inside the exponent, such as **2^(x+1) = 32** or **9ˣ − 10(3ˣ) + 9 = 0**. Two algebraic strategies resolve virtually all secondary and UTME questions:

• **Method A — Equal-Base Method:** Express both sides in terms of the same **prime base** (*2, 3, 5, 7*). Since *aᵘ = aᵛ* (for *a > 0, a ≠ 1*) implies **u = v**, equate exponents directly!
  *Example check:* 8^(x−1) = 16 → (2³)^(x−1) = 2⁴ → 3(x − 1) = 4 → x = 7/3.
• **Method B — Hidden Quadratic Substitution (*u = aˣ*):** Whenever terms involve *a²ˣ* (or *(a²)ˣ*, such as **4ˣ = 2²ˣ** or **9ˣ = 3²ˣ**) alongside *aˣ* and a constant, rewrite **a²ˣ = (aˣ)²**, substitute **u = aˣ** (noting **u > 0** always!), factorise the quadratic in *u*, discard any **u ≤ 0**, and solve *aˣ = u* back for *x*.

### 2.3 Logarithms: Inverting Exponents & Core Laws

**Key Definition — Logarithm:** For base **b > 0** (**b ≠ 1**) and positive argument **x > 0**, the **logarithm of x to base b** is the exact exponent **y** to which base **b** must be raised to produce **x**:
**log_b(x) = y   ⇔   bʸ = x**

Memorise two instant boundary identities derived from *b⁰ = 1* and *b¹ = b*:
• **log_b(1) = 0** (the log of **1** in ANY valid base is always **0**)
• **log_b(b) = 1** (the log of any base to **itself** is always **1**)

Let *log_b(x) = p* (so *x = bᵖ*) and *log_b(y) = q* (so *y = b^q*). Applying our index laws proves all three fundamental logarithm laws immediately:
1. **Product Rule:** *xy = bᵖ · b^q = b^(p+q)* ⇒ **log_b(xy) = log_b(x) + log_b(y)**
2. **Quotient Rule:** *x/y = bᵖ ÷ b^q = b^(p−q)* ⇒ **log_b(x/y) = log_b(x) − log_b(y)**
3. **Power Rule:** *xᵏ = (bᵖ)ᵏ = b^(kp)* ⇒ **log_b(xᵏ) = k · log_b(x)** *(In particular, **log_b(1/x) = −log_b(x)** and **log_b(√x) = ½ log_b(x)**.)*
4. **Change of Base Formula:** Let *y = log_b(a) ⇒ bʸ = a*. Take *log_c* of both sides: *y log_c(b) = log_c(a)* ⇒ **log_b(a) = log_c(a) / log_c(b)**. A golden special case (**c = a**) yields: **log_b(a) = 1 / log_a(b)** and **log_(bⁿ)(a) = (1/n) log_b(a)**.

**UTME Tip — Domain Check Before Selecting Any Root:** Inside any logarithmic equation **log_b(f(x))**, the argument **f(x) MUST stay strictly positive (> 0)**. Always substitute your solved values of *x* back into the original log arguments and reject any extraneous root making an argument zero or negative!

### 2.4 Surds: Exact Simplification & Conjugate Rationalisation

**Key Definition — Surd:** A **surd** is an irrational root of a rational number that cannot simplify cleanly to an exact rational fraction (e.g., **√2, √3, √5, ³√4**). Contrast **√9 = 3** and **√(9/4) = 3/2**, which are rational—NOT surds!

1. **Simplifying to Basic Form (*a√b*):** Factor out the **largest perfect-square factor** (*4, 9, 16, 25, 36, 49, 64, 81, 100*) from under the radical using **√(pq) = √p × √q**:
   • **√75 = √(25 × 3) = 5√3** | **√72 = √(36 × 2) = 6√2** | **√200 = √(100 × 2) = 10√2**.
   Only **like surds** (identical irrational parts such as *5√3 + 2√3 = 7√3*) can be added or subtracted directly! Never commit the blunder *√3 + √2 = √5*.
2. **Rationalising Denominators via Conjugates:** Standard mathematical convention removes radicals from denominators.
   • **Monomial denominator:** Multiply numerator and denominator by **√b**: *k / √b = (k√b) / b*.
   • **Binomial denominator (*p√a ± q√b*):** Multiply top and bottom by the **conjugate** (*p√a ∓ q√b*), flipping ONLY the connecting sign! Using the difference of two squares **(X + Y)(X − Y) = X² − Y²**, every square root vanishes cleanly from the denominator!
3. **Equality of Mixed Surds:** If *a + b√k = c + d√k* where *a, b, c, d* are rational and *√k* is irrational, then **a = c** AND **b = d**.

**Nigerian Context — Mental Precision in Technical Trades:** Carpenters, surveyors, and engineers frequently preserve roof-truss diagonals (e.g., 45° rafters of span *6 m* having length *3√2 m*) in surd form during layout before making final tape cuts so cumulative rounding error never throws timber joints out of square.

## 3. Illustrated Worked Examples

**Worked Example 1 — Negative Fractional Exponents**
*Problem:* Evaluate without decimal approximation: **(27/8)^(−2/3) × (16)^(3/4)**.
**Step-by-Step Solution:**
1. Remove the negative sign in **(27/8)^(−2/3)** by inverting the base fraction: **(8/27)^(2/3)**.
2. Take the cube root (**denominator 3**) first, then square (**numerator 2**):
   ³√(8/27) = 2/3, then **(2/3)² = 4/9**.
3. Evaluate **16^(3/4)**: fourth root first (**⁴√16 = 2**, since 2⁴ = 16), then cube (**2³ = 8**).
4. Multiply both simplified factors: **(4/9) × 8 = 32/9** (or **3⁵⁄₉**).
**Final Answer:** **32/9** *(Common error avoided: never apply the negative exponent to invert the sign to −32/9.)*

**Worked Example 2 — Hidden Quadratic Indicial Equation**
*Problem:* Solve completely for *x*: **2^(2x+1) − 9(2ˣ) + 4 = 0**.
**Step-by-Step Solution:**
1. Split *2^(2x+1)* using the product index law: *2¹ · 2²ˣ = 2(2ˣ)²*.
2. Rewrite the equation: **2(2ˣ)² − 9(2ˣ) + 4 = 0**.
3. Let **u = 2ˣ** (*u > 0*): **2u² − 9u + 4 = 0**.
4. Factorise cleanly: **(2u − 1)(u − 4) = 0**, yielding **u = 1/2** or **u = 4**.
5. Substitute back **2ˣ = u**:
   – *2ˣ = 1/2 = 2⁻¹* ⇒ **x = −1**.
   – *2ˣ = 4 = 2²* ⇒ **x = 2**.
**Final Answer:** **x = −1 or x = 2**

**Worked Example 3 — Logarithm Equation with Extraneous Root Check**
*Problem:* Solve **log₁₀(x + 3) + log₁₀(x − 1) = log₁₀(5)**, or similarly evaluate **log₂(x² − 6x) = 4**? Let us solve **log₂(x − 2) + log₂(x − 5) = 2**.
**Step-by-Step Solution:**
1. Combine the left-hand side into a single logarithm using the Product Rule:
   **log₂[(x − 2)(x − 5)] = 2**.
2. Convert from logarithmic form to exponential form (**bʸ = x**):
   **(x − 2)(x − 5) = 2² = 4**.
3. Expand and rearrange into standard quadratic form:
   *x² − 7x + 10 = 4* ⇒ **x² − 7x + 6 = 0**.
4. Factorise: **(x − 6)(x − 1) = 0** ⇒ *x = 6* or *x = 1*.
5. **Mandatory Domain Check:** Test both roots inside *log₂(x − 2)* and *log₂(x − 5)*:
   – At *x = 1*: *1 − 2 = −1 ≤ 0* and *1 − 5 = −4 ≤ 0* → **REJECT x = 1!**
   – At *x = 6*: *6 − 2 = 4 > 0* and *6 − 5 = 1 > 0* → **VALID!**
**Final Answer:** **x = 6** *(If you skipped Step 5, choosing "1 or 6" would lose full marks!)*

**Worked Example 4 — Change of Base & Condensing Logs**
*Problem:* Without tables, simplify **log₃(16) × log₄(27)**.
**Step-by-Step Solution:**
1. Apply Change of Base to common base 10 (or prime bases):
   *(log 16 / log 3) × (log 27 / log 4)*.
2. Express **16 = 4²** and **27 = 3³** using the Power Rule:
   *log 16 = 2 log 4* and *log 27 = 3 log 3*.
3. Substitute and cancel common factors immediately:
   **[(2 log 4) / log 3] × [(3 log 3) / log 4] = 2 × 3 = 6**.
**Final Answer:** **6**

**Worked Example 5 — Rationalising Surds & Matching Coefficients**
*Problem:* Express **(3√2 + 2) / (√2 − 1)** in the form **a + b√2**, where *a* and *b* are rational integers.
**Step-by-Step Solution:**
1. Multiply numerator and denominator by the conjugate **(√2 + 1)**:
   Numerator: *(3√2 + 2)(√2 + 1) = 3(2) + 3√2 + 2√2 + 2 = 6 + 2 + 5√2 = **8 + 5√2***.
   Denominator: *(√2 − 1)(√2 + 1) = (√2)² − 1² = 2 − 1 = **1***.
2. Divide: **(8 + 5√2) / 1 = 8 + 5√2**.
3. Compare with *a + b√2*: **a = 8, b = 5**.
**Final Answer:** **8 + 5√2** *(hence a = 8, b = 5)*

## 4. Chapter Summary

• **Core Index Identities:** *aᵐ·aⁿ = aᵐ⁺ⁿ*, *aᵐ/aⁿ = aᵐ⁻ⁿ*, *(aᵐ)ⁿ = aᵐⁿ*, *a⁰ = 1 (a ≠ 0)*, *a⁻ⁿ = 1/aⁿ*, *a^(p/q) = (q√a)ᵖ*.
• **Hidden Quadratics:** Rewrite *a^(2x+k)* as *aᵏ(aˣ)²*, set *u = aˣ > 0*, factorise, and reject *u ≤ 0*.
• **Logarithm Laws:** *log(xy) = log x + log y*, *log(x/y) = log x − log y*, *log(xᵏ) = k log x*, *log_b(a) = log_c(a)/log_c(b)*, and **strictly verify argument > 0**.
• **Surds:** Simplify by pulling out maximum perfect squares (*√75 = 5√3*), add only like surds, and rationalise *√p ± √q* using its opposite-sign conjugate *√p ∓ √q*.

## 5. Graded Exercises

### Section A: Structured Theory Problems (WAEC / NECO Standard)
1. Solve without logarithm tables: **3^(2x) − 10(3ˣ) + 9 = 0**.
2. Given **log₁₀ 2 = 0.3010** and **log₁₀ 3 = 0.4771**, evaluate without tables: **(a) log₁₀ 18** and **(b) log₁₀ 0.15**.
3. Simplify completely to a single surd form *a√2 + b√3*: **√98 − √50 + 2√27 − √12**.
4. Given **x = 2 + √3**, find the exact rationalised value of **x² + 1/x²**.

### Section B: JAMB UTME CBT Practice Questions
1. Evaluate **(0.064)^(−2/3)**.
   (A) 4/25 (B) 25/4 (C) −25/4 (D) 8/125
2. Solve **logₓ(81) = 4**.
   (A) 9 (B) 3 (C) 27 (D) −3
3. If **log₂(x + 1) − log₂(x − 2) = 2**, find *x*.
   (A) 1 (B) 2 (C) 3 (D) 4
4. Rationalise **6 / (√7 − √5)**.
   (A) 3(√7 − √5) (B) 3(√7 + √5) (C) 6(√7 + √5) (D) √7 + √5
5. Find *k* if **2^(k−1) · 4^(k+1) = 32**.
   (A) 1 (B) 4/3 (C) 2 (D) 3/4

### Full Worked Answers to Graded Exercises
**Section A Answers:**
1. Let *u = 3ˣ*: *u² − 10u + 9 = 0 ⇒ (u − 1)(u − 9) = 0 ⇒ u = 1 or u = 9*. Since *3⁰ = 1* and *3² = 9*, **x = 0 or x = 2**.
2. (a) *log₁₀(18) = log₁₀(2 × 3²) = log₁₀ 2 + 2 log₁₀ 3 = 0.3010 + 2(0.4771) = **1.2552***. (b) *log₁₀(0.15) = log₁₀(3 / 20) = log₁₀ 3 − (log₁₀ 2 + log₁₀ 10) = 0.4771 − 1.3010 = **−0.8239*** (or **1̄.1761**).
3. *√98 = 7√2*, *√50 = 5√2*, *2√27 = 2(3√3) = 6√3*, *√12 = 2√3*. Combine like surds: *(7 − 5)√2 + (6 − 2)√3 = **2√2 + 4√3***.
4. *1/x = 1/(2 + √3) = (2 − √3)/(4 − 3) = 2 − √3*. Notice *x + 1/x = (2 + √3) + (2 − √3) = 4*. Square both sides: *(x + 1/x)² = x² + 2 + 1/x² = 16*, so **x² + 1/x² = 14**.

**Section B Answers:**
1. **(B) 25/4** — *0.064 = 64/1000 = 8/125 = (2/5)³*. Then *((2/5)³)^(−2/3) = (2/5)^(−2) = (5/2)² = **25/4***.
2. **(B) 3** — *x⁴ = 81 = 3⁴*, and base *x > 0*, so **x = 3** (base cannot be −3).
3. **(C) 3** — *log₂[(x + 1)/(x − 2)] = 2 ⇒ (x + 1)/(x − 2) = 2² = 4 ⇒ x + 1 = 4x − 8 ⇒ 3x = 9 ⇒ **x = 3*** (check: 3 + 1 > 0 and 3 − 2 > 0).
4. **(B) 3(√7 + √5)** — Multiply top & bottom by *(√7 + √5)*: *6(√7 + √5) / (7 − 5) = 6(√7 + √5)/2 = **3(√7 + √5)***.
5. **(B) 4/3** — Convert all terms to base 2: *2^(k−1) · 2^(2k+2) = 2⁵ ⇒ (k − 1) + (2k + 2) = 5 ⇒ 3k + 1 = 5 ⇒ 3k = 4 ⇒ **k = 4/3***.`,
    traps: [
      'A **negative exponent** (*a⁻ⁿ = 1/aⁿ*) flips the fraction—never stick a minus sign in front of a positive answer.',
      'Reject **extraneous logarithm roots** that make any argument **≤ 0** (and reject base ≤ 0 or base = 1).',
      '**√a + √b ≠ √(a + b)**: add only like surds with identical radicals.',
    ],
  },

  'les-math-2': {
    title: 'Differential Calculus: First Principles, Rules, Tangents, Extrema & Rates',
    outline: 'Limits, power/chain/product rules, maxima/minima, kinematics',
    body: `## 1. Chapter Opening & Learning Objectives

Suppose a water tanker supplying a hostel in Akure begins draining through a valve, or a quadratic profit curve models a factory’s daily output in Aba. Straight-line graphs have one fixed gradient (*m = Δy / Δx*), so finding how fast volume drops or profit rises is trivial. On a **curve**, however, the steepness changes at every single point! How can we calculate the **exact instantaneous rate of change** at one frozen instant (*t = 2 s*), locate the exact production level that **maximises profit** or **minimises packaging metal**, and write the equation of a **tangent or normal** touching a curve? **Differential calculus** solves all three problems rigorously by taking the limit of a chord’s gradient as its horizontal width shrinks toward zero.

**Learning & JAMB Syllabus Objectives:** By the end of this chapter, you should be able to (a) evaluate basic algebraic limits and differentiate simple polynomials from first principles; (b) apply the power, sum/difference, chain (function-of-a-function), product, and quotient rules cleanly; (c) differentiate standard trigonometric functions (*sin, cos, tan*); (d) find equations of tangents and normals; (e) locate and classify maximum, minimum, and inflection stationary points using first and second derivatives; and (f) solve connected rates of change and straight-line kinematics (*s, v, a*).

## 2. Core Exposition: Limits, Derivatives & Applications

### 2.1 Gradients, Limits & Differentiation from First Principles

**Key Definition — Derivative (*dy/dx* or *f′(x)*):** The **derivative** of a function *y = f(x)* at point *x* is the **instantaneous rate of change of y with respect to x**—geometrically, the **gradient of the tangent line** touching the curve *y = f(x)* at *(x, f(x))*:
**dy/dx = lim(Δx → 0) [f(x + Δx) − f(x)] / Δx**

Let us **derive the gradient of y = x² from first principles** step by step (classic WAEC/SS3 proof):
1. Start at point *P(x, x²)* and take a nearby point *Q(x + Δx, (x + Δx)²)*.
2. The chord gradient *PQ* is:
   *Δy / Δx = [(x + Δx)² − x²] / Δx = [x² + 2x(Δx) + (Δx)² − x²] / Δx = [2x(Δx) + (Δx)²] / Δx*.
3. Factor and cancel *Δx* (*Δx ≠ 0* while approaching 0):
   *Δy / Δx = 2x + Δx*.
4. Let *Δx → 0*: the chord *PQ* collapses onto the tangent at *P*, giving **dy/dx = 2x**!

Repeating this binomial expansion for any general power *xⁿ* produces the cornerstone **Power Rule**:
• **If y = a·xⁿ, then dy/dx = n·a·xⁿ⁻¹** *(Multiply by the current power, then lower the power by 1!)*
• **Derivative of any constant c:** **d/dx(c) = 0** (a horizontal line *y = c* has zero steepness).
• **Constant Multiple & Sum/Difference Rules:** Differentiate term by term: *d/dx[a f(x) ± b g(x)] = a f′(x) ± b g′(x)*.
• **First rewrite roots and denominators as powers before differentiating!** Write *1/x³* as **x⁻³** and *√x* as **x^(1/2)**, then apply the Power Rule cleanly.

### 2.2 Chain, Product & Quotient Rules (+ Trig Derivatives)

Complex expressions cannot be differentiated by blindly applying the power rule termwise inside brackets or fractions. Use the exact structural rule matching how terms connect:

1. **Chain Rule (Composite / Function-of-a-Function):** When *y = f(u)* where *u = g(x)*:
   **dy/dx = (dy/du) × (du/dx)**
   In practice for brackets *(ax + b)ⁿ*: **d/dx[(g(x))ⁿ] = n · (g(x))ⁿ⁻¹ · g′(x)** *(differentiate the outer power, keep the inside unchanged, and multiply by the derivative of the inside!).*
2. **Product Rule:** When two distinct functions of *x* multiply (*y = u · v*):
   **dy/dx = v(du/dx) + u(dv/dx)**  *(Keep one, differentiate the other, add the reverse!)*
3. **Quotient Rule:** When one function divides another (*y = u / v*, *v ≠ 0*):
   **dy/dx = [v(du/dx) − u(dv/dx)] / v²**  *(Note the MINUS sign in the numerator—order matters: **bottom·d(top) − top·d(bottom)** all over **bottom²**!)*
4. **Standard Trigonometric Derivatives (angles strictly in RADIANS):**
   • **d/dx(sin x) = cos x**   |   **d/dx(sin(ax + b)) = a cos(ax + b)**
   • **d/dx(cos x) = −sin x**  |   **d/dx(cos(ax + b)) = −a sin(ax + b)**
   • **d/dx(tan x) = sec² x**  |   *(Memorise the minus sign on **cos → −sin**!)*

### 2.3 Tangents & Normals to a Curve

At a specific curve point *(x₁, y₁)*:
• **Gradient of Tangent (*m_T*):** Evaluate **dy/dx** at *x = x₁*. Tangent equation: **y − y₁ = m_T(x − x₁)**.
• **Gradient of Normal (*m_N*):** The **normal** is the line **perpendicular** to the tangent at *(x₁, y₁)*, so *m_T · m_N = −1* ⇒ **m_N = −1 / m_T** (negative reciprocal, provided *m_T ≠ 0*). Normal equation: **y − y₁ = (−1/m_T)(x − x₁)**.

### 2.4 Stationary Points: Maxima, Minima & Inflection

**Key Definition — Stationary (Turning) Point:** A point on *y = f(x)* where the tangent is completely horizontal—meaning **dy/dx = 0**.

To find and classify stationary points rigorously:
1. Solve **dy/dx = 0** for all critical *x*-values, and substitute back into *y = f(x)* to obtain coordinates *(x, y)*.
2. Apply the **Second Derivative Test** using **d²y/dx²**:
   • If **d²y/dx² < 0** (concave downward): **Local MAXIMUM**! *(UTME trap: negative second derivative = maximum, NOT minimum!)*
   • If **d²y/dx² > 0** (concave upward): **Local MINIMUM**!
   • If **d²y/dx² = 0**: Inconclusive—test **sign change of dy/dx** slightly to the left (*x − ε*) and right (*x + ε*). If gradient changes **+ → 0 → −**, maximum; **− → 0 → +**, minimum; same sign (**+ → 0 → +** or **− → 0 → −**), **Point of Inflection**!

### 2.5 Connected Rates of Change & Linear Kinematics

1. **Connected Rates (Chain Rule with Time *t*):** If a spherical balloon inflates at *dV/dt*, or an oil slick spreads with *dr/dt*, link rates via **dV/dt = (dV/dr) × (dr/dt)** or **dA/dt = (dA/dr) × (dr/dt)**.
2. **Rectilinear Kinematics (*s, v, a*):** For displacement *s(t)* along a line:
   • **Velocity:** **v = ds/dt** (instantaneous rate of change of displacement; particle is **momentarily at rest** when **v = 0**!).
   • **Acceleration:** **a = dv/dt = d²s/dt²** (constant velocity or maximum/minimum velocity occurs when **a = 0**!).

**UTME Tip — "Minimum" vs "Positive d²y/dx²":** Never rush when reading *d²y/dx²*: **> 0 (positive)** curves upward like a bowl ∪ → **Minimum**; **< 0 (negative)** arches downward like an umbrella ∩ → **Maximum**.

## 3. Illustrated Worked Examples

**Worked Example 1 — Rewriting Powers & Applying Power Rule**
*Problem:* Differentiate **y = 3x⁴ − 4√x + 6/x² − 11** with respect to *x*.
**Step-by-Step Solution:**
1. Rewrite radicals and negative powers cleanly:
   **y = 3x⁴ − 4x^(1/2) + 6x⁻² − 11**.
2. Differentiate each term using *d/dx(axⁿ) = n·a·xⁿ⁻¹*:
   – *d/dx(3x⁴) = 12x³*
   – *d/dx(−4x^(1/2)) = −4(1/2)x^(−1/2) = −2x^(−1/2) = −2 / √x*
   – *d/dx(6x⁻²) = 6(−2)x⁻³ = −12x⁻³ = −12 / x³*
   – *d/dx(−11) = 0*
3. Combine terms cleanly: **dy/dx = 12x³ − 2/√x − 12/x³**.
**Final Answer:** **12x³ − 2/√x − 12/x³**

**Worked Example 2 — Chain Rule & Trigonometric Coefficient**
*Problem:* Find *dy/dx* for **(a) y = (2x² − 5)⁴** and **(b) y = 3 cos(4x − π/6)**.
**Step-by-Step Solution:**
1. **(a)** Outer derivative *4(2x² − 5)³*, inner derivative *d/dx(2x² − 5) = 4x*:
   **dy/dx = 4(2x² − 5)³ · (4x) = 16x(2x² − 5)³**.
2. **(b)** Outer derivative of *3 cos(u)* is *−3 sin(u)*; inner derivative of *4x − π/6* is *4*:
   **dy/dx = −3 sin(4x − π/6) · 4 = −12 sin(4x − π/6)**.
**Final Answer:** **(a) 16x(2x² − 5)³; (b) −12 sin(4x − π/6)**

**Worked Example 3 — Quotient Rule & Equation of Normal**
*Problem:* Find the equation of the **normal** to the curve **y = x³ − 3x + 4** at the point where **x = 2**.
**Step-by-Step Solution:**
1. Find the *y*-coordinate at *x = 2*: *y = 2³ − 3(2) + 4 = 8 − 6 + 4 = **6***. Point is **(2, 6)**.
2. Differentiate to get tangent gradient function: **dy/dx = 3x² − 3**.
3. Evaluate tangent gradient at *x = 2*: **m_T = 3(2)² − 3 = 12 − 3 = 9**.
4. Find normal gradient (**negative reciprocal**): **m_N = −1 / 9**.
5. Write line equation through *(2, 6)*:
   *y − 6 = (−1/9)(x − 2) ⇒ 9y − 54 = −x + 2 ⇒ **x + 9y − 56 = 0***.
**Final Answer:** **x + 9y − 56 = 0** (or *y = −(1/9)x + 56/9*)

**Worked Example 4 — Optimisation (Minimum Fencing / Maximum Area)**
*Problem:* A farmer in Benue has **80 m** of wire mesh to fence a **rectangular yam plot** along a straight riverbank (needing wire on only **three sides**). Find the dimensions giving **maximum enclosed area** and compute that maximum area.
**Step-by-Step Solution:**
1. Let the width perpendicular to the river be *x* metres (two sides) and length parallel to the river be *y* metres: **2x + y = 80 ⇒ y = 80 − 2x**.
2. Express Area *A* strictly in one variable *x*:
   **A(x) = x · y = x(80 − 2x) = 80x − 2x²**.
3. Set first derivative equal to zero: **dA/dx = 80 − 4x = 0 ⇒ x = 20 m**.
4. Verify maximum with second derivative: **d²A/dx² = −4 < 0** (confirmed **Maximum**!).
5. Compute length *y* and max area: *y = 80 − 2(20) = **40 m***; **A_max = 20 × 40 = 800 m²**.
**Final Answer:** **20 m by 40 m; maximum area = 800 m²**

**Worked Example 5 — Kinematics Acceleration & Momentary Rest**
*Problem:* A particle moves along a straight line such that displacement **s = t³ − 6t² + 9t + 4** metres at *t* seconds. Find **(a) when the particle is momentarily at rest**, and **(b) its acceleration at t = 4 s**.
**Step-by-Step Solution:**
1. Velocity **v = ds/dt = 3t² − 12t + 9**.
2. **(a)** Momentarily at rest means **v = 0**:
   *3t² − 12t + 9 = 0 ⇒ t² − 4t + 3 = 0 ⇒ (t − 1)(t − 3) = 0 ⇒ **t = 1 s and t = 3 s***.
3. **(b)** Acceleration **a = dv/dt = 6t − 12**. At *t = 4 s*: **a = 6(4) − 12 = 12 m/s²**.
**Final Answer:** **(a) t = 1 s and t = 3 s; (b) 12 m/s²**

## 4. Chapter Summary

• **Power Rule:** *d/dx(axⁿ) = n·a·xⁿ⁻¹*; convert roots (*√x = x^(1/2)*) and denominators (*1/x² = x⁻²*) first.
• **Composite / Product / Quotient:** Chain *(f(g(x)))′ = f′(g(x))·g′(x)*; Product *(uv)′ = u′v + uv′*; Quotient *(u/v)′ = (vu′ − uv′)/v²*.
• **Tangents & Normals:** Tangent slope *m_T = dy/dx*; normal slope *m_N = −1/m_T*.
• **Stationary Points:** Solve *dy/dx = 0*; *d²y/dx² < 0* = **Maximum**, *d²y/dx² > 0* = **Minimum**.
• **Kinematics:** *v = ds/dt*, *a = dv/dt = d²s/dt²*; at rest ⇒ *v = 0*.

## 5. Graded Exercises

### Section A: Structured Theory Problems (WAEC / NECO Standard)
1. Differentiate **y = x² + 3x** strictly from **first principles**.
2. Find the stationary points of **y = 2x³ − 3x² − 12x + 7** and distinguish maximum from minimum using the second derivative.
3. Air is pumped into a spherical balloon so its radius increases at **dr/dt = 0.5 cm/s**. Given *V = (4/3)πr³*, find the exact rate of volume increase **dV/dt** when *r = 6 cm* (leave answer in π).
4. Differentiate **y = (2x + 1) / (x − 3)** using the Quotient Rule.

### Section B: JAMB UTME CBT Practice Questions
1. Find *dy/dx* if **y = 4x³ − 5x + 9**.
   (A) 12x² − 5 (B) 12x² − 5x (C) 4x² − 5 (D) 12x³ − 5
2. Find the gradient of the curve **y = 2x² − 7x + 1** at *x = 3*.
   (A) 1 (B) 5 (C) 12 (D) −2
3. What is the minimum value of **y = x² − 8x + 19**?
   (A) 4 (B) 3 (C) −4 (D) 19
4. Differentiate **y = sin(3x) + 2 cos(x)**.
   (A) 3 cos(3x) + 2 sin(x) (B) 3 cos(3x) − 2 sin(x) (C) cos(3x) − 2 sin(x) (D) −3 cos(3x) − 2 sin(x)
5. If **s = 2t³ − 5t² + 4t**, find the velocity at *t = 2 s*.
   (A) 8 m/s (B) 24 m/s (C) 4 m/s (D) 12 m/s

### Full Worked Answers to Graded Exercises
**Section A Answers:**
1. *y + Δy = (x + Δx)² + 3(x + Δx) = x² + 2xΔx + (Δx)² + 3x + 3Δx*. Subtract *y = x² + 3x*: *Δy = 2xΔx + (Δx)² + 3Δx*. Divide by *Δx*: *Δy/Δx = 2x + 3 + Δx*. As *Δx → 0*, **dy/dx = 2x + 3**.
2. *dy/dx = 6x² − 6x − 12 = 6(x − 2)(x + 1) = 0 ⇒ x = 2 or x = −1*. Second derivative *d²y/dx² = 12x − 6*. At *x = −1*: *d²y/dx² = −18 < 0* (**Maximum** at **(−1, 14)**). At *x = 2*: *d²y/dx² = +18 > 0* (**Minimum** at **(2, −13)**).
3. *dV/dr = 4πr²*. Chain rule: *dV/dt = (dV/dr)(dr/dt) = 4π(6)² × 0.5 = 144π × 0.5 = **72π cm³/s***.
4. *dy/dx = [(x − 3)(2) − (2x + 1)(1)] / (x − 3)² = (2x − 6 − 2x − 1) / (x − 3)² = **−7 / (x − 3)²***.

**Section B Answers:**
1. **(A) 12x² − 5** — Power rule termwise; constant 9 vanishes.
2. **(B) 5** — *dy/dx = 4x − 7*; at *x = 3*, *4(3) − 7 = 5*.
3. **(B) 3** — *dy/dx = 2x − 8 = 0 ⇒ x = 4*. Substitute *x = 4*: *y_min = 4² − 8(4) + 19 = 16 − 32 + 19 = **3***. *(Watch out: question asks for the minimum **value** y = 3, NOT x = 4!)*
4. **(B) 3 cos(3x) − 2 sin(x)** — Derivative of *sin(3x)* is *3 cos(3x)*, and derivative of *2 cos(x)* is *−2 sin(x)*.
5. **(A) 8 m/s** — *v = ds/dt = 6t² − 10t + 4*; at *t = 2*, *v = 6(4) − 10(2) + 4 = 24 − 20 + 4 = **8 m/s***.`,
    traps: [
      '**d²y/dx² < 0** indicates a **Maximum** and **d²y/dx² > 0** indicates a **Minimum**—never reverse them.',
      'Check whether a question asks for the **value of x** at turning point or the **maximum/minimum value of y**!',
      'In the Quotient Rule, put **v·u′ − u·v′** (never swap the subtraction order) and square the denominator **v²**.',
    ],
  },
};
