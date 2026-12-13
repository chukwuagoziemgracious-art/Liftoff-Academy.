export interface MathPlaybook {
  formulas: string[];
  gradualSteps: {
    foundation: string;
    intermediate: string;
    advanced: string;
  };
  commonTraps: string[];
}

const MATH_PLAYBOOKS: Array<{ match: RegExp; playbook: MathPlaybook }> = [
  {
    match: /number\s*base|modular/i,
    playbook: {
      formulas: [
        '**Base Expansion:** (dₙ…d₂d₁d₀)_b = dₙ·bⁿ + … + d₂·b² + d₁·b + d₀',
        '**Fractional Base Expansion:** (0.a₁a₂)_b = a₁·b⁻¹ + a₂·b⁻²',
        '**Modular Congruence:** a ≡ b (mod m) means m divides (a − b), or a and b share the same remainder on division by m',
        '**Valid Digit Rule:** Every digit d in base b must satisfy 0 ≤ d < b',
      ],
      gradualSteps: {
        foundation: 'Write place values as powers of the base from right to left (b⁰, b¹, b², …). Multiply each digit by its place value and sum to convert any base to base 10.',
        intermediate: 'To convert from base 10 to base b, divide repeatedly by b and read the remainders from bottom to top. For base equations with an unknown base b, expand both sides into polynomial equations in b.',
        advanced: 'Solve the resulting quadratic or linear equation in b, reject any root ≤ the largest digit appearing in the equation (or negative/non-integer roots), and test modular equations ax ≡ c (mod m) by testing multiples or cancelling common factors when gcd(a, m) = 1.',
      },
      commonTraps: [
        'Accepting a base root b that is less than or equal to a digit in the number (e.g., digit 5 cannot exist in base 4 or base 5).',
        'Reading remainders top-to-bottom instead of bottom-to-top when converting out of base 10.',
      ],
    },
  },
  {
    match: /fraction|decimal|approximation|percentage/i,
    playbook: {
      formulas: [
        '**Percentage Profit / Loss:** % Profit = [(SP − CP) / CP] × 100; SP = CP × (1 + r/100)',
        '**Marked Price & Discount:** SP = MP × (1 − d/100) ⇒ MP = SP / (1 − d/100)',
        '**Percentage Error:** % Error = (|Measured − Actual| / Actual) × 100',
        '**Compound Area / Volume Error:** Max % Error in (L × W) ≈ (% Error in L) + (% Error in W)',
      ],
      gradualSteps: {
        foundation: 'For mixed fractions, apply BODMAS strictly: resolve brackets and "of" (multiplication) before division, multiplication, addition, and subtraction.',
        intermediate: 'Keep intermediate fractions exact without premature rounding. For profit-and-discount problems, always link Cost Price → Selling Price → Marked Price through SP as the bridge.',
        advanced: 'For significant figures, count from the first non-zero digit. For error bounds in products or quotients (A = L × W), compute each percentage error separately and add them together.',
      },
      commonTraps: [
        'Applying discount percentage to Cost Price instead of Marked Price, or profit percentage to Selling Price instead of Cost Price.',
        'Multiplying percentage errors instead of adding them in compound area or volume error questions.',
      ],
    },
  },
  {
    match: /indices|logarithm|surd/i,
    playbook: {
      formulas: [
        '**Index Laws:** aᵐ × aⁿ = aᵐ⁺ⁿ, aᵐ ÷ aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁻ⁿ = 1/aⁿ, a^(p/q) = (q√a)ᵖ',
        '**Logarithm Laws:** log_b(xy) = log_b(x) + log_b(y), log_b(x/y) = log_b(x) − log_b(y), log_b(xᵏ) = k·log_b(x)',
        '**Change of Base & Definition:** log_b(x) = y ⇔ bʸ = x; log_b(a) = log_c(a) / log_c(b)',
        '**Surd Conjugation:** a / (√p − √q) = [a(√p + √q)] / (p − q)',
      ],
      gradualSteps: {
        foundation: 'Break large composite numbers inside indices or roots into prime bases (2, 3, 5, 7) and factor out largest perfect squares inside surds (e.g., √75 = √(25×3) = 5√3).',
        intermediate: 'In exponential equations, express both sides with the same base and equate exponents, or substitute u = aˣ when an equation has a²ˣ + b·aˣ + c = 0 (hidden quadratic).',
        advanced: 'For logarithmic equations, combine terms on each side into a single log before dropping logs, and ALWAYS check that solutions keep every log argument strictly positive (> 0).',
      },
      commonTraps: [
        'Keeping extraneous negative roots of logarithmic equations that make the argument inside log(…) zero or negative.',
        'Forgetting to multiply BOTH numerator and denominator by the conjugate when rationalizing surds.',
      ],
    },
  },
  {
    match: /^sets$|venn/i,
    playbook: {
      formulas: [
        '**Two-Set Inclusion–Exclusion:** n(A ∪ B) = n(A) + n(B) − n(A ∩ B)',
        '**Universal Set Balance:** n(U) = n(A ∪ B) + n((A ∪ B)′)',
        '**Three-Set Identity:** n(A ∪ B ∪ C) = Σn(A) − Σn(A ∩ B) + n(A ∩ B ∩ C)',
        '**De Morgan’s Laws:** (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′',
      ],
      gradualSteps: {
        foundation: 'Identify n(U), elements in each set, and whether any elements lie outside all circles (neither A nor B).',
        intermediate: 'Always label the innermost intersection (x = n(A ∩ B) or x = n(A ∩ B ∩ C)) first, then subtract overlaps outward to get "A only", "B only", etc.',
        advanced: 'Notice carefully the wording difference between "A and B" (includes triple overlap in 3-set Venn diagrams) versus "A and B only" (excludes the triple overlap). Form an algebraic equation summing all disjoint regions to n(U).',
      },
      commonTraps: [
        'Forgetting to subtract elements belonging to "neither" before equating the union to n(U).',
        'Confusing "at least two" with "exactly two" in 3-set Venn diagram word problems.',
      ],
    },
  },
  {
    match: /polynomial/i,
    playbook: {
      formulas: [
        '**Quadratic Roots (Vieta’s):** For ax² + bx + c = 0 with roots α, β: α + β = −b/a, αβ = c/a',
        '**Symmetric Identities:** α² + β² = (α + β)² − 2αβ; (α − β)² = (α + β)² − 4αβ; 1/α + 1/β = (α + β)/(αβ)',
        '**Remainder Theorem:** Remainder when f(x) is divided by (ax − b) is f(b/a)',
        '**Factor Theorem:** (x − c) is a factor of f(x) ⇔ f(c) = 0',
      ],
      gradualSteps: {
        foundation: 'For change of subject, clear denominators and square roots first, group terms containing the target variable on one side, factor it out, and divide.',
        intermediate: 'To divide or factorize cubics, test integer factors ±1, ±2, ±3 of the constant term until f(c) = 0, then divide by (x − c) to reduce to a quadratic factor.',
        advanced: 'To form a new quadratic with transformed roots (such as α² and β², or 1/α and 1/β), express the new sum S and new product P in terms of (α + β) and αβ, then write x² − Sx + P = 0.',
      },
      commonTraps: [
        'Using +b/a instead of −b/a for the sum of roots α + β.',
        'Substituting x = +c instead of x = −c when dividing by (x + c) in the Remainder Theorem.',
      ],
    },
  },
  {
    match: /variation/i,
    playbook: {
      formulas: [
        '**Direct Variation:** y ∝ x ⇒ y = kx',
        '**Inverse Variation:** y ∝ 1/x ⇒ y = k/x (or x₁y₁ = x₂y₂)',
        '**Joint Variation:** y ∝ x·z ⇒ y = kxz',
        '**Partial Variation:** y = a + bx (two constants a and b solved simultaneously)',
      ],
      gradualSteps: {
        foundation: 'Translate every phrase ("varies directly as", "varies inversely as the square of") into an algebraic equation with constant k.',
        intermediate: 'Substitute the initial complete set of values to solve for k (or solve simultaneous equations for a and b in partial variation).',
        advanced: 'For percentage change problems (e.g., x increases by 20%), substitute the scaling factor directly (x_new = 1.2x) into the variation formula to find the new ratio immediately.',
      },
      commonTraps: [
        'Writing partial variation as y = kx + c with k missing or failing to solve for BOTH constants.',
        'Missing powers/roots such as "square of x" (x²) or "cube root of z" (∛z).',
      ],
    },
  },
  {
    match: /inequalit/i,
    playbook: {
      formulas: [
        '**Sign Reversal Rule:** Multiplying or dividing an inequality by a negative number reverses < and >',
        '**Absolute Value Bounds:** |x − a| < d ⇔ −d < x − a < d; |x − a| > d ⇔ x − a < −d or x − a > d',
        '**Quadratic Sign Rule:** (x − α)(x − β) < 0 holds BETWEEN roots α < x < β; > 0 holds OUTSIDE roots (x < α or x > β)',
      ],
      gradualSteps: {
        foundation: 'Clear fractions carefully, collect variable terms on one side, and reverse the inequality sign whenever dividing by a negative coefficient.',
        intermediate: 'For quadratic inequalities, move all terms to one side so RHS = 0, factorize to locate the two critical roots α and β, and test the sign on each interval.',
        advanced: 'For compound inequalities (A < B < C), split into A < B AND B < C, solve each independently, and take the intersection of both solution intervals.',
      },
      commonTraps: [
        'Forgetting to flip the inequality sign when dividing by a negative coefficient.',
        'Writing (x − 2)(x − 5) > 0 as 2 < x < 5 instead of x < 2 or x > 5.',
      ],
    },
  },
  {
    match: /progression|sequence|series/i,
    playbook: {
      formulas: [
        '**Arithmetic Progression (AP):** Tₙ = a + (n − 1)d; Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)',
        '**Geometric Progression (GP):** Tₙ = arⁿ⁻¹; Sₙ = a(rⁿ − 1)/(r − 1) for r ≠ 1',
        '**Sum to Infinity (|r| < 1):** S_∞ = a / (1 − r)',
        '**Mean Property:** In AP, 2b = a + c; in GP, b² = ac',
      ],
      gradualSteps: {
        foundation: 'Write out T₁, T₂, T₃ and check whether consecutive terms share a constant difference d (AP) or a constant ratio r (GP).',
        intermediate: 'Express given terms like T₄ + T₇ or T₃/T₆ in terms of (a, d) or (a, r) to form two equations and eliminate a (subtract for AP, divide for GP).',
        advanced: 'Check convergence condition |r| < 1 before using S_∞ = a/(1 − r), and use Tₙ = Sₙ − Sₙ₋₁ when a problem gives a formula for Sₙ directly.',
      },
      commonTraps: [
        'Using rⁿ instead of rⁿ⁻¹ for the nth term of a GP.',
        'Applying the sum-to-infinity formula when |r| ≥ 1.',
      ],
    },
  },
  {
    match: /binary\s*operation/i,
    playbook: {
      formulas: [
        '**Commutativity:** a * b = b * a for all a, b in the set',
        '**Associativity:** (a * b) * c = a * (b * c)',
        '**Identity Element (e):** a * e = a and e * a = a (e must be independent of a)',
        '**Inverse Element (a⁻¹):** a * a⁻¹ = e (solve for a⁻¹ in terms of a and the identity e)',
      ],
      gradualSteps: {
        foundation: 'Substitute numbers directly into the rule a * b by replacing every "a" with the first operand and every "b" with the second operand.',
        intermediate: 'To find the identity e, set a * e = a and solve for e. Verify that e is a constant independent of a.',
        advanced: 'Always find the identity element e FIRST before solving a * a⁻¹ = e for the inverse of a specific number, and check for division-by-zero exclusions.',
      },
      commonTraps: [
        'Assuming the identity element is always 0 or 1 instead of solving a * e = a.',
        'Setting a * a⁻¹ = 1 instead of a * a⁻¹ = e when e ≠ 1.',
      ],
    },
  },
  {
    match: /matri|determinant/i,
    playbook: {
      formulas: [
        '**2×2 Determinant:** det([[a, b], [c, d]]) = ad − bc (singular matrix when ad − bc = 0)',
        '**2×2 Inverse:** A⁻¹ = (1 / (ad − bc)) [[d, −b], [−c, a]]',
        '**Scaling Determinant (n×n):** det(kA) = kⁿ det(A); det(AB) = det(A)·det(B)',
        '**3×3 Cofactor Expansion:** a(ei − fh) − b(di − fg) + c(dh − eg)',
      ],
      gradualSteps: {
        foundation: 'Check dimensions before multiplying matrices: an (m × p) matrix can multiply a (p × n) matrix to produce an (m × n) result (rows of first dot columns of second).',
        intermediate: 'To invert a 2×2 matrix, compute Δ = ad − bc first, swap the main diagonal entries (a ↔ d), negate the off-diagonal entries (−b, −c), and divide by Δ.',
        advanced: 'To solve a 2-variable linear system AX = B, compute X = A⁻¹B, or use Cramer’s rule x = Δₓ/Δ, y = Δ_y/Δ. Expand 3×3 determinants along whichever row or column contains the most zeros.',
      },
      commonTraps: [
        'Commuting matrix multiplication (AB ≠ BA in general) or forgetting to negate off-diagonal signs in A⁻¹.',
        'Using k·det(A) instead of kⁿ·det(A) when a matrix is scaled by constant k.',
      ],
    },
  },
  {
    match: /euclidean|circle.*chord|polygon|angle/i,
    playbook: {
      formulas: [
        '**Polygon Interior Angle Sum:** (n − 2) × 180°; Each exterior angle of regular n-gon = 360° / n',
        '**Circle Theorems:** Angle at centre = 2 × angle at circumference; Angles in the same segment are equal; Angle in semicircle = 90°',
        '**Cyclic Quadrilateral:** Opposite angles sum to 180°; Exterior angle equals interior opposite angle',
        '**Alternate Segment & Chords:** Angle between tangent and chord = angle in alternate segment; PA·PB = PC·PD',
      ],
      gradualSteps: {
        foundation: 'Identify parallel lines (alternate Z-angles, corresponding F-angles, allied C-angles summing to 180°) and isosceles triangles formed by two equal circle radii.',
        intermediate: 'Trace which arc subtends each inscribed and central angle. Look for tangent-radius right angles (90°) and cyclic quadrilaterals whose four vertices touch the circle.',
        advanced: 'Combine tangent-chord (alternate segment) theorem with triangle angle sums (180°) in multi-step circle diagrams, and double-check whether the question asks for an obtuse/reflex angle rather than an acute one.',
      },
      commonTraps: [
        'Applying cyclic quadrilateral opposite-angle rule when one vertex lies at the centre instead of on the circumference.',
        'Confusing exterior angle with interior angle of a regular polygon.',
      ],
    },
  },
  {
    match: /mensuration|area|volume|sector|frustum/i,
    playbook: {
      formulas: [
        '**Arc & Sector:** Arc length = (θ/360°) × 2πr; Sector area = (θ/360°) × πr²',
        '**Cone & Cylinder:** V_cyl = πr²h, CSA_cyl = 2πrh; V_cone = (1/3)πr²h, CSA_cone = πrl (l² = r² + h²)',
        '**Sphere & Hemisphere:** V_sphere = (4/3)πr³, TSA_sphere = 4πr²; TSA_closed_hemisphere = 3πr²',
        '**Similar Solids Scale k:** Area ratio = k², Volume ratio = k³',
      ],
      gradualSteps: {
        foundation: 'Convert all lengths to the same unit (cm or m) and distinguish radius r from diameter d = 2r before substituting.',
        intermediate: 'When a sector of radius R and angle θ is folded into a cone, the cone slant height is l = R and base circumference 2πr equals the sector arc length (θ/360°)·2πR.',
        advanced: 'For frustums of cones or pyramids, use similar triangles (r/R = h_top/H_total) and subtract top volume from whole cone volume. Keep π unexpanded until the final step in case π cancels.',
      },
      commonTraps: [
        'Using diameter instead of radius, or vertical height h instead of slant height l in πrl.',
        'Forgetting the flat circular base (πr²) in the total surface area of a closed hemisphere (3πr² vs 2πr²).',
      ],
    },
  },
  {
    match: /loci|locus/i,
    playbook: {
      formulas: [
        '**Fixed Distance from Point A:** Circle centred at A with radius r',
        '**Equidistant from Two Points A, B:** Perpendicular bisector of segment AB',
        '**Equidistant from Two Intersecting Lines:** Pair of angle bisectors of the angles between the lines',
        '**Fixed Distance from Line L:** Pair of lines parallel to L at perpendicular distance d on both sides',
      ],
      gradualSteps: {
        foundation: 'Read whether the constraint references a single point, two points, a line, or two intersecting lines.',
        intermediate: 'Translate the geometric condition into an algebraic distance equation using √((x − x₁)² + (y − y₁)²) = r or PA² = PB².',
        advanced: 'When combining two locus conditions ("inside the circle AND closer to A than B"), find the intersection region satisfying both inequalities simultaneously.',
      },
      commonTraps: [
        'Confusing equidistant from two points (perpendicular bisector) with equidistant from two lines (angle bisector).',
      ],
    },
  },
  {
    match: /coordinate\s*geometry|straight\s*line|circle/i,
    playbook: {
      formulas: [
        '**Distance & Midpoint:** d = √((x₂ − x₁)² + (y₂ − y₁)²); M = ((x₁ + x₂)/2, (y₁ + y₂)/2)',
        '**Gradient & Lines:** m = (y₂ − y₁)/(x₂ − x₁); Parallel: m₁ = m₂; Perpendicular: m₁·m₂ = −1',
        '**Internal Division (m : n):** ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n))',
        '**Circle Equation:** x² + y² + 2gx + 2fy + c = 0 has centre (−g, −f) and radius r = √(g² + f² − c)',
      ],
      gradualSteps: {
        foundation: 'Compute gradient m from two points, or rearrange Ax + By + C = 0 into y = mx + c to read gradient m = −A/B and y-intercept.',
        intermediate: 'For a perpendicular bisector, find BOTH the midpoint of AB and the negative reciprocal gradient −1/m_AB, then apply y − y₀ = m_⊥(x − x₀).',
        advanced: 'To extract a circle’s centre and radius, first divide the equation by the coefficient of x² if it is not 1, halve the coefficients of x and y and negate them for (−g, −f), then compute r = √(g² + f² − c).',
      },
      commonTraps: [
        'Forgetting to divide through by coefficient a when circle equation starts with ax² + ay² + …',
        'Negating the sign incorrectly when reading centre (−g, −f) from 2gx and 2fy.',
      ],
    },
  },
  {
    match: /trigonometr|bearing|elevation/i,
    playbook: {
      formulas: [
        '**Special Angles:** sin 30° = cos 60° = 1/2; sin 45° = cos 45° = √2/2; sin 60° = cos 30° = √3/2; tan 60° = √3',
        '**Pythagorean Identity:** sin²θ + cos²θ = 1; tan θ = sin θ / cos θ',
        '**Sine & Cosine Rules:** a/sin A = b/sin B = c/sin C; a² = b² + c² − 2bc cos A',
        '**Area of Triangle:** Area = ½ ab sin C',
      ],
      gradualSteps: {
        foundation: 'Sketch a right-angled triangle or CAST quadrant diagram immediately; convert 3-figure bearings clockwise from North into interior triangle angles.',
        intermediate: 'Use Pythagorean triples (3-4-5, 5-12-13, 8-15-17, 7-24-25) when one trig ratio is given, and check quadrant signs (CAST) for obtuse or reflex angles.',
        advanced: 'Apply the Sine Rule when given two angles and one side (or two sides and an opposite angle), and apply the Cosine Rule when given two sides with the included angle (SAS) or all three sides (SSS).',
      },
      commonTraps: [
        'Measuring bearings counterclockwise instead of clockwise from due North.',
        'Using the wrong sign for cos θ in the second quadrant (90° < θ < 180°, where cos θ is negative).',
      ],
    },
  },
  {
    match: /application.*differentiation|maxima|minima|rate\s*of\s*change/i,
    playbook: {
      formulas: [
        '**Stationary / Turning Points:** Set dy/dx = 0; Minimum if d²y/dx² > 0, Maximum if d²y/dx² < 0',
        '**Tangent & Normal:** Tangent slope m = dy/dx at x₀; Normal slope m_N = −1/m',
        '**Connected Rates (Chain Rule):** dV/dt = (dV/dr)·(dr/dt); dA/dt = (dA/dr)·(dr/dt)',
        '**Kinematics:** Velocity v = ds/dt, Acceleration a = dv/dt = d²s/dt²',
      ],
      gradualSteps: {
        foundation: 'Differentiate the equation first and substitute the given x or t value to find the instantaneous rate of change or tangent gradient.',
        intermediate: 'For maxima/minima word problems (e.g., max area of a rectangle with fixed perimeter), write a single-variable function A(x) using the constraint, set dA/dx = 0, and solve for x.',
        advanced: 'Confirm maximum vs minimum using d²y/dx², and remember to evaluate the actual maximum/minimum value y (or area/volume) rather than stopping at x if the question asks for the extreme value.',
      },
      commonTraps: [
        'Returning x instead of the maximum value y, or forgetting the negative reciprocal −1/m for a normal line.',
        'Confusing instantaneous rest (v = ds/dt = 0) with zero acceleration (a = dv/dt = 0).',
      ],
    },
  },
  {
    match: /differentiation/i,
    playbook: {
      formulas: [
        '**Power Rule:** d/dx(axⁿ) = n·a·xⁿ⁻¹; constant differentiates to 0',
        '**Chain Rule:** d/dx[(ax + b)ⁿ] = a·n(ax + b)ⁿ⁻¹',
        '**Product & Quotient:** (uv)′ = u·v′ + v·u′; (u/v)′ = (v·u′ − u·v′) / v²',
        '**Trig Derivatives:** d/dx(sin ax) = a cos ax; d/dx(cos ax) = −a sin ax',
      ],
      gradualSteps: {
        foundation: 'Rewrite roots and fractions as negative or fractional powers first (e.g., 1/x² = x⁻², √x = x^(1/2)) before applying the power rule.',
        intermediate: 'For composite brackets or products/quotients, identify outer and inner functions cleanly (u and v) and apply Chain, Product, or Quotient Rule without rushing signs.',
        advanced: 'For implicit or higher-order derivatives, differentiate term-by-term with respect to x (multiplying y-terms by dy/dx) and collect dy/dx on one side.',
      },
      commonTraps: [
        'Forgetting the inner derivative multiplier a in d/dx(sin ax) = a cos ax or Chain Rule.',
        'Swapping the subtraction order in the Quotient Rule numerator: it MUST be v·u′ − u·v′.',
      ],
    },
  },
  {
    match: /integration/i,
    playbook: {
      formulas: [
        '**Power Integration:** ∫ xⁿ dx = xⁿ⁺¹ / (n + 1) + C (for n ≠ −1)',
        '**Linear Substitution:** ∫ (ax + b)ⁿ dx = (ax + b)ⁿ⁺¹ / [a(n + 1)] + C',
        '**Trig Integrals:** ∫ sin(ax) dx = −(1/a) cos(ax) + C; ∫ cos(ax) dx = (1/a) sin(ax) + C',
        '**Definite Integral & Area:** ∫ₐᵇ f(x) dx = F(b) − F(a); Area between y₁ and y₂ = ∫ₐᵇ (y_top − y_bottom) dx',
      ],
      gradualSteps: {
        foundation: 'Expand simple products or rewrite terms as xⁿ first, increase every exponent by 1, and divide each term by its new exponent.',
        intermediate: 'To recover a curve y = f(x) from dy/dx and a point (x₀, y₀), integrate with + C, then substitute (x₀, y₀) to solve for the constant C.',
        advanced: 'For area bounded by a curve and the x-axis (or between two curves), solve y_top = y_bottom to find intersection limits a and b if not explicitly given, then evaluate F(b) − F(a).',
      },
      commonTraps: [
        'Dividing by the old exponent instead of the new exponent (n + 1), or forgetting the inner factor 1/a in ∫(ax + b)ⁿ dx.',
        'Omitting the constant of integration + C when finding a curve equation from dy/dx.',
      ],
    },
  },
  {
    match: /representation\s*of\s*data|pie\s*chart|histogram/i,
    playbook: {
      formulas: [
        '**Pie Chart Sector Angle:** θ = (Category Frequency / Total Frequency) × 360°',
        '**Category Value from Angle:** Value = (θ / 360°) × Total Value',
        '**Histogram Frequency Density:** Frequency Density = Class Frequency / Class Width',
      ],
      gradualSteps: {
        foundation: 'Sum all frequencies to confirm total N, then express each category as a fraction of N.',
        intermediate: 'Multiply (f / N) by 360° for pie sectors or 100% for percentages. When one sector angle and its value are given, find the unit rate (Value ÷ θ) and scale by 360° for the grand total.',
        advanced: 'When histogram class intervals have unequal widths, plot Frequency Density = frequency / class width on the vertical axis so bar areas represent frequencies.',
      },
      commonTraps: [
        'Dividing by 100° instead of 360° in pie chart sector conversions.',
      ],
    },
  },
  {
    match: /location|mean|median|mode|cumulative/i,
    playbook: {
      formulas: [
        '**Grouped Mean:** x̄ = Σ(f·x) / Σf (using class midpoints x)',
        '**Total Sum Bridge:** Σx = n · x̄ (essential when combining groups or replacing one item)',
        '**Grouped Median:** L + [((N/2 − cf_prev) / f_m) × c]',
        '**Grouped Mode:** L + [(d₁ / (d₁ + d₂)) × c]',
      ],
      gradualSteps: {
        foundation: 'For ungrouped median, ALWAYS sort the values in ascending order first; pick the middle term (if N is odd) or average the two middle terms (if N is even).',
        intermediate: 'For mean problems with missing frequency k or combined classes, write Σ(f·x) = x̄·Σf and solve the linear equation cleanly.',
        advanced: 'For grouped median or quartiles on an ogive/table, locate the class containing N/2 (or N/4, 3N/4), read its true lower class boundary L, cumulative frequency before that class cf_prev, class frequency f_m, and class width c.',
      },
      commonTraps: [
        'Computing median before sorting ungrouped numbers in ascending order.',
        'Using class limit instead of true class boundary L (e.g., 19.5 vs 20) in grouped median/mode.',
      ],
    },
  },
  {
    match: /dispersion|variance|standard\s*deviation|range/i,
    playbook: {
      formulas: [
        '**Range & Interquartile Range:** Range = Max − Min; IQR = Q₃ − Q₁; Semi-IQR = (Q₃ − Q₁)/2',
        '**Mean Deviation:** MD = Σ|x − x̄| / N (or Σf|x − x̄| / Σf)',
        '**Variance:** σ² = Σ(x − x̄)² / N = (Σx² / N) − x̄²',
        '**Standard Deviation:** σ = √(Variance)',
      ],
      gradualSteps: {
        foundation: 'Compute the arithmetic mean x̄ first, then list every deviation (x − x̄).',
        intermediate: 'Take absolute deviations |x − x̄| for Mean Deviation, OR square every deviation (x − x̄)² for Variance so negatives turn positive.',
        advanced: 'When every data point is multiplied by k and shifted by c (y = kx + c), Mean scales and shifts (ȳ = kx̄ + c), while Range and Standard Deviation ONLY scale by |k| (σ_y = |k|σ_x) and Variance scales by k².',
      },
      commonTraps: [
        'Forgetting to take the square root of Variance when the question asks for Standard Deviation.',
        'Adding a constant shift c to Standard Deviation (shifting all scores by +5 leaves spread unchanged!).',
      ],
    },
  },
  {
    match: /permutation|combination/i,
    playbook: {
      formulas: [
        '**Permutations (Order Matters):** ⁿP_r = n! / (n − r)!',
        '**Repeated Objects:** n! / (p! · q! · …)',
        '**Circular Arrangements:** (n − 1)! ways (or (n − 1)!/2 for reversible necklaces)',
        '**Combinations (Order Doesn’t Matter):** ⁿC_r = n! / [r!(n − r)!]',
      ],
      gradualSteps: {
        foundation: 'Decide immediately whether order matters: arrangements, digits, rankings, and codes use Permutations; committees, teams, and handshakes use Combinations.',
        intermediate: 'For "must sit together" blocks, tie those items as 1 unit, permute all units, then multiply by internal permutations inside the tied block.',
        advanced: 'For "never together" or "at least one" problems, subtract forbidden/complementary cases from total unrestricted ways, or place unrestricted items first to create gaps for separated items.',
      },
      commonTraps: [
        'Using ⁿC_r instead of ⁿP_r when forming ordered codes/digits or seating arrangements.',
        'Forgetting to divide by factorials of repeated letters (e.g., MISSISSIPPI, BANANA).',
      ],
    },
  },
  {
    match: /probability/i,
    playbook: {
      formulas: [
        '**Basic Probability:** P(E) = n(E) / n(S), with 0 ≤ P(E) ≤ 1 and P(E′) = 1 − P(E)',
        '**Addition Law:** P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
        '**Independent Events:** P(A ∩ B) = P(A) × P(B)',
        '**Conditional / Without Replacement:** P(A ∩ B) = P(A) × P(B | A) (reduce both numerator & denominator after first pick)',
      ],
      gradualSteps: {
        foundation: 'Count total equally likely outcomes n(S) (e.g., 2 dice ⇒ 6 × 6 = 36 outcomes; 3 coins ⇒ 2³ = 8 outcomes) and favorable outcomes n(E).',
        intermediate: 'Break compound events into mutually exclusive branches ("First red & second blue OR first blue & second red"): multiply along branches, then add across branches.',
        advanced: 'For "at least one" probabilities across multiple draws or independent trials, use the complement shortcut P(at least 1) = 1 − P(none).',
      },
      commonTraps: [
        'Forgetting to subtract 1 from BOTH remaining items and total items on the second draw without replacement.',
        'Omitting P(A ∩ B) when two events are NOT mutually exclusive in P(A or B).',
      ],
    },
  },
];

const DEFAULT_MATH_PLAYBOOK: MathPlaybook = {
  formulas: [
    '**Structural Simplification:** Factorize and cancel common algebraic factors before numerical evaluation',
    '**Equation Balance:** Maintain domain constraints (no division by zero; log arguments > 0; even roots ≥ 0)',
    '**Verification:** Substitute the solved value back into the original equation to confirm left-hand side equals right-hand side',
  ],
  gradualSteps: {
    foundation: 'List the given quantities, target unknown, and relevant governing formula clearly.',
    intermediate: 'Transform the expression step-by-step using algebraic identities, expansions, or cancellations before arithmetic.',
    advanced: 'Solve the reduced equation, check for extraneous or out-of-domain roots, and confirm units/signs.',
  },
  commonTraps: [
    'Dropping negative signs when expanding brackets or transposing terms across an equals sign.',
    'Stopping at an intermediate variable instead of evaluating the final quantity requested.',
  ],
};

export function getMathPlaybook(topicTitle: string): MathPlaybook {
  for (const entry of MATH_PLAYBOOKS) {
    if (entry.match.test(topicTitle)) {
      return entry.playbook;
    }
  }
  return DEFAULT_MATH_PLAYBOOK;
}
