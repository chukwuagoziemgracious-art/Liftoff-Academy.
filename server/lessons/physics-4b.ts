import type { AuthoredLesson } from './types.ts';

export const PHYSICS_PART_4B: Record<string, AuthoredLesson> = {
  'syl-ibass-physics-73': {
    title: 'Sources of Light & Luminous Bodies',
    outline: 'Luminous vs non-luminous, opaque/translucent/transparent, rays',
    body: `**1. Nature of Light**
Light is the narrow band of **electromagnetic waves** detectable by the human eye (wavelength roughly **400 nm violet to 700 nm red**). It travels through a vacuum at the universal speed limit **c = 3.0 × 10⁸ m/s** and enables us to see objects when light enters our eyes.

**2. Luminous vs Non-Luminous Bodies**
• **Luminous Objects:** Produce and emit **their own light energy** (from nuclear fusion, high temperature, chemical reactions, or electricity).
  – *Natural luminous sources:* **Sun**, **stars**, **lightning**, **fireflies**, **glow-worms**, some deep-sea fish (**bioluminescence**!).
  – *Artificial luminous sources:* **Burning candle**, **kerosene lamp**, **electric filament bulb**, **LED lamp**, **fluorescent tube**, **television screen**.
• **Non-Luminous Objects:** Emit **no light of their own**. They are visible **only because they reflect or scatter light** falling on them from a luminous source!
  – *Examples:* **The Moon**, **planets (Mars, Venus, Jupiter)**, **mirrors**, **books**, **walls**, **human faces**. *(Put a book inside a completely sealed dark room with zero light source and you cannot see it!)*

**3. Transparent, Translucent & Opaque Materials**
Materials interact with incident light in three distinct ways:
• **Transparent:** Transmit light rays **regularly and cleanly**, allowing objects behind them to be seen sharply. Examples: **air, clear glass, pure water, clean Perspex, vacuum**.
• **Translucent:** Allow *some* light to pass through, **scattering it in many directions**, so objects behind appear blurred or milky (no sharp image!). Examples: **frosted bathroom glass, oiled paper, tracing paper, thin cloth, mist/fog**.
• **Opaque:** **Completely block** light from passing through (absorb or reflect all incident rays) and therefore **cast dark shadows**. Examples: **wood, brick, concrete walls, metals, thick cardboard, human body**.

**4. Rays & Beams of Light**
A **light ray** is an imaginary straight line with an arrowhead showing the **path and direction** of light travel. A bundle of rays forms a **beam of light** — three types:
• **Parallel Beam:** Rays travel strictly parallel without meeting or spreading (e.g., **sunlight reaching Earth**, car **headlight** / searchlight beam).
• **Convergent Beam:** Rays come together and **meet at a single focal point** (e.g., sunlight focused through a **convex magnifying glass** to ignite paper).
• **Divergent Beam:** Rays spread outward continuously from a point source (e.g., light radiating from a **burning candle, bare bulb, or bicycle torch**).

**Worked Example 1 — Classifying Everyday Objects**
*Problem:* Classify each of the following as **luminous** or **non-luminous**: (a) the Moon, (b) a distant star, (c) a switched-on LED torch, (d) Venus shining brightly at dawn.
*Solution:*
1. **(a) Moon — Non-luminous** (only reflects sunlight!).
2. **(b) Distant star — Luminous** (generates its own light via nuclear fusion).
3. **(c) Switched-on LED torch — Luminous** (converts electrical energy into light).
4. **(d) Venus — Non-luminous** (a planet reflecting sunlight).

**Worked Example 2 — Explaining Visibility of Frosted Glass**
*Problem:* Why can sunlight brighten a bathroom through a **frosted glass window**, yet outsiders cannot clearly see inside?
*Solution:*
1. Frosted glass is **translucent** — its rough surface transmits light while **scattering rays randomly**, preventing sharp image formation.`,
    traps: [
      'The **Moon and planets** (like Venus) are **NON-luminous** — they only reflect sunlight!',
      '**Oiled paper, tracing paper, and frosted glass** are **translucent**, NOT transparent!',
      'Sunlight reaching Earth forms an essentially **parallel beam** because the Sun is extraordinarily far away (~1.5 × 10¹¹ m).',
    ],
  },

  'syl-ibass-physics-74': {
    title: 'Rectilinear Propagation, Shadows, Eclipses & Pinhole Camera',
    outline: 'Straight-line travel, umbra/penumbra, eclipses, h_i/h_o = v/u',
    body: `**1. Rectilinear Propagation of Light**
Inside any uniform transparent medium (like still air or clear glass), **light travels in straight lines**. This fundamental principle (demonstrated by lining up **three cardboards with small holes** — light passes through *only* when all three holes are collinear!) explains **shadows, eclipses, and the pinhole camera**.

**2. Shadows: Umbra & Penumbra**
When an opaque object blocks light rays:
• **Point (Very Small) Light Source:** Produces a **sharp, uniformly dark shadow** with crisp edges — **umbra only**.
• **Extended (Broad) Light Source:** Produces a **two-zone shadow**:
  – **Umbra:** Inner region of **total darkness** (receives zero light rays from any part of the source).
  – **Penumbra:** Outer ring of **partial darkness** (receives light from *part* of the source, creating soft fuzzy edges!).

**3. Eclipses (Astronomical Shadows)**
• **Solar Eclipse (Eclipse of the Sun — order: S–M–E):** Occurs at **New Moon** when the **Moon passes directly between the Sun and the Earth**, casting its shadow onto Earth’s surface.
  – Observers inside the **umbra** see a **total solar eclipse** (Sun blocked completely; corona visible!).
  – Observers inside the **penumbra** see a **partial solar eclipse**.
  – When the Moon is farthest from Earth (apogee), its umbra ends short of Earth → observers see a bright ring called an **annular eclipse**!
• **Lunar Eclipse (Eclipse of the Moon — order: S–E–M):** Occurs at **Full Moon** when the **Earth passes directly between the Sun and the Moon**, casting Earth’s huge shadow onto the Moon (lasts longer and visible from half the globe!).

**4. The Pinhole Camera**
A light-tight box with a **tiny pinhole** on one face and a **translucent tracing-paper screen** (or photographic film) on the opposite face. Straight rays from the top of an object travel through the pinhole to the bottom of the screen, producing a **real, inverted (upside-down & left-right reversed), sharp image** with **infinite depth of field** (objects near and far are *all* in focus simultaneously!).
• **Linear Magnification Formula:**
  **m = h_i ÷ h_o = v ÷ u**
  where **h_i** = image height, **h_o** = object height, **v** = length of camera box (pinhole-to-screen distance), and **u** = object distance from pinhole.
• **Effect of Enlarging the Pinhole:** A **wider hole** behaves like many tiny pinholes side by side, letting more light enter → image becomes **BRIGHTER but BLURRED** (overlapping sharp images)! Adding a **converging lens** in front of the wide hole keeps it **both bright AND sharp**!

**Worked Example 1 — Pinhole Camera Image Height**
*Problem:* A man **2.0 m** tall stands **10.0 m** in front of a pinhole camera whose box length is **25 cm (0.25 m)**. Calculate (a) the height of his image on the screen and (b) the magnification.
*Solution:*
1. **(a)** Using **h_i / h_o = v / u**: h_i = h_o × (v / u) = 2.0 × (0.25 ÷ 10.0) = **0.05 m = 5.0 cm**. *(Real and inverted!)*
2. **(b)** Magnification **m = v / u = 0.25 ÷ 10.0 = 0.025** (diminished).

**Worked Example 2 — Moving Closer to the Pinhole**
*Problem:* A **15 cm** candle stands **60 cm** from a **20 cm**-long pinhole camera. What happens to the image height if the candle moves **halfway closer** (to **30 cm**)?
*Solution:*
1. Initially: h_i = 15 × (20 ÷ 60) = **5.0 cm**.
2. At 30 cm: h_i = 15 × (20 ÷ 30) = **10.0 cm** — moving halfway closer **doubles** the image height!`,
    traps: [
      'Solar eclipse = **Sun–Moon–Earth (New Moon)**; Lunar eclipse = **Sun–Earth–Moon (Full Moon)**!',
      'Enlarging a pinhole makes the image **BRIGHTER and BLURRED** — never sharper!',
      'Moving the screen **farther back** (longer box **v**) **enlarges** the image (**dimmer** because light spreads over a bigger area).',
      'Unlike a camera lens, a pinhole camera keeps **near AND far objects simultaneously in focus** (infinite depth of field).',
    ],
  },

  'syl-ibass-physics-75': {
    title: 'Laws of Reflection & Plane Mirror Rules',
    outline: 'i = r, image traits, inclined mirrors n = 360/θ − 1, mirror rotation 2θ',
    body: `**1. The Two Laws of Reflection**
When a ray of light strikes a smooth polished surface (mirror), it bounces back (**regular / specular reflection**). Rough surfaces like paper scatter light randomly (**diffuse / irregular reflection**, which lets us read pages from any angle without glare!). Every reflected ray obeys two exact laws:
1. **First Law:** The **incident ray**, the **reflected ray**, and the **normal** at the point of incidence **all lie in the same plane**.
2. **Second Law:** The **angle of incidence (i) equals the angle of reflection (r)**: **i = r**.
*(Crucial: **i** and **r** are ALWAYS measured from the **NORMAL** — the perpendicular line at 90° to the mirror — **NOT** from the mirror surface itself! If a ray strikes a mirror at **grazing angle 30°** to the surface, then **i = 90° − 30° = 60°**!)*
If a ray strikes **straight along the normal (perpendicularly)**, **i = 0° and r = 0°** — it reflects **straight back along its own path**!

**2. Five Properties of an Image in a Plane Mirror**
1. **Virtual:** Cannot be caught on a screen (rays only *appear* to come from behind the mirror!).
2. **Erect (Upright):** Right side up.
3. **Same Size as the Object:** Linear magnification **m = 1**.
4. **Same Distance Behind Mirror as Object Is in Front:** **v = u** (so object-to-image distance = **2u**!).
5. **Laterally Inverted:** Left and right are swapped (why **"AMBULANCE"** is printed backwards on emergency vans so drivers read it normally in rear-view mirrors!).

**3. Three Classic Plane Mirror Formulas (High-Yield JAMB!)**
• **Two Inclined Mirrors at Angle θ:** Total number of images formed:
  **n = (360° ÷ θ) − 1**.
  *(Examples: at **90°** → 4 − 1 = **3 images**; at **60°** → 6 − 1 = **5 images**; at **45°** → **7 images**; **parallel mirrors (θ = 0°)** → **infinite images** — barber-shop tunnel effect!)*
• **Mirror Rotation Rule:** If a plane mirror rotates through angle **θ** about an axis in its plane while the **incident ray stays fixed**, the **reflected ray rotates through 2θ**! *(Used in mirror galvanometers & optical levers!)*
• **Minimum Mirror Height for Full-Body View:** A person of height **H** needs a vertical plane mirror of **minimum height H / 2**, regardless of how far they stand from it!

**Worked Example 1 — Inclined Mirrors & Grazing Angle**
*Problem:* (a) Two plane mirrors meet at an angle of **72°**. How many images of a candle placed between them are formed? (b) A ray strikes a plane mirror making **25°** with the **mirror surface**. Find the angle **between the incident ray and the reflected ray**.
*Solution:*
1. **(a) n = (360 ÷ 72) − 1 = 5 − 1 = 4 images**.
2. **(b)** Angle of incidence **i = 90° − 25° = 65°**. Since r = i = 65°, total angle between incident and reflected rays = **i + r = 65° + 65° = 130°**!

**Worked Example 2 — Mirror Rotation & Approaching Speed**
*Problem:* (a) A plane mirror is turned through **15°** while the incident ray stays fixed. By what angle does the reflected ray turn? (b) A boy runs **toward** a flat mirror at **3 m/s**. How fast does his image appear to approach **him**?
*Solution:*
1. **(a) Angle turned = 2θ = 2 × 15° = 30°**.
2. **(b)** The image runs toward the mirror at 3 m/s in the opposite direction → relative speed toward the boy = **3 + 3 = 6 m/s**!`,
    traps: [
      'Always measure **i** and **r** from the **NORMAL**, NEVER from the mirror face (subtract grazing angle from **90°**)!',
      'Walking toward a plane mirror at speed **v**, your image approaches **YOU at 2v** (and approaches the mirror at **v**)!',
      'Full-length mirror height equals **half your height (H/2)** — standing farther away does **NOT** let you use a shorter mirror!',
      'Rotating a mirror by **θ** rotates the reflected ray by **2θ**.',
    ],
  },

  'syl-ibass-physics-76': {
    title: 'Applications of Reflection (Periscopes & Curved Mirrors)',
    outline: 'Periscope, kaleidoscope, concave/convex mirror uses, f = R/2',
    body: `**1. Applications of Plane Mirrors**
• **Simple Periscope:** Contains **two parallel plane mirrors mounted at 45°** to the horizontal inside a vertical tube. Light reflects twice at 90°, allowing someone in a **trench, submarine, or behind a crowd** to see over obstacles! *(Note: produces a **final upright image**, NOT laterally inverted! High-grade submarine periscopes use **45°–90°–45° total-internal-reflection prisms** instead of silvered mirrors to eliminate faint double ghost images!)*
• **Kaleidoscope:** Uses **two or three plane mirrors inclined at 60°** inside a tube with coloured beads to produce endless symmetrical hexagonal patterns.
• **Optical Lever / Mirror Galvanometer:** Exploits the **2θ mirror rotation rule** to magnify tiny angles of twist accurately.
• **Dressing mirrors, overhead projectors, and rear-view interior mirrors** (dimmable wedge design).

**2. Geometry of Spherical (Curved) Mirrors**
Curved mirrors are polished sections cut from a hollow sphere:
• **Pole (P):** Geometric centre of the mirror surface.
• **Centre of Curvature (C):** Centre of the sphere from which the mirror was cut. Distance **PC = Radius of curvature (R)**.
• **Principal Axis:** Straight line joining **P** and **C**.
• **Principal Focus (F):** Point on the principal axis where parallel rays close to the axis **actually converge** (concave mirror — **real focus**) or **appear to diverge from** (convex mirror — **virtual focus**).
• **Fundamental Relation (small aperture):** **Focal length f = R ÷ 2** *(equivalently R = 2f)*.

**3. Everyday Uses of Concave (Converging) vs Convex (Diverging) Mirrors**
• **Concave (Converging) Mirror Uses:**
  1. **Shaving / Make-up Mirror & Dentist Mirror:** Object placed **inside focal length (u < f)** → forms a **magnified, upright (erect), virtual image**!
  2. **Car Headlights, Torches & Searchlights:** Light bulb filament placed **exactly at the focus (F)** → rays reflect out as a strong **parallel beam** lighting far ahead! *(Parabolic reflectors prevent spherical aberration!)*
  3. **Solar Cookers & Satellite Dishes:** Collect weak parallel sunlight/TV signals and concentrate them **to the focus (F)**!
• **Convex (Diverging) Mirror Uses:**
  1. **Car Rear-View / Wing Mirrors & Blind-Corner Traffic Mirrors:** **ALWAYS** forms an **erect, diminished, virtual image**, giving a much **WIDER field of view** than a flat mirror of the same size!
  2. **Shop Security Mirrors:** Allows a cashier to monitor wide aisles at a glance.

**Worked Example 1 — Focal Length & Choosing the Right Curved Mirror**
*Problem:* (a) A concave shaving mirror has radius of curvature **30 cm**. Find its focal length and state the maximum distance from the mirror where a man can hold his face to see an **upright magnified image**. (b) Why is a **convex mirror** unsafe to judge exact overtaking distance without practice?
*Solution:*
1. **(a)** Focal length **f = R ÷ 2 = 30 ÷ 2 = 15 cm**. He must keep his face **closer than 15 cm** (inside F, i.e. u < 15 cm)!
2. **(b)** Because a convex mirror always forms a **diminished** image, following vehicles appear **smaller and therefore FARTHER AWAY than they really are**!

**Worked Example 2 — Parabolic vs Spherical Reflectors**
*Problem:* Why do searchlights and astronomical telescopes use **parabolic mirrors** instead of ordinary wide spherical concave mirrors?
*Solution:*
1. Wide spherical mirrors suffer **spherical aberration** (outer rays fail to focus sharply at F). A **parabolic mirror** focuses *all* parallel rays cleanly to one exact point F!`,
    traps: [
      '**Convex mirrors** are chosen for **car side/rear-view mirrors** specifically for their **wide field of view** (always upright & smaller!).',
      'A **concave mirror** gives an **upright magnified** image **ONLY when u < f** (object inside F); beyond F, images are **inverted**!',
      '**Simple periscope** mirrors sit at **45°** and **parallel to each other** — never perpendicular!',
      'Remember **f = R / 2** — focal length is **HALF** the radius of curvature.',
    ],
  },
};
