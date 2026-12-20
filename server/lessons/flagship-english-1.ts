import type { AuthoredLesson } from './types.ts';

export const FLAGSHIP_ENGLISH_1: Record<string, AuthoredLesson> = {
  'les-eng-1': {
    title: 'Concord, Sentence Structure & Subject-Verb Agreement',
    outline: 'Head nouns, proximity rule, collectives, clauses',
    body: `## 1. Chapter Opening & Learning Objectives

Consider this sentence drafted on a school noticeboard in Ibadan: *"The Principal, together with all the Vice-Principals and senior prefects, are inspecting the new chemistry laboratory."* Hundreds of secondary school students read past such notices every day without noticing anything amiss. Yet to a WAEC essay examiner or a JAMB UTME item writer, the verb **are** is a direct grammatical error. Why can three Vice-Principals and several senior prefects appear in the opening half of the sentence while the verb still remains **is**? Answering that question requires mastering **concord**—not by ear or guesswork, which frequently fails in formal standard English, but by identifying the exact structural **head noun** and clause boundaries of every English sentence.

**Learning & JAMB Syllabus Objectives:** By the end of this chapter, you should be able to (a) distinguish the grammatical head of a noun phrase from intervening modifiers; (b) apply subject-verb, proximity, collective, indefinite-pronoun, and notional concord across complex sentences; (c) classify noun, adjectival, and adverbial clauses by grammatical function; and (d) resolve WAEC essay concord errors and UTME Lexis & Structure sentence-completion items rapidly and accurately.

## 2. Core Exposition: The Grammar of Agreement from First Principles

### 2.1 Defining Subject, Head Noun & Concord

**Key Definition — Concord:** Concord is the formal agreement in **number** (singular vs plural) and **person** (first, second, third) between a sentence’s grammatical **subject** and its **finite verb**, as well as between a **pronoun** and its **antecedent**.

In English, finite verbs in the present tense mark third-person singular subjects with an **-s / -es** inflection (*the boy runs; the committee decides; water boils*), whereas plural subjects take the uninflected base verb (*the boys run; the committees decide; liquids boil*). Past-tense **be** similarly contrasts singular **was** against plural **were**, while **have/has** and **do/does** obey the exact same singular-versus-plural split. The central difficulty in SS2, SS3, and UTME examinations is rarely simple sentences like *She goes to school*; rather, examiners embed **prepositional phrases**, **parenthetical expressions**, **relative clauses**, or **inverted word orders** between the true subject and its verb to tempt candidates into agreeing with the nearest noun instead of the grammatical head.

To strip any sentence down to its core agreement skeleton, apply the **Bracket-and-Cross-Out Method**: locate the first preposition (**of, in, on, with, by, from, at, among, between**) or parenthetical separator (**together with, as well as, along with, including, accompanied by, no less than**), bracket everything from that marker up to the verb, and read the remaining **head noun** directly alongside the verb.

• **Sentence:** *The quality [of the imported textbooks supplied to state schools] **is** impressive.* — Cross out the prepositional phrase; **quality** (singular) controls **is**.
• **Sentence:** *A crate [of freshly harvested tomatoes] **was** unloaded at Mile 12 Market.* — The head noun is **crate** (singular), not *tomatoes*.

### 2.2 Intervening Parenthetical & Accompaniment Phrases

One of the highest-frequency traps in Nigerian examinations involves **quasi-coordinators** such as **as well as, together with, along with, in addition to, accompanied by, besides, like, including, rather than,** and **no less than**. Unlike the true coordinating conjunction **and**, these expressions do **not** create a compound plural subject. Grammatically, they introduce **parenthetical adjuncts** usually enclosed in commas. Therefore, the verb agrees strictly with the **initial subject alone**.

• *The bursar, together with the junior accounting clerks, **has** reconciled the ledger.* (Singular head: *the bursar*.)
• *The laboratory attendants, along with the chief technician, **were** commended.* (Plural head: *the laboratory attendants*.)
• *Nigeria, no less than her West African neighbours, **faces** infrastructural challenges.* (Singular head: *Nigeria*.)

**Nigerian Context — Notice & Official Register:** Nigerian administrative writing—school circulars, PTA minutes, and press releases—frequently slips into plural verbs after *"The Governor, alongside five commissioners, have commissioned..."* Strictly in standard formal grammar and JAMB UTME, because *"alongside five commissioners"* is an accompaniment adjunct, the only correct standard form is **has commissioned**.

### 2.3 True Compound Subjects & Notional Singular Exceptions

When two distinct noun phrases are joined by **and**, they normally form a plural compound subject requiring a plural verb (*Amina and Tunde **study** together*). However, three crucial exceptions invert this expectation:

1. **Single Unified Entity / Dish / Title:** When two nouns connected by **and** refer to **one single object, institution, dish, or concept**, the subject is notionally singular and takes a singular verb.
   • *Rice and beans **is** my favourite midday meal.* (One combined dish.)
   • *My friend and benefactor **has** arrived.* (Notice ONE determiner *My* — one person filling two roles. Contrast: ***My** friend and **my** benefactor **have** arrived* — TWO determiners = two distinct people = plural verb!)
   • *The bread and butter **is** on the table*; *Bread and butter **is** a staple breakfast.*
   • *Bow and arrow **was** his main hunting weapon*; *Law and order **is** essential for trade.*
2. **Distributive Determiners (*Each* and *Every*):** Whenever **each** or **every** modifies a singular noun or even two or more singular nouns joined by **and**, the focus falls on every individual separately, forcing a **singular verb** and **singular pronoun**.
   • *Every man, woman, and child **deserves** clean drinking water.*
   • *Each desk and chair **was** painted before resumption.*
   • **Subtle Exception:** When a plural noun/pronoun precedes **each** in apposition (*The students each **have** a locker*), the verb remains plural because **the students** is the true subject! Contrast *Each of the students **has** a locker* (head = *each*, singular).
3. **Arithmetical Sums & Measurements:** Expressions denoting a single unit of time, money, weight, or distance take a singular verb.
   • *Ten thousand naira **is** enough for transport.*
   • *Three hours **seems** too short for a full practical.*
   • *Two and two **makes** four* (or *equals four*).

### 2.4 Correlative Conjunctions: The Proximity Rule

**Key Definition — Proximity Concord:** When subjects are linked by **or**, **either … or**, **neither … nor**, or **not only … but also**, the finite verb agrees in number and person with the **noun or pronoun placed closest to the verb**.

This rule prevents awkward mismatches when one option is singular and the other is plural:
• *Neither the coach nor **the reserve players were** willing to concede defeat.* (Closest subject: *players* → **were**.)
• *Neither the reserve players nor **the coach was** willing to concede defeat.* (Closest subject: *coach* → **was**.)
• *Either the prefects or **I am** to blame.* (Closest subject: **I** → first-person singular **am**!)
• *Not only his grades but also **his conduct leaves** room for improvement.* (Closest subject: **conduct** → **leaves**.)

**UTME Tip — Check Both Order and Ellipsis:** Never assume *neither…nor* always takes a singular verb; look strictly at the noun right beside the blank after *nor* or *or*.

### 2.5 Indefinite Pronouns & Fraction/Quantity Expressions

Indefinite pronouns sort cleanly into three agreement groups:

1. **Always Singular:** **each, either, neither, one, everyone, everybody, everything, anyone, anybody, anything, someone, somebody, something, no one, nobody, nothing, another, much.**
   • *Everybody in the three hostels **is** required at assembly.*
   • *Neither of the two answers **looks** convincing.* (Remember: *either/neither* alone = singular! Contrast *neither A nor B* = proximity rule!)
   • *More than one candidate **has** missed the deadline.* (Idiomatic singular! Contrast *More than two candidates **have** arrived* = plural.)
2. **Always Plural:** **both, few, many, several, others.**
   • *Several of the reagents **have** expired*; *Few **were** selected.*
3. **Number Depends on the *Of*-Noun (SANAM Rule — Some, Any, None, All, Most, Half, Part, Fractions, Percentages):** These words look directly into the object of the preposition **of**. If the noun after **of** is **uncountable/mass** or singular, use a **singular verb**; if it is **plural countable**, use a **plural verb**.
   • *Half of the **water was** spilled* (mass noun → **was**) vs *Half of the **mangoes were** ripe* (plural → **were**).
   • *Sixty percent of the **electorate has** voted* vs *Sixty percent of the **voters have** queued.*
   • **A number of vs The number of:** ***A number of*** (= several) takes a **plural verb** (*A number of roads **are** flooded*). ***The number of*** (= one figure/statistic) takes a **singular verb** (*The number of applicants **has** doubled*).

### 2.6 Collective Nouns, Plural-Looking Nouns & Adjectival *The + Adjective*

1. **Collective Nouns (*committee, jury, government, police, cattle, clergy, audience, team, staff, family*):**
   • Words like **police, cattle, people, vermin, gentry, poultry, clergy** are grammatically **plural** in standard English and always take plural verbs (*The police **are** investigating*; *The cattle **were** grazing*).
   • Groups acting as **one unified body** take a **singular verb** (*The committee **has** submitted its report*); when members act **as disagreeing or separate individuals**, use a **plural verb** and plural pronoun (*The committee **are** divided in **their** opinions*; *The jury **are** arguing among themselves*).
2. **Nouns Ending in *-s* with Singular Meaning:** Academic disciplines and diseases ending in *-ics* or *-s* (**mathematics, physics, economics, statistics, electronics, measles, mumps, rickets, news, billiards, summons**) take a **singular verb** (*News travels fast*; *Measles is contagious*). Exception: when *statistics/economics/politics* means practical data or personal beliefs rather than the school subject (*His **politics are** unpredictable*; *The **statistics show** a rise*).
3. **Paired Instruments & Clothing (*scissors, trousers, pliers, spectacles, shears, shorts, tweezers*):** Always **plural** unless preceded by **a pair of** (*My trousers **are** torn* vs ***A pair of** trousers **is** hanging here*).
4. ***The* + Adjective Representing a Social Class (*the poor, the rich, the elderly, the wounded, the blind, the youth*):** Refers collectively to people sharing that trait and always takes a **plural verb** (*The poor **deserve** fair wages*; *The wounded **were** evacuated*).
5. **Dummy *There* / Inverted Sentences & Subjunctive *Were*:** With **there is / there are**, the verb agrees with the **real post-verbal subject** (*There **are** three reasons* vs *There **is** only one reason*). With **one of the + plural noun + who/that**, the relative verb agrees with the **plural antecedent** (*She is one of the girls who **work** hard*), UNLESS preceded by ***the only one of*** (*She is **the only one** of the girls who **works** hard*).

### 2.7 Sentence Structure, Clauses & Grammatical Function

Complex UTME and WAEC questions pair concord with **clause classification**:
• **Noun Clause:** Functions as subject, object, or complement of a verb or preposition; passes the **It / Something Replacement Test** (*[What the witness revealed] shocked the courtroom* → *It shocked the courtroom* = **Noun Clause, subject of *shocked***).
• **Adjectival (Relative) Clause:** Immediately follows and modifies a **noun or pronoun**, usually introduced by *who, whom, whose, which, that, where, when* (*The bridge [that collapsed last August] has been rebuilt* → qualifies noun *bridge*).
• **Adverbial Clause:** Modifies a verb, adjective, or entire main clause, introduced by subordinators indicating **time** (*when, before, after, until*), **place** (*where, wherever*), **reason** (*because, since, as*), **purpose** (*so that, in order that*), **condition** (*if, unless, provided that*), **concession** (*although, even though, whereas*), or **manner/comparison** (*as if, than*).

## 3. Illustrated Worked Examples

**Worked Example 1 — Compound vs Accompaniment Subjects**
*Problem:* Select the grammatically accurate option: "The Senior Prefect, as well as the laboratory captains, ____ attending the disciplinary panel."
Options: (A) are (B) were (C) is (D) have been
**Step-by-Step Solution:**
1. Inspect the connector between *The Senior Prefect* and *the laboratory captains*: it is **as well as**, not **and**.
2. Bracket the parenthetical phrase: *The Senior Prefect [as well as the laboratory captains] ____ attending...*
3. Identify the singular head noun remaining outside the bracket: **The Senior Prefect**.
4. Match with the third-person singular verb **is**.
**Final Answer:** **(C) is** *(Exam trap avoided: do not add "Prefect + captains" into a plural subject when joined by "as well as".)*

**Worked Example 2 — Correlative Proximity with Mixed Number & Person**
*Problem:* Complete correctly: "Neither the zonal coordinators nor I ____ informed about the rescheduled briefing."
Options: (A) was (B) am (C) were (D) are
**Step-by-Step Solution:**
1. Identify the correlative trigger **neither … nor**, which obeys the **proximity rule**.
2. Ignore the earlier plural phrase (*the zonal coordinators*) and check the subject closest to the verb blank: **I** (first-person singular).
3. Among the options, **am** agrees strictly with **I** in present passive (*was* would require past context and *were* is ungrammatical in indicative simple statements here).Wait: could *was* fit past context? Notice in standard JAMB disambiguation when **am** and **was** appear, if tense is unmarked and **I** is tested specifically for proximity concord with *are/were/am*, wait—check if *I am* vs *I was*: here present tense *are* vs *am* explicitly tests present concord (**I am**). Let us frame the sentence clearly in the present: *"Neither the zonal coordinators nor I ____ responsible for the delay."*
Let's re-check cleanly: *"Neither the zonal coordinators nor I ____ convinced by the excuse."* -> **am**.
**Final Answer:** **(B) am**

**Worked Example 3 — *One of the … who* vs *The Only One of the … who***
*Problem:* Compare the two sentences and supply the right verb form of *(speak)*:
(a) *Chidi is one of the debaters who ____ fluently.*
(b) *Chidi is the only one of the debaters who ____ fluently.*
**Step-by-Step Solution:**
1. In (a), **who** refers back to the plural noun directly before it (**the debaters**—many speakers speak fluently, and Chidi is one among them). Thus the verb is plural: **speak**.
2. In (b), the restrictive determiner **the only one** shifts focus exclusively onto the singular individual (*only one* person speaks fluently). Thus the verb is singular: **speaks**.
**Final Answer:** **(a) speak; (b) speaks**

**Worked Example 4 — *The Number of* vs Fraction of Mass/Count Noun**
*Problem:* Complete both blanks accurately: "The number of roadside mechanics ____ risen sharply, yet two-thirds of the machinery ____ still serviceable."
Options: (A) have / are (B) has / are (C) has / is (D) have / is
**Step-by-Step Solution:**
1. First blank: **The number of** refers to a single numerical figure/count → takes singular verb **has**.
2. Second blank: Fractional expression **two-thirds of** obeys the *SANAM* rule and checks the noun inside the *of*-phrase: **machinery** is an **uncountable (mass) noun** in standard English (like *equipment, furniture, luggage, information*) → takes singular verb **is**.
**Final Answer:** **(C) has / is**

**Worked Example 5 — Identifying Clause Function Under Examination Conditions**
*Problem:* Identify the grammatical name and function of the capitalised clause: *"HOW THE TREASURER EXPLAINED THE MISSING RECEIPTS baffled the auditors."*
**Step-by-Step Solution:**
1. Replace the entire capitalised unit with **It**: *"It baffled the auditors."* The resulting sentence is completely grammatical.
2. Check its syntactic position: it occupies the slot **before the main finite verb** *baffled*.
3. Name: **Noun Clause**. Function: **Subject of the verb *baffled***.
**Final Answer:** **Noun Clause; acts as the subject of the verb "baffled".**

## 4. Chapter Summary

• **Head-Noun Rule:** Cross out prepositional phrases (*of, in, on, with*) and parenthetical adjuncts (*together with, as well as, accompanied by*) to match the verb solely to the true grammatical head noun.
• **Determiner Count Test:** One shared determiner with *and* (*My uncle and guardian*) signals one person (singular verb); two determiners (*My uncle and my guardian*) signal two people (plural verb).
• **Proximity Rule:** *Either…or*, *neither…nor*, and *not only…but also* match the verb to the closest noun/pronoun.
• **SANAM & Number Expressions:** *Some, Any, None, All, Most, fractions* look into the noun after *of*; *A number of* is plural, whereas *The number of* is singular.
• **Mass Nouns & Collectives:** *Furniture, equipment, information, advice, luggage, machinery, stationery* are strictly uncountable (singular verb, no *-s*); *police, cattle, people* are strictly plural; *the + adjective* takes a plural verb.
• **Clause Identification:** Replaceable by *it/something* = **Noun Clause**; modifies a preceding noun = **Adjectival Clause**; answers *when/where/why/how/condition/concession* = **Adverbial Clause**.

## 5. Graded Exercises

### Section A: Structured Theory & Error Correction (WAEC / NECO Standard)
1. Rewrite each sentence correcting any concord error and state the rule violated:
   (a) *Every table and every chair in the hall were dusted before the ceremony.*
   (b) *The Managing Director, together with her regional accountants, are touring the Kaduna plant.*
   (c) *Either the security guards or the gatekeeper are holding the duplicate key.*
   (d) *The informations given by the witness is inconsistent.*
   (e) *Five million naira have been budgeted for borehole repairs.*
2. Distinguish clearly between the grammatical meaning and verb choice of *"A majority of delegates"* versus *"The majority of the cake"*.
3. State the grammatical name and exact syntactic function of the capitalised clauses:
   (a) *The mechanic repaired the alternator THAT HAD SHORT-CIRCUITED.*
   (b) *Although the sky looked threatening, THE FARMERS HARVESTED THEIR YAM.*

### Section B: JAMB UTME CBT Practice Questions
1. Neither the class captain nor the monitors ____ aware of the sudden inspection.
   (A) was (B) is (C) are (D) has been
2. Ten percent of the cassava harvested from the cooperative farm ____ damaged by floodwater.
   (A) were (B) was (C) are (D) have been
3. She is the only one of the choir members who ____ the national anthem without sheet music.
   (A) sing (B) were singing (C) sings (D) have sung
4. More than one passenger ____ reported missing luggage after the flight landed at Enugu.
   (A) have (B) were (C) has (D) are
5. The newly appointed director and board chairman ____ scheduled to address staff at noon.
   (A) are (B) were (C) is (D) have been

### Full Worked Answers to Graded Exercises
**Section A Answers:**
1. (a) **was dusted** — Compound nouns modified by *each* or *every* take a singular verb. (b) **is touring** — *together with her regional accountants* is a parenthetical adjunct; the singular head *The Managing Director* governs the verb. (c) **is holding** — Under proximity concord with *either…or*, the verb matches the nearer singular noun *gatekeeper*. (d) **The information given by the witness is inconsistent** — *information* is uncountable in standard English and never takes *-s*. (e) **has been budgeted** — Sums of money treated as a single budget unit take a singular verb.
2. *"A majority of delegates"* takes a **plural verb** (*have arrived*) because *delegates* is plural countable; *"The majority of the cake"* takes a **singular verb** (*was eaten*) because *cake* here is a singular/mass unit.
3. (a) **Adjectival (Relative) Clause** qualifying the noun *alternator*. (b) **Adverbial Clause of Concession** (*Although…*) — note that the capitalised portion *THE FARMERS HARVESTED THEIR YAM* is the **Main (Independent) Clause**, whereas *Although the sky looked threatening* is the dependent adverbial clause!

**Section B Answers:**
1. **(C) are** — *monitors* is plural and closest to the blank after *nor*.
2. **(B) was** — *cassava* is treated as an uncountable mass crop in this *of*-phrase (*10% of the cassava*), requiring singular *was*.
3. **(C) sings** — *the only one* restricts the antecedent of *who* to one single singer, requiring singular *sings*.
4. **(C) has** — The fixed idiomatic expression *more than one + singular noun* takes a singular verb (**has**).
5. **(C) is** — A single article **The** covers both titles (*newly appointed director and board chairman*), meaning one person holds both offices simultaneously.`,
    traps: [
      'Cross out **as well as / together with / accompanied by** phrases mentally before picking the verb.',
      'Check **one determiner vs two determiners**: *My friend and mentor is* (1 person) vs *My friend and my mentor are* (2 people).',
      'With **neither…nor / either…or**, look only at the subject directly after *nor/or*.',
    ],
  },

  'les-eng-2': {
    title: 'Reading Comprehension, Inference, Tone & Cloze Analysis',
    outline: 'Main idea, inference, tone, vocabulary, cloze tests',
    body: `## 1. Chapter Opening & Learning Objectives

Imagine sitting in a JAMB CBT hall with thirty minutes left on the clock and facing a dense 350-word comprehension passage on monetary inflation in West Africa, followed by a 15-gap cloze passage on hospital administration. Many candidates make a fatal tactical error: they skim carelessly, pick an option simply because a familiar phrase appeared verbatim in paragraph two, or choose a synonym based on vague dictionary meaning without testing whether it actually fits the sentence’s part of speech. Reading comprehension in UTME and WAEC is never a memory test of isolated words; it is an objective test of **logical structure, writer attitude, contextual meaning, and cohesive inference**.

**Learning & JAMB Syllabus Objectives:** By the end of this chapter, you should be able to (a) isolate topic sentences and thesis statements to identify a writer’s main purpose; (b) distinguish explicitly stated facts from valid logical inferences and unsupported exaggerations; (c) evaluate tone, mood, irony, and rhetorical purpose; (d) deduce contextual vocabulary meanings and exact pronoun antecedents; and (e) solve UTME cloze passages using register, collocation, and grammatical syntax.

## 2. Core Exposition: Analytical Reading from First Principles

### 2.1 Architecture of a Comprehension Passage

Every well-constructed academic or journalistic passage obeys an internal architecture built out of **paragraphs**, **topic sentences**, and **discourse markers**.

**Key Definition — Topic Sentence & Thesis Statement:** A **topic sentence** expresses the central controlling idea of a single paragraph (most often placed at the start or end of the paragraph), while the **thesis statement** states the overarching argument or purpose of the entire passage.

To extract the structure of an unseen passage during an exam, track **discourse transitions**—words that signal the exact logical turn the author is making:
• **Reinforcement / Addition:** *moreover, furthermore, in addition, consequently, similarly* → expect supporting evidence or parallel examples.
• **Contrast / Qualification (High-Yield UTME Signal!):** *however, nevertheless, conversely, notwithstanding, albeit, despite, while, on the contrary, yet* → **whenever an author switches direction with "however" or "yet", the writer’s true final verdict lies AFTER the contrast word, never before it!**
• **Concession + Pivot:** *Although X appears beneficial, Y proves costly* → the writer’s real stance favours **Y**, not X.
• **Cause & Effect:** *therefore, thus, hence, owing to, precipitates, triggers, stems from* → separates causes from consequences, preventing reversal traps in MCQs.

### 2.2 Explicit Comprehension vs Logical Inference

UTME comprehension distinguishes sharply between **literal recall** (*"According to the passage..."*) and **inference** (*"It can be deduced / implied / inferred from the passage that..."*).

1. **Directly Stated Facts:** Verify these word for word against the text. Watch out for distractor options that subtly swap **some / often / may** for extreme absolutes like **always / never / all / solely / completely**. In serious academic prose, extreme options are almost always wrong unless the author explicitly uses extreme wording.
2. **Valid Inference vs Wild Extrapolation:** An **inference** is an unstated conclusion that **must logically follow** from combining two stated facts in the passage—never outside world knowledge!
   • *Passage:* "Until the dry-season dam was commissioned in 2019, farmers in Kura cultivated only one rain-fed rice crop per year."
   • *Valid Inference:* Farmers in Kura can now potentially cultivate **more than one crop per year** (via dry-season irrigation).
   • *Invalid Extrapolation:* "Kura farmers now export rice to Europe." (May be true or false in real life, but **unsupported by the passage!**)

### 2.3 Detecting Writer’s Tone, Mood & Attitude

**Key Definition — Tone vs Mood:** **Tone** is the author’s discernible attitude toward the topic or audience (e.g., *objective, analytical, sceptical, cautionary, satirical, laudatory, indignant*). **Mood** is the dominant emotional climate evoked in the reader (*sombre, tense, optimistic, nostalgic*).

How do you measure tone objectively? Examine three textual clues:
1. **Connotation of Adjectives & Verbs:** Compare *"the minister announced an ambitious reform"* (neutral/positive) against *"the minister peddled a recycled, half-baked scheme"* (disapproving/scornful/critical).
2. **Modality & Hedging:** Words like *arguably, modest, preliminary, purported, touted as* signal **measured caution or scepticism**—neither blind praise nor violent anger.
3. **Irony & Satire:** When a writer exaggerates praise for an obviously broken situation (*"So efficient was the billing office that customers cheerfully waited four months for an incorrect receipt"*), the literal words look positive, but the situational contradiction reveals **biting irony or sarcasm**.

**UTME Tip — Reject Overstated Emotional Labels:** If a writer calmly criticises a policy using data, choose **critical / sceptical / cautionary / objective**, NOT *furious / violently hostile / indifferent*.

### 2.4 Contextual Vocabulary, Antonyms & Pronoun Reference

When JAMB asks for *"another word or phrase that means the same as [word X] as it is used in the passage"*, dictionary memorisation alone causes costly errors because English words are **polysemous** (carry multiple distinct senses). Consider *check* (*verify* vs *restrain/halt* vs *bank cheque* vs *pattern*), *sanction* (*approve formally* vs *penalise*—two exact opposites!), or *address* (*speak to* vs *tackle a problem* vs *home location*).

Follow this **3-Point Plug-In Verification Protocol**:
1. **Identify Word Class (Part of Speech):** Is the target word acting as a singular noun, plural noun, transitive verb, past participle, adjective, or adverb? Eliminate any option in the wrong grammatical class immediately!
2. **Check Register & Polarity:** Does the surrounding sentence treat it as positive, negative, formal, or technical?
3. **Plug Directly Back In:** Read the original sentence aloud silently with your chosen option inserted inside the exact slot. If the prepositions, tense, or syntax break (*e.g., replacing an intransitive verb with a noun*), discard it.

Similarly, for **grammatical reference questions** (*"What does 'this phenomenon' / 'they' / 'the latter' refer to in line 14?"*), look **backward** (anaphora) to the closest grammatically matching noun phrase: *singular 'this/it'* cannot refer to a plural noun, and ***the former / the latter*** always maps strictly to the first / second item of the immediately preceding pair.

### 2.5 Mastering UTME Cloze Passages (Register & Collocation)

A UTME **cloze test** (usually 10–15 numbered blanks in one cohesive technical or social passage—medicine, banking, agriculture, judiciary, aviation, education) evaluates **collocation**, **domain register**, and **structural grammar** simultaneously.

**Nigerian Context — Register Examples Across Common Passages:**
• **Banking / Finance:** *collateral, overdraft, liquidity, creditworthy, standing order, dishonoured cheque, interest rate, audit*. (A bank *grants* or *disburses* a loan, *imposes* charges, *forecloses* on collateral.)
• **Law / Judiciary:** *plaintiff, defendant, appellant, prosecutor, arraign, adjourn, subpoena, verdict, acquit, remand, bail*. (A suspect is *arraigned* in court—not *arrested* in court—and *acquitted* of charges, not *forgiven*.)
• **Agriculture:** *arable, fallow, irrigation, germination, bumper harvest, post-harvest loss, leaching, crop rotation, fertilizer*.

Never fill Gap #1 in isolation! Always read **one full sentence before and two sentences after** the numbered gap, and check **prepositions right after the blank** (*accused **of***, *charged **with***, *complied **with***, *deprived **of***, *culminated **in***) because the wrong preposition immediately disqualifies three options.

## 3. Illustrated Worked Examples

**Worked Example 1 — Contrast Pivots & Author’s Stance**
*Problem:* Read carefully: *"Promoters of the unregulated fuel-subsidy abrupt removal promised an instant drop in public borrowing within ninety days. Yet twelve months later, municipal transport fares had tripled while treasury deficits merely shifted from pump subsidies to emergency wage palliatives."* What is the author’s attitude toward the promoters’ original forecast?
Options: (A) Enthusiastically supportive (B) Unconcerned (C) Critical and sceptical of its oversimplification (D) Nostalgic
**Step-by-Step Solution:**
1. Spot the **contrast pivot**: **Yet**. Everything before *Yet* states the promoters' optimistic claim (*"promised an instant drop"*).
2. Read the evidence after *Yet*: *"transport fares had tripled"* and deficits *"merely shifted"*—demonstrating that the promised quick fix failed to eliminate overall fiscal strain.
3. Check option intensity: the tone relies on empirical evidence rather than personal abuse, matching **critical and sceptical**, not indifferent (*B*) or supportive (*A*).
**Final Answer:** **(C) Critical and sceptical of its oversimplification**

**Worked Example 2 — Contextual Meaning & Word-Class Elimination**
*Problem:* In the sentence *"A sudden dry spell in July can arrest the pollination of early-planted maize across northern savannah farms"*, which option best replaces **arrest** as used in context?
Options: (A) detain in custody (B) halt or check (C) arresting officer (D) accelerate
**Step-by-Step Solution:**
1. Determine grammatical function: *"can ____ the pollination"* requires a **transitive base verb**. Eliminate (C) (noun phrase) immediately.
2. Check domain context: agricultural weather (*dry spell*) affecting biological growth (*pollination*). **Detain in custody** (A) belongs strictly to policing/law register, while **accelerate** (D) reverses the negative effect of drought.
3. Plug in (B): *"A sudden dry spell in July can halt or check the pollination..."* — accurate meaning, exact verb form, natural agricultural register.
**Final Answer:** **(B) halt or check**

**Worked Example 3 — Logical Inference vs Unsupported Claim**
*Problem:* Read: *"Although Lagos accounts for less than one percent of Nigeria’s landmass, its ports and industrial corridors generate over half of the nation’s non-oil internal revenue."* Which deduction is strictly valid?
Options: (A) Nigeria exports no agricultural goods outside Lagos. (B) Economic output per square kilometre in Lagos vastly exceeds the national average. (C) Other states have zero industrial corridors. (D) Land area always determines total tax revenue.
**Step-by-Step Solution:**
1. Compare stated proportions: **< 1% of land area** produces **> 50% of non-oil revenue** (contradicting D directly!).
2. Test absolutes: "no agricultural goods" (A) and "zero industrial corridors" (C) are unwarranted extremes unsupported by the sentence.
3. Verify (B): generating >50% output on <1% area mathematically guarantees much higher economic density per km² than the rest of the country.
**Final Answer:** **(B) Economic output per square kilometre in Lagos vastly exceeds the national average.**

**Worked Example 4 — Cloze Register & Prepositional Collocation**
*Problem:* Fill the blanks: *"Following three weeks of investigation, the suspect was finally __(1)__ before a Magistrate’s Court and __(2)__ with obtaining money under false pretences, though his counsel immediately applied for __(3)__."*
(1): (A) convicted (B) arraigned (C) sentenced (D) acquitted
(2): (A) accused (B) blamed (C) charged (D) fined
(3): (A) parole (B) bail (C) injunction (D) pardon
**Step-by-Step Solution:**
1. Gap (1): Before a trial begins, a suspect is brought formally into court to hear charges and enter a plea — **arraigned** (*before a court*). Convicted/sentenced/acquitted happen at the end of trial.
2. Gap (2): Check the preposition directly after the blank: **with**. *Accused* takes *of*; *blamed* takes *for*; formal legal collocation with *with* is **charged with**.
3. Gap (3): At initial arraignment before conviction, defence counsel applies for temporary release pending trial — **bail** (*parole* and *pardon* follow prison sentences).
**Final Answer:** **(1) B (arraigned); (2) C (charged); (3) B (bail)**

**Worked Example 5 — Pronoun Reference & "The Latter"**
*Problem:* *"In managing urban flood plains, concrete drainage channels speed up local runoff, whereas wetland preservation absorbs peak storm surges. **This natural sponge** also recharges depleted underground aquifers."* What does **"This natural sponge"** refer to?
**Step-by-Step Solution:**
1. Locate the noun phrases in the preceding sentence: (1) *concrete drainage channels* (impermeable, cannot absorb water) and (2) *wetland preservation* (singular phrase matching **This**, acts like a sponge by *"absorbing peak storm surges"*).
2. Notice the pronoun **This** is singular and matched semantically by *"absorbs"*.
**Final Answer:** **Wetland preservation (preserving natural wetlands).**

## 4. Chapter Summary

• **Structure First:** Read for paragraph **topic sentences** and pivot words (*however, yet, although, nevertheless*); the writer’s real conclusion usually follows the contrast marker.
• **Strict Inference Standard:** Accept only conclusions strictly implied by combining statements in the text; reject unsupported external facts and extreme absolutes (*all, never, solely*).
• **Tone & Irony:** Weigh adjective connotations and hedging words (*modest, touted as, arguably*) carefully; match option intensity rather than picking extreme emotions.
• **3-Step Vocabulary Test:** Verify **(1) word class**, **(2) register/polarity**, and **(3) exact syntactic plug-in** before selecting any synonym or antonym.
• **Cloze Passages:** Read across sentence boundaries and check prepositions immediately following each blank alongside formal professional register.

## 5. Graded Exercises

### Section A: Structured Comprehension & Inference (WAEC / NECO Standard)
Read the short extract and answer Questions 1–4 in complete sentences:
*"For decades, rural health clinics across northern river basins treated recurring dry-season outbreaks of meningitis purely as inevitable climatic curses. Recent epidemiological mapping, however, indicates that overcrowded, poorly ventilated sleeping quarters and delayed early-warning immunisation contribute as decisively as Harmattan dust to transmission rates. Without improved housing airflow and proactive mobile vaccination ahead of November winds, seasonal clinics will remain trapped in costly reactive firefighting."*

1. State the **main argument (thesis)** of the passage in one clear sentence.
2. What grammatical signal introduces the turning point in sentence two, and how does it alter the paragraph’s direction?
3. Describe the writer’s **tone** toward past clinical strategies and justify your answer using words from the text.
4. Provide another word or phrase of the **same word class** that can replace **(a) recurring** and **(b) proactive** in the passage without altering meaning.

### Section B: JAMB UTME CBT Practice Questions
1. Which word best completes a formal medical cloze sentence: *"Because the infection was caught early, the physician prescribed a seven-day ____ of antibiotics."*
   (A) menu (B) regimen (C) syllabus (D) itinerary
2. An author writes: *"Hailed in campaign brochures as a visionary bridge-builder, the committee chairman spent four years refusing to meet any dissenting member."* The phrase *"visionary bridge-builder"* is used:
   (A) literally (B) ironically (C) sympathetically (D) neutrally
3. In the sentence *"Despite severe fuel scarcity, the haulage union kept essential grain moving"*, the clause *"Despite severe fuel scarcity"* expresses:
   (A) purpose (B) condition (C) concession (D) result
4. If an editorial states that *"the revised tariff **ameliorated** the burden on small manufacturers"*, the best **antonym** (opposite in meaning) to *ameliorated* is:
   (A) eased (B) exacerbated (C) subsidised (D) reviewed
5. *"Between traditional apprenticeships and formal polytechnic diplomas, the latter provides standardised theoretical certification."* Here **the latter** refers to:
   (A) traditional apprenticeships (B) formal polytechnic diplomas (C) both pathways equally (D) employers

### Full Worked Answers to Graded Exercises
**Section A Answers:**
1. Dry-season meningitis outbreaks are driven not merely by climate and Harmattan dust, but heavily by overcrowded housing and delayed immunisation, requiring proactive ventilation and early vaccination rather than reactive treatment.
2. **However** (in sentence two) pivots the paragraph away from the older fatalistic view (*"purely as inevitable climatic curses"*) toward actionable structural and medical causes.
3. The tone is **analytical, critical, and cautionary/reform-minded**, evidenced by phrases like *"purely as inevitable climatic curses"* (exposing flawed assumptions) and *"trapped in costly reactive firefighting"* (warning against inaction).
4. (a) **recurring** (adjective modifying *outbreaks*) → *repeated / periodic / cyclical*. (b) **proactive** (adjective modifying *mobile vaccination*) → *preventive / pre-emptive / forward-looking*.

**Section B Answers:**
1. **(B) regimen** — Standard medical collocation for a structured course of treatment or dosage (*course/regimen*).
2. **(B) ironically** — There is a deliberate contradiction between the flattering title *"visionary bridge-builder"* and his refusal to speak to dissenting colleagues.
3. **(C) concession** — *Despite* signals an unexpected contrast/obstacle overcome by the main clause.
4. **(B) exacerbated** — *Ameliorated* means improved/lessened a bad situation; its exact opposite is *exacerbated* (worsened/intensified).
5. **(B) formal polytechnic diplomas** — *The former* denotes the first item mentioned; *the latter* always denotes the second item.`,
    traps: [
      'Always verify **word class (part of speech)** before picking any vocabulary replacement or antonym.',
      'In comprehension, the writer’s real conclusion almost always comes **after** contrast markers like *however, yet, although*.',
      'Watch **prepositions after cloze gaps** (*charged with* vs *accused of*) to eliminate distractors fast.',
    ],
  },
};
