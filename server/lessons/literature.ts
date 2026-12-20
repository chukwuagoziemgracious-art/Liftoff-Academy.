import type { AuthoredLesson } from './types.ts';

export const LITERATURE_FULL: Record<string, AuthoredLesson> = {
  'syl-ibass-literature-210': {
    title: 'Prose: Elements, Genres & Narrative Techniques',
    outline: 'Fiction/non-fiction, plot, POV, character, setting, theme',
    body: `**1. Nature and Divisions of Prose**
**Prose** is ordinary, continuous written or spoken language structured in **sentences and paragraphs** without fixed poetic metre or line breaks. In Literature-in-English, prose splits into two major branches:

• **Fiction (Imaginative / Invented Writing):**
  – **Novel:** Long extended narrative (often 40,000+ words) with **multiple subplots, rich character development, and wide social canvas** (e.g., *Things Fall Apart*, *Second Class Citizen*).
  – **Novella:** Medium-length fictional story (*longer than a short story, shorter than a novel* — e.g., *Animal Farm*, *The Old Man and the Sea*).
  – **Short Story:** Compact narrative focusing on **one single major event/conflict and a swift climax** meant to be read in one sitting.
  – **Fable:** Short didactic story using **talking animals** to teach a clear moral lesson (e.g., *Tortoise tales*).
  – **Parable:** Short realistic human story teaching a spiritual or moral truth (*The Good Samaritan*).
  – **Allegory:** Extended narrative where **characters, events, and places represent hidden political, moral, or abstract ideas** (e.g., George Orwell’s *Animal Farm* allegorises the Russian Revolution!).
  – **Satire:** Humorous, ironic exaggeration exposing **human folly, hypocrisy, or corruption** to spark reform!
  – **Picaresque / Bildungsroman:** *Picaresque* follows a witty rogue’s adventures; *Bildungsroman* traces a protagonist’s **growth from childhood to adulthood**!

• **Non-Fiction (Factual Real-Life Writing):**
  – **Autobiography:** Author writes the story of **their OWN life** (*first-person*).
  – **Biography:** Written about someone else’s life by **another author** (*third-person*).
  – **Memoir:** Focuses on **specific memories/periods** rather than an entire birth-to-present life.
  – **Essay, Diary/Journal, Travelogue, Letter/Speech.**

**2. Essential Elements of Prose**
1. **Plot (Aristotle’s / Freytag’s Pyramid):** Causally linked sequence of events — *not* just *"and then"*! Five classic stages: **Exposition** (*introduces setting & characters*) → **Rising Action** (*conflict builds!*) → **Climax** (*turning point / peak emotional tension!*) → **Falling Action** → **Resolution / Denouement** (*untying the knot!*).
   – *Flashback (Analepsis):* Breaks chronological order to recount **earlier events**.
   – *Foreshadowing:* Drops **subtle clues** hinting at future tragedy or triumph!
   – *Suspense / In medias res:* *In medias res* plunges the reader **"straight into the middle of the action"**!
2. **Conflict:** The engine driving plot — *Internal* (**man vs himself** — guilt, moral dilemma!) or *External* (**man vs man, man vs society, man vs nature, man vs fate/gods!**).
3. **Characterisation:** How writers reveal personality via *actions, speech, appearance, thoughts, and others’ reactions*!
   – **Protagonist** (central hero) vs **Antagonist** (chief opposer).
   – **Round / Dynamic Character:** Complex, lifelike, **changes and grows** through experience (e.g., *Okonkwo* shows deep inner conflict; *Adah* grows independent!).
   – **Flat / Static Character:** Built around **one dominant trait, unchanged** from start to finish!
   – **Foil:** Minor character whose traits **sharply contrast** the hero so the hero’s qualities stand out!
   – **Stock / Stereotype / Caricature:** Familiar recurring type (the cruel stepmother, the corrupt politician!).
4. **Setting:** **Historical time, physical location, weather, and social atmosphere** shaping characters’ choices and values!
5. **Point of View (POV — Who Tells the Story?):**
   – **First-Person ("I"):** Narrator is a character inside the story (*intimate, subjective, potentially **unreliable**!*).
   – **Third-Person Omniscient:** **All-knowing "godlike" narrator** able to read *every* character’s secret thoughts and jump across time/space!
   – **Third-Person Limited:** Sees *only* through **one single character’s eyes**!
   – **Epistolary Technique:** Story told entirely through **letters, diary entries, emails, or text messages**!
6. **Subject Matter vs Theme | Tone vs Mood:**
   – *Subject Matter* = broad topic (*"war"*, *"marriage"*); **Theme** = **central insight/message** (*"pride destroys a leader"*!).
   – **Tone** = **author’s/narrator’s attitude** (mocking, bitter, tender, sarcastic); **Mood** = **emotional atmosphere felt by the READER** (tense, gloomy, joyful!).

**Worked Example 1 — Distinguishing Plot & POV**
*Problem:* A novel opens straight inside a furious courtroom verdict, then dedicates Chapter 2 to events ten years earlier, told throughout via letters written by the prisoner’s sister. Identify the **two plot techniques** and the **narrative form**.
*Solution:*
1. Starting inside the courtroom = ***in medias res***; jumping 10 years backward = **flashback (analepsis)**.
2. Story told through letters = **epistolary novel**.

**Worked Example 2 — Tone vs Mood & Theme**
*Problem:* State the difference between **subject matter** and **theme** in a novel about colonial rule.
*Solution:*
1. **Subject matter:** Colonialism / cultural clash.
2. **Theme:** *"When rigid tradition refuses to adapt to external change, communities fracture."*`,
    traps: [
      '**Autobiography** = written by **the subject themselves**; **Biography** = written by **someone else**!',
      '**Round/Dynamic** character is complex and **develops**; **Flat/Static** stays **one-dimensional and unchanged**.',
      '**Tone** = **writer’s attitude**; **Mood** = **reader’s emotional feeling**; **Theme** = central message (NOT a one-word label!).',
    ],
  },

  'syl-ibass-literature-211': {
    title: 'Poetry: Forms, Sound Devices & Imagery',
    outline: 'Sonnet, ode, elegy, ballad, metre, rhyme, sound devices',
    body: `**1. Nature of Poetry & Major Poetic Forms**
**Poetry** compresses intense emotion, imagery, sound, and layered meaning into **lines (verses) and stanzas** (*couplet = 2 lines, tercet = 3, quatrain = 4, sestet = 6, octave = 8!*). Every JAMB candidate must recognise these classic forms:

• **Sonnet:** Strictly **14 lines**, traditionally in **iambic pentameter**!
  – *Petrarchan / Italian Sonnet:* **Octave (8 lines — presents problem/question)** + **Sestet (6 lines — resolves it!)**, rhyming *abba abba cde cde* (or *cdcdcd*). The sharp shift in line 9 is the ***volta* (turn!)**.
  – *Shakespearean / English Sonnet:* **3 quatrains + 1 final rhyming couplet**, rhyming ***abab cdcd efef gg***! The couplet delivers a punchy summary or twist!
• **Elegy:** Solemn, **reflective lament for the dead** (often moving from grief → consolation — e.g., Thomas Gray’s *Elegy Written in a Country Churchyard*). *(A **Dirge** is a shorter, simpler funeral song chanted directly at a burial!)*
• **Ode:** Dignified, elevated lyrical poem **praising or addressing** a person, season, object, or abstract idea (e.g., Keats’s *Ode on a Grecian Urn*).
• **Ballad:** Simple narrative **folk song** recounting dramatic love, war, or betrayal — uses short quatrains, dialogue, and a **refrain**!
• **Epic:** Long grand narrative celebrating **heroic, mythic deeds** shaping a nation’s destiny (*Homer’s Odyssey, Milton’s Paradise Lost*).
• **Pastoral:** Idealises peaceful, innocent **rural/shepherd life** contrasted against corrupt cities!
• **Lullaby:** Soft soothing song sung to lull babies to sleep. **Limerick:** Humorous 5-line poem (*aabba*).
• **Panegyric / Praise Poem:** Traditional African oral praise celebrating kings, ancestors, or warriors!
• **Blank Verse vs Free Verse (Classic Trap!):**
  – **Blank Verse:** **Unrhymed iambic pentameter** (fixed metre, **NO rhyme!** — Shakespeare’s plays!).
  – **Free Verse:** **NO fixed metre AND NO regular rhyme scheme** (follows natural speech rhythms!).

**2. Sound Devices (Musicality of Verse)**
• **Alliteration:** Repetition of **initial CONSONANT sounds** in nearby words (*"**f**ull **f**athom **f**ive thy **f**ather lies"* — judge by **SOUND, not letter!** *"cat and king"* alliterate; *"cat and city"* do NOT!).
• **Assonance:** Repetition of **internal VOWEL sounds** (*"g**o** sl**o**w **o**ver the r**oa**d"*).
• **Consonance:** Repetition of **consonant sounds** at the middle/end of words (*"stro**k**e of lu**ck**"*).
• **Onomatopoeia:** Words that **imitate real natural sounds** (*"buzz, hiss, crash, splash, roar, clang"*).
• **Rhyme Types:** *End rhyme* (ends of lines), *Internal rhyme* (inside one line), *Slant / Half rhyme* (*shape/keep*), *Eye rhyme* (looks identical in spelling, **does NOT sound alike**: *love/prove, tough/bough*!).

**3. Rhythm, Metre & Structural Flow**
Poetic rhythm counts stressed (**/**) and unstressed (**˘**) syllables in repeating **feet**:
• **Iamb (˘ /):** *da-DUM* (e.g., *a-WAY, to-DAY*) — most natural English rhythm!
• **Trochee (/ ˘):** *DUM-da* (*TA-ble, GAR-den*).
• **Anapaest (˘ ˘ /):** *da-da-DUM* (*un-der-STAND*).
• **Dactyl (/ ˘ ˘):** *DUM-da-da* (*EL-e-phant*).
Line lengths: *trimeter (3 feet), tetrameter (4), **pentameter (5 feet = 10 syllables!)**, hexameter (6)*.
• **Enjambment (Run-on Line):** Meaning spills smoothly **past the end of a line with NO punctuation pause** (creates speed/urgency!). Opposite: **End-stopped line**!
• **Caesura:** Noticeable **pause INSIDE the middle of a line** (comma, dash, full stop!).

**4. Imagery & Sensory Appeals**
**Imagery** paints mental pictures through the five senses: **visual** (sight), **auditory** (sound), **olfactory** (smell), **gustatory** (taste), **tactile** (touch/texture), and **kinaesthetic** (motion)!

**Worked Example 1 — Identifying Sonnet Form & Volta**
*Problem:* A 14-line poem rhymes **abba abba cde cde**; lines 1–8 describe urban loneliness, and line 9 begins *"Yet in the quiet woods my spirit heals."* Identify the form and structural device at line 9.
*Solution:*
1. **Petrarchan (Italian) sonnet** (octave + sestet!).
2. Line 9 marks the ***volta* (turn)** — shifting from problem to consolation!

**Worked Example 2 — Spotting True Alliteration & Blank Verse**
*Problem:* Check whether *"cold city"* alliterates, and identify **unrhymed iambic pentameter**.
*Solution:*
1. **"cold city"** does **NOT** alliterate (starts with **/k/** vs **/s/** sounds — ignore identical letter *c*!).
2. Unrhymed iambic pentameter = **blank verse**.`,
    traps: [
      '**Blank verse** = **fixed metre (iambic pentameter), NO rhyme**; **Free verse** = **NEITHER fixed metre NOR rhyme**!',
      'Judge **alliteration and rhyme strictly by SOUND, NEVER spelling** (*love/prove* = eye rhyme; *cat/city* ≠ alliteration!).',
      '**Shakespearean sonnet** ends with a **rhyming couplet (gg)**; **Petrarchan sonnet** splits into **octave (8) + sestet (6)** with a ***volta*** at line 9!',
    ],
  },

  'syl-ibass-literature-213': {
    title: 'General Literary Terms & Figures of Speech',
    outline: 'Metaphor, irony, paradox, oxymoron, synecdoche, metonymy, hubris',
    body: `**1. Comparison & Association Figures of Speech**
• **Simile:** Explicit comparison using ***"like"*** or ***"as"*** (*"Her smile shone **like** morning dew"*).
• **Metaphor:** Direct, implied equation (**NO** *like/as*): *"Time **is** a thief"*. *(An **extended metaphor / conceit** runs across an entire stanza or poem!)*
• **Personification:** Endows **non-human objects, animals, or ideas** with human emotions/actions (*"The angry thunder roared its warning"*).
• **Synecdoche (Part ↔ Whole!):** Uses a **physical PART to stand for the whole** (or whole for part): *"All **hands** on deck"* (*hands = sailors!*), *"He bought new **wheels**"* (*car!*), *"Ten **heads** of cattle"*, *"Nigeria won the match"* (*11 players!*).
• **Metonymy (Close Association!):** Substitutes something **closely associated with** a thing (NOT physically part of it!): *"The **Crown** declared war"* (*King/monarchy*), *"The **Pen** is mightier than the **Sword**"* (*writing vs war!*), *"The **Bench** ruled"* (*judges!*).
• **Allusion:** Indirect reference to a famous historical, biblical, or mythological event/person (*"He met his **Waterloo**"* = decisive defeat; *"She had the patience of **Job**"*!).

**2. Contrast, Contradiction & Irony**
• **Oxymoron:** **TWO opposite/contradictory words placed RIGHT beside each other** (*"**bitter-sweet**," "**living dead**," "**open secret**," "**cruel kindness**," "**deafening silence**"*).
• **Paradox:** A **FULL statement** that sounds absurd or self-contradictory at first glance yet reveals a **deep hidden truth** (*"The **child is father of the man**," "You must **die to live**"*!).
• **Antithesis:** Balanced parallel contrast of opposite ideas (*"To err is human; to forgive, divine"*!).
• **Irony (Three Essential Types!):**
  – *Verbal Irony:* Speaker says the **opposite** of what they mean (*"Lovely weather!"* during a violent flood).
  – *Situational Irony:* Outcome is the **exact opposite** of what was expected (*a fire station burns down!*).
  – *Dramatic Irony:* The **audience/reader KNOWS a crucial truth** that a character on stage does **NOT** know! (*Creates intense suspense!*)
• **Sarcasm:** Bitter, mocking verbal irony aimed sharply to hurt or ridicule someone!

**3. Exaggeration, Softening & Wordplay**
• **Hyperbole:** Deliberate wild exaggeration (*"I wept an **ocean** of tears"*).
• **Litotes / Understatement:** Making a strong positive point by **negating its opposite** (*"She is **not a bad** sprinter"* = brilliant!).
• **Euphemism:** Mild, polite phrasing replacing harsh/taboo words (*"**passed away**"* for died; *"**let go**"* for sacked!).
• **Apostrophe:** Direct address to an **absent/dead person or abstract entity** as if present (*"O **Death**, where is thy sting?"*).
• **Transferred Epithet:** Adjective logically describing a **person** shifts onto an **object** (*"a **sleepless** pillow"*, *"a **weary** road"*!).
• **Pun (Paronomasia):** Clever play on **multiple meanings or identical sounds** (*"A bicycle can't stand alone because it is **two-tired**!"*).

**4. Essential Drama Terminology**
• **Tragedy:** Serious play ending in the **downfall/death of a noble hero** caused by a **tragic flaw (*hamartia*)** — often ***hubris*** (*excessive arrogance/pride!*). Releases **pity and fear** in the audience = ***catharsis***!
• **Comedy:** Ends happily/reconciled; exposes social folly (*Farce* = wild slapstick comedy!).
• **Soliloquy vs Monologue vs Aside:**
  – **Soliloquy:** Character speaks private thoughts aloud **ALONE on stage**!
  – **Monologue:** Long speech by one character — **other characters MAY be present listening!**
  – **Aside:** Short remark spoken **straight to the audience**, unheard by nearby characters on stage!
• **Prologue / Epilogue:** Opening intro vs closing remark. **Catharsis:** Emotional purging. **Comic Relief:** Humorous scene breaking tragic tension!

**Worked Example 1 — Synecdoche vs Metonymy**
*Problem:* Distinguish: (a) *"Twenty **sails** appeared on the horizon"*, (b) *"The **White House** rejected the treaty"*.
*Solution:*
1. **(a) Synecdoche** (*sail* is a physical **part** of the whole ship!).
2. **(b) Metonymy** (*White House* is **associated with**, NOT part of, the US President!).

**Worked Example 2 — Oxymoron vs Paradox**
*Problem:* Identify the device in (a) *"parting is such **sweet sorrow**"*, and (b) *"Less is more."*
*Solution:*
1. **(a) Oxymoron** (two opposite words *sweet + sorrow* side by side!).
2. **(b) Paradox** (whole sentence sounds contradictory yet reveals artistic truth!).`,
    traps: [
      '**Oxymoron** = **2 adjacent opposite words** (*open secret*); **Paradox** = **full sentence** seeming absurd yet true!',
      '**Synecdoche** = **part/whole physical link** (*hands = workers*); **Metonymy** = **symbolic association** (*Crown = King*)!',
      '**Soliloquy** = alone on stage; **Aside** = whispered *only to the audience* while others ignore it!',
    ],
  },

  'syl-ibass-literature-214': {
    title: 'Practical Literary Appreciation (Unseen Passages)',
    outline: 'Decoding unseen poems/prose, tone, imagery, diction, rhyme',
    body: `**1. What Unseen Appreciation Tests**
Every JAMB Literature paper gives **short unseen poems and prose extracts** you have never read before. Examiners are NOT testing memory of authors — they are testing whether you can **independently decode meaning, mood, tone, diction, imagery, structure, and figures of speech straight from the text**!

**2. Six-Step Unseen Analysis Method**
1. **Read TWICE before answering:**
   – *First read:* Capture **literal sense** — *Who is speaking (persona)? What is happening? Where/when?*
   – *Second read:* Underline **strong verbs, adjectives, repeated sounds, punctuation shifts, and imagery**.
2. **Separate the Poet from the Persona (Speaker):** The *"I"* inside a poem might be a dying soldier, a mother, a river, or a slave — **never blindly assume *"I"* = the author**!
3. **Decode Diction (Word Choice) to Lock Tone & Mood:**
   – Harsh, jagged diction (*shattered, gnawed, bleak, venom, rot, hollow*) → **bitter, angry, despairing, cynical, sombre** tone!
   – Warm, bright diction (*radiant, bloom, cradle, golden, gentle, sing*) → **celebratory, nostalgic, tender, hopeful** tone!
   – Mock-grand diction for tiny things → **satirical / sarcastic / ironic** tone!
4. **Track Structural Turns (*Volta* / Pivot Words):** Watch closely for ***"But," "Yet," "However," "Still," "Suddenly"***! They signal a **major twist** in argument, tense, or emotion (e.g., nostalgia turning into bitter disillusionment!).
5. **Determine Rhyme Scheme Accurately (By SOUND!):**
   Assign letters **a, b, c, d...** to end-line sounds strictly by **pronunciation**:
   – *night / light* = **a / a**; *moon / noon* = **b / b**.
   – Remember *love / prove*, *wind / find*, *rough / bough* **do NOT rhyme**!
6. **Eliminate Unsupported Options:** In MCQs, eliminate answers containing extreme words (*"always," "never," "hatred of all humanity"*) or claiming themes the extract never actually suggests!

**3. Common Unseen Question Traps**
• **"What is the dominant figure of speech?"** Check if *one* metaphor/personification runs across multiple lines — that beats an isolated simile in line 2!
• **"What is the mood vs tone?"** Check carefully whether the question asks the **writer's attitude (tone)** or the **feeling evoked in readers (mood)**!
• **"What does the underlined expression mean?"** Always read **2 lines BEFORE and 2 lines AFTER** for context — literal dictionary definitions are usually the wrong distractor!

**Worked Example 1 — Full Mini-Unseen Analysis**
*Extract:*
> *"Rust eats the iron gates of our promise,*
> *While grey dust settles on forgotten vows;*
> *Yet deep beneath the ash, a stubborn ember*
> *Waits patiently for breath to wake the dawn."*

*Questions:* (a) Identify the rhyme scheme, (b) dominant device in line 1, (c) effect of *"Yet"* in line 3, (d) overall tone progression.
*Solution:*
1. **(a) Rhyme scheme:** *promise (a) / vows (b) / ember (c) / dawn (d)* → **abcd (unrhymed / free verse)**.
2. **(b) Line 1 device:** **Personification / Metaphor** (*"Rust eats"* portrays decay devouring *"iron gates of our promise"* = broken pledges!).
3. **(c) *"Yet"* (line 3):** Marks the ***volta* (turn)** — pivoting from decay and betrayal straight to resilience!
4. **(d) Tone shift:** Moves from **disillusioned/melancholic** (lines 1–2) → **cautiously hopeful/defiant** (lines 3–4)!

**Worked Example 2 — Checking Meaning in Context**
*Problem:* In the extract above, what does *"a stubborn ember"* symbolise?
*Solution:*
1. **Enduring hope / quiet resistance / surviving faith** refusing to die despite ruin and betrayal!`,
    traps: [
      'Always determine **rhyme scheme by SPOKEN SOUND, NEVER spelling** (*love/prove* = eye rhyme, NOT true rhyme!).',
      'Never equate the poem’s **persona (*"I"*)** automatically with the **poet**.',
      'Words like ***"Yet / But / However"*** almost always mark a **pivot in tone or central theme**.',
    ],
  },
};
