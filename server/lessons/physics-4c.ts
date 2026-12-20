import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_4C: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-77': {
    title: 'Image Formation by Plane, Concave & Convex Mirrors',
    outline: '1/u + 1/v = 1/f, ray positions, Real is Positive sign rule',
    body: `**1. The Mirror Equation & Real-is-Positive Sign Convention**
All curved-mirror calculations obey two simple equations:
**1/u + 1/v = 1/f**   and   **m = v/u = h_i / h_o**
Using the **Real-is-Positive Convention** (standard in WAEC/JAMB textbooks):
• **Object distance u:** **POSITIVE (+)** for any real object.
• **Image distance v:** **POSITIVE (+)** for a **real image** (in front of mirror, caught on a screen, inverted); **NEGATIVE (−)** for a **virtual image** (behind mirror, erect).
• **Focal length f:** **POSITIVE (+)** for a **concave (converging) mirror**; **NEGATIVE (−)** for a **convex (diverging) mirror**!

**2. Complete Concave Mirror Image Table (Memorise Every Row!)**
• **u = ∞ (very distant object):** Image at **F** — real, inverted, point-sized (diminished).
• **u > C (beyond 2f):** Image **between F and C** — real, inverted, **diminished** (camera/eye analogue).
• **u = C (at 2f):** Image **at C (2f)** — real, inverted, **same size** (m = 1).
• **F < u < C (between f and 2f):** Image **beyond C** — real, inverted, **magnified** (projector analogue).
• **u = F (at f):** Image at **∞** — parallel outgoing beam (headlight/torch!).
• **u < F (between F and pole P):** Image **behind mirror** — **VIRTUAL, ERECT, MAGNIFIED** (dentist / shaving mirror!).

**3. Convex Mirror & Plane Mirror Image Rules**
• **Convex Mirror:** Regardless of where the object sits, the image is **ALWAYS behind the mirror (virtual), erect, diminished, and located between P and F**!
• **Plane Mirror:** Same effect as setting **f = ∞** → **1/u + 1/v = 0 → v = −u** (virtual, erect, same size, **m = 1**, laterally inverted).

**4. Three Standard Rays for Accurate Ray Diagrams**
1. Ray **parallel to principal axis** → reflects through **F** (or appears to come from **F**).
2. Ray **through F** → reflects **parallel to principal axis**.
3. Ray **through C** → strikes mirror perpendicularly (**i = 0°**) and reflects **straight back along its own path**!

**Worked Example 1 — Convex Mirror Position & Magnification**
*Problem:* An object **6.0 cm** tall stands **30 cm** in front of a **convex mirror** of focal length **15 cm**. Find (a) the image position, (b) the magnification, (c) the image height, and (d) the nature of the image.
*Solution:*
1. Sign rule: **u = +30 cm**; convex mirror → **f = −15 cm**.
2. **(a)** 1/v = 1/f − 1/u = (−1/15) − (1/30) = (−2 − 1)/30 = −3/30 = −1/10 → **v = −10 cm** (10 cm **behind** mirror!).
3. **(b)** Linear magnification **m = |v| / u = 10 ÷ 30 = 1/3 (0.33)**.
4. **(c)** Image height **h_i = m × h_o = (1/3) × 6.0 = 2.0 cm**.
5. **(d)** Nature: **Virtual, erect, and diminished**.

**Worked Example 2 — Concave Mirror Real Image**
*Problem:* A real inverted image **3 times** the size of an object is formed **60 cm** in front of a **concave mirror**. Calculate (a) the object distance **u** and (b) the focal length **f**.
*Solution:*
1. **(a)** Real image → **v = +60 cm**, **m = v/u = 3** → u = 60 ÷ 3 = **+20 cm**.
2. **(b)** 1/f = 1/u + 1/v = 1/20 + 1/60 = 4/60 = 1/15 → **f = +15 cm** (radius of curvature R = 30 cm!).`,
    traps: [
      'Always assign **NEGATIVE f** to a **convex mirror** (and concave lens!) in the Real-is-Positive convention!',
      'Wait before dividing fractions: **1/f = 1/u + 1/v** gives **1/v**, NOT **v** — always invert at the end!',
      'A **real image** produced by a single mirror/lens is **always inverted**; a **virtual image** is **always upright**.',
      'An object at **u = 2f (at C)** is the unique real-image position where **object size = image size (m = 1)**!',
    ],
  },

  'syl-ibass-physics-78': {
    title: 'Linear & Angular Magnification',
    outline: 'm = v/u, m = (v−f)/f, angular M = θ_i / θ_o, simple magnifier',
    body: `**1. Linear (Lateral) Magnification (m)**
**Linear magnification** compares the physical **size** (height) of the image with that of the object (dimensionless — **NO unit!**):
**m = h_i ÷ h_o = v ÷ u**.
Combining with **1/u + 1/v = 1/f** yields two super-fast JAMB shortcut formulas:
• **Multiplying by v:** **v/u + 1 = v/f → m = (v / f) − 1 = (v − f) / f**.
• **Multiplying by u:** **1 + u/v = u/f → m = f / (u − f)**.
Interpret **m**: **m > 1** = magnified | **m = 1** = same size | **m < 1** = diminished.

**2. Angular Magnification (Magnifying Power, M)**
Why does holding a small coin closer to your eye make it look bigger? Because what determines apparent size is the **angle (θ) the object subtends at your eye**!
**Angular Magnification (M) = Angle subtended at the eye by the FINAL image (θ_i) ÷ Angle subtended at the unaided eye by the object placed at the near point D = 25 cm (θ_o)**.
*(D = **25 cm** is the **least distance of distinct vision** for a normal adult eye!)*

**3. Angular Magnification Formulas for Classic Instruments**
• **Simple Microscope (Magnifying Glass — single convex lens of focal length f):**
  – **Image formed at near point (D = 25 cm — maximum magnification, slightly strained eye):** **M = 1 + (D / f)**.
  – **Image formed at infinity (normal adjustment — relaxed eye!):** **M = D / f**.
  *(Shorter focal length **f** gives **GREATER** magnifying power!)*
• **Astronomical Telescope (normal adjustment, final image at ∞):**
  **M = f_objective ÷ f_eyepiece = f_o / f_e**.
  Distance between lenses (**tube length**) = **f_o + f_e**!

**Worked Example 1 — Linear Magnification Shortcut**
*Problem:* A converging lens of focal length **10 cm** forms a real image on a screen placed **30 cm** from the lens. Calculate (a) the linear magnification **m** and (b) the object distance **u**.
*Solution:*
1. **(a)** Using **m = (v / f) − 1**: m = (30 ÷ 10) − 1 = 3 − 1 = **2.0**.
2. **(b)** Since m = v / u → u = v / m = 30 ÷ 2.0 = **15.0 cm**. *(Check: 1/15 + 1/30 = 3/30 = 1/10!)*

**Worked Example 2 — Simple Magnifying Glass Power**
*Problem:* A jeweller uses a convex lens of focal length **5.0 cm** as a simple magnifier (**D = 25 cm**). Calculate its angular magnification when the final virtual image is viewed (a) at the near point (**25 cm**) and (b) at **infinity** (relaxed eye).
*Solution:*
1. **(a) Near point:** M = 1 + (D / f) = 1 + (25 ÷ 5.0) = 1 + 5 = **6×**.
2. **(b) Relaxed eye (∞):** M = D / f = 25 ÷ 5.0 = **5×**.`,
    traps: [
      'If a **virtual magnified image** is asked for (e.g. "m = 3, virtual"), **v is NEGATIVE (−3u)** — check signs carefully in **1/u + 1/v = 1/f**!',
      'Memorise **D = 25 cm** as the standard **near point** of the normal human eye.',
      'For a **simple magnifier**, use a **SHORT focal length** lens (**M = 1 + D/f**); for a **telescope objective**, use a **LONG focal length** lens (**M = f_o / f_e**)!',
    ],
  },

  'syl-ibass-physics-79': {
    title: 'Refraction, Snell’s Law, Total Internal Reflection & Lenses',
    outline: 'n = sin i/sin r = c/v = real/apparent, critical angle, lenses',
    body: `**1. Refraction & Snell’s Law**
**Refraction** is the bending of a light ray as it passes obliquely from one transparent medium into another of different **optical density**. **Why does it bend?** Because **light changes speed!**
• Entering an **optically denser** medium (air → glass/water): light **slows down**, wavelength **λ shrinks**, **frequency f stays constant**, and the ray bends **TOWARD the normal** (r < i).
• Entering a **less dense** medium (glass → air): light **speeds up**, wavelength grows, ray bends **AWAY from the normal** (r > i).

*Snell’s Law:* The ratio of the sine of the angle of incidence to the sine of the angle of refraction is a constant called the **refractive index (n)** (dimensionless — **NO unit!**):
**n = sin i ÷ sin r = c ÷ v_medium = λ_air ÷ λ_medium = Real Depth ÷ Apparent Depth**.
And the **apparent upward shift** (why a swimming pool looks shallower and a stick looks bent!) is:
**Shift = Real Depth − Apparent Depth = Real Depth × (1 − 1/n)**.

**2. Critical Angle & Total Internal Reflection (TIR)**
When light travels from **optically DENSER → LESS dense** medium (e.g., glass → air), as angle **i** increases, angle **r** reaches **90°** (ray skims along the boundary). That special incidence angle is the **critical angle (c)**:
**sin c = 1 ÷ n** *(glass n = 1.5 → **c ≈ 42°**; water n = 1.33 → **c ≈ 48.6°**; diamond n = 2.42 → **c ≈ 24.4°** — intense sparkle!)*.
**Two mandatory conditions for TIR:**
1. Light must travel from an **optically DENSER medium toward a LESS dense medium**.
2. Angle of incidence must **EXCEED the critical angle (i > c)**.
**Key applications of TIR:** **Optical fibres** (high-speed internet cables & medical endoscopes!), **45°–90°–45° reflecting prisms** (binoculars & submarine periscopes — zero double image!), **highway mirages** (hot air layers near sun-baked Nigerian tarred roads bend skylight upward!), and sparkling cut diamonds!

**3. Thin Lenses & Lens Power**
• **Convex (Converging) Lens:** Thicker in middle (**+f**). Forms real inverted images (camera, projector, eye) or virtual upright magnified image when **u < f** (magnifying glass!).
• **Concave (Diverging) Lens:** Thinner in middle (**−f**). **Always** forms a virtual, erect, diminished image!
• **Lens Formula:** **1/u + 1/v = 1/f** (identical to mirror formula!).
• **Power of a Lens (P):** **P = 1 ÷ f(in metres)** *(SI unit: **dioptre, D** = m⁻¹; **+D** converging, **−D** diverging!)*.

**Worked Example 1 — Real Depth, Apparent Depth & Critical Angle**
*Problem:* A clear river pool is **4.0 m** deep (**n_water = 4/3**). Calculate (a) its apparent depth when viewed straight down, (b) the apparent upward shift of a stone on the riverbed, and (c) the speed of light in water (**c = 3.0 × 10⁸ m/s**).
*Solution:*
1. **(a) Apparent Depth = Real Depth ÷ n** = 4.0 ÷ (4/3) = 4.0 × 3/4 = **3.0 m**.
2. **(b) Upward shift** = 4.0 − 3.0 = **1.0 m**.
3. **(c) v = c ÷ n** = (3.0 × 10⁸) ÷ (4/3) = **2.25 × 10⁸ m/s**.

**Worked Example 2 — Critical Angle & Lens Power**
*Problem:* (a) Find the critical angle of a glass block with **n = 1.50** (**sin 41.8° = 0.667**). (b) Calculate the power of a **diverging lens** of focal length **20 cm**.
*Solution:*
1. **(a)** sin c = 1 ÷ 1.50 = **0.667** → **c ≈ 41.8° (~42°)**.
2. **(b)** Diverging lens → **f = −20 cm = −0.20 m** → **P = 1 ÷ (−0.20) = −5.0 D**!`,
    traps: [
      'Total internal reflection can **NEVER** occur going from **air into glass/water** — ONLY **denser → less dense**!',
      'Always convert focal length **f to METRES** before computing **lens power P = 1/f** (+20 cm = **+5.0 D**, NOT +0.05 D)!',
      'Refractive index **n** has **NO unit** and is always **≥ 1** relative to vacuum/air.',
      'During refraction, **frequency f NEVER changes** — only **speed v** and **wavelength λ** change!',
    ],
  },

  'syl-ibass-physics-80': {
    title: 'Glass Prism & Minimum Deviation Formulas',
    outline: 'A = r₁ + r₂, D = i₁ + i₂ − A, n = sin((A+D_m)/2)/sin(A/2)',
    body: `**1. Path of a Light Ray Through a Triangular Glass Prism**
Unlike a parallel-sided glass block (which merely shifts a ray sideways parallel to itself), a **triangular glass prism** has two refracting faces inclined at the **refracting angle (apex angle, A)**. A ray entering at angle of incidence **i₁** refracts at **r₁** inside the glass, hits the second face at **r₂**, and emerges into air at angle **i₂**, bent permanently toward the thicker **base** of the prism!
Two fundamental geometry equations hold for **every** ray path:
1. **A = r₁ + r₂** *(sum of the two internal angles equals apex angle A!)*
2. **Deviation D = (i₁ + i₂) − A** *(total angle turned between original incident ray and emergent ray!)*.

**2. Minimum Deviation (D_m) & Classic JAMB Formula**
As you slowly rotate the prism and vary **i₁**, the deviation **D** first **decreases**, passes through a unique lowest value called the **angle of minimum deviation (D_m)**, and then **increases** again (a U-shaped graph of D vs i!).
At **minimum deviation (D_m)**, the ray passes **perfectly symmetrically** through the prism (**parallel to the base** of an isosceles/equilateral prism!):
• **i₁ = i₂ = i**   and   **r₁ = r₂ = r**.
Substituting into equations (1) and (2): **r = A / 2** and **i = (A + D_m) / 2**.
Applying Snell’s law (**n = sin i ÷ sin r**) produces the celebrated **prism refractive index formula**:
**n = sin [(A + D_m) / 2] ÷ sin (A / 2)**.

**3. Thin-Prism Approximation**
For a very **thin prism** with small apex angle **A** (typically < 10°), **sin θ ≈ θ** (in radians), giving the linear shortcut:
**D ≈ (n − 1) × A**. *(Explains why violet light, with larger **n**, deviates more than red light in dispersion!)*

**4. Equilateral Prism Note**
In exam questions, the phrase **"equilateral glass prism"** silently gives you **A = 60°** (since all three angles of an equilateral triangle equal 60°)!

**Worked Example 1 — Finding Refractive Index of an Equilateral Prism**
*Problem:* An equilateral triangular glass prism (**A = 60°**) produces a minimum deviation **D_m = 30°** for a beam of monochromatic light. Calculate the refractive index **n** of the glass. (**sin 45° = 0.7071, sin 30° = 0.5**)
*Solution:*
1. Compute half-angles: **(A + D_m) / 2 = (60° + 30°) / 2 = 45°**; **A / 2 = 60° / 2 = 30°**.
2. **n = sin 45° ÷ sin 30° = 0.7071 ÷ 0.5 = √2 ≈ 1.414**.

**Worked Example 2 — Finding Deviation & Thin Prism**
*Problem:* (a) A ray enters a **60°** prism at **i₁ = 45°** and emerges at **i₂ = 55°**. Find the total deviation **D**. (b) A thin prism of angle **8°** is made of glass with **n = 1.50**. Estimate the deviation **D**.
*Solution:*
1. **(a) D = (i₁ + i₂) − A** = (45° + 55°) − 60° = 100° − 60° = **40°**.
2. **(b) D ≈ (n − 1) A** = (1.50 − 1) × 8° = 0.50 × 8° = **4.0°**.`,
    traps: [
      'When a question mentions an **equilateral prism**, **A = 60°** automatically — don’t search for A in the problem!',
      'At **minimum deviation**, the ray inside the prism runs **parallel to the base** (**i₁ = i₂** and **r₁ = r₂ = A/2**).',
      'Watch calculator/trig order: divide **(A + D_m) by 2** *before* taking **sine** — **sin[(A+D_m)/2] ≠ ½ sin(A+D_m)**!',
    ],
  },

  'syl-ibass-physics-81': {
    title: 'Optical Instruments (Camera, Eye, Microscope & Telescope)',
    outline: 'Camera vs eye, compound microscope, telescope, projector',
    body: `**1. Comparing the Human Eye & Photographic Camera**
Both devices form a **real, inverted, diminished image** on a light-sensitive back surface! Every part has a direct biological counterpart:
• **Lens (Convex):** Eye **crystalline lens** ↔ Camera **glass convex lens**.
• **Light-Sensitive Screen:** Eye **retina** (rods for dim light, cones for colour!) ↔ Camera **film / CMOS digital sensor**.
• **Light Control:** Eye **iris & pupil** ↔ Camera **diaphragm & aperture**.
• **Exposure Gate:** Eye **eyelid** ↔ Camera **shutter**.
• **Black Light-Tight Wall:** Eye **choroid coat** (absorbs stray light!) ↔ Camera **matte-black inner box**.
• **KEY DIFFERENCE — Focusing (Accommodation):**
  – **Human Eye:** Keeps lens-to-retina distance **fixed** and **changes the curvature/focal length of the lens** via **ciliary muscles** (bulges thicker for near objects, flattens thinner for distant objects!).
  – **Camera:** Keeps glass lens **focal length fixed** and **moves the lens closer to or farther from the film/sensor**!

**2. Common Eye Defects & Corrective Lenses**
• **Short-Sightedness (Myopia):** Eyeball too **long** or lens too strong → distant rays focus **IN FRONT of the retina**! **Correction:** **Concave (diverging) lens**.
• **Long-Sightedness (Hypermetropia):** Eyeball too **short** or lens too weak → near rays focus **BEHIND the retina**! **Correction:** **Convex (converging) lens**.
• **Presbyopia:** Ageing eye loses ciliary elasticity → **bifocal** or convex reading glasses.
• **Astigmatism:** Uneven cornea curvature (blurry in one direction) → **cylindrical lens**.

**3. Multi-Lens Optical Instruments**
• **Slide / Cinema Projector:** Uses a **concave mirror + condenser lens** to brighten the slide strongly, placed **between F and 2F** of a convex projection lens → forms a **real, inverted, hugely magnified** image on the screen *(so load slides **upside down**!)*.
• **Compound Microscope:** Uses **two convex lenses** — a **very short-focus objective (f_o)** places the object just beyond F_o to form a real magnified intermediate image, which the **short-focus eyepiece (f_e)** magnifies further into a **final VIRTUAL, INVERTED, hugely magnified image**! *(Here **f_o < f_e**!)*
• **Astronomical (Refracting) Telescope:** Uses a **long-focus, wide-aperture objective (f_o)** (gathers maximum starlight!) + a **short-focus eyepiece (f_e)**.
  – In **normal adjustment** (relaxed eye, final image at ∞): **M = f_o / f_e**, and **lens separation (tube length) = f_o + f_e**! Final image is **inverted** (fine for stars; add an erecting lens to build a **terrestrial telescope**!).

**Worked Example 1 — Astronomical Telescope Design**
*Problem:* An astronomical telescope in normal adjustment uses an objective lens of focal length **80 cm** and an eyepiece of focal length **4.0 cm**. Calculate (a) its angular magnification and (b) the distance between the two lenses.
*Solution:*
1. **(a) M = f_o ÷ f_e** = 80 ÷ 4.0 = **20×**.
2. **(b) Tube length = f_o + f_e** = 80 + 4.0 = **84 cm**.

**Worked Example 2 — Correcting Short-Sightedness (Myopia)**
*Problem:* A short-sighted student can see clearly only up to a **far point of 50 cm**. What type and power of lens lets her see distant stars (**u = ∞**) clearly?
*Solution:*
1. Lens must form a **virtual image at her far point (v = −50 cm = −0.50 m)** of an object at **u = ∞**.
2. 1/f = 1/∞ + 1/(−0.50) = −2.0 → **f = −0.50 m** → **P = −2.0 D** (**concave / diverging lens**)!`,
    traps: [
      'The **human eye** focuses by **changing lens focal length** (ciliary muscles); a **camera** focuses by **changing lens-to-film distance**!',
      '**Myopia (short sight)** focuses **in front** of retina → fix with **CONCAVE (diverging)** lens; **Hypermetropia (long sight)** focuses **behind** → fix with **CONVEX (converging)** lens!',
      'In a **compound microscope**, **f_o < f_e** (both short!); in an **astronomical telescope**, **f_o >> f_e** (long objective!).',
      'Always load a **slide projector** slide **upside down** because a convex lens forms a **real inverted** image!',
    ],
  },
};
