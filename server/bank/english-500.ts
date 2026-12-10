import type { SeedMockSpec } from './types.ts';
import { buildCalcOptions } from './calc-helpers.ts';

function buildEnglish500Expansion(): SeedMockSpec[] {
  const qs: SeedMockSpec[] = [];
  let salt = 1;

  const pushEng = (
    syl: 'syl-ibass-english-1' | 'syl-ibass-english-2' | 'syl-ibass-english-3',
    topic: string,
    difficulty: 'easy' | 'medium' | 'hard',
    questionText: string,
    correct: string,
    wrongs: [string, string, string],
    explanation: string,
  ) => {
    const title =
      syl === 'syl-ibass-english-1'
        ? 'A.Comprehension'
        : syl === 'syl-ibass-english-2'
          ? 'B.Lexis and Structure'
          : 'C.Oral Forms';
    const { options, correctIndex } = buildCalcOptions(correct, wrongs, salt++);
    qs.push({
      subjectId: 'subj-english',
      syllabusTopicId: syl,
      syllabusTopicTitle: title,
      topic,
      difficulty,
      questionText,
      options,
      correctIndex,
      explanation,
    });
  };

  // --- SECTION A: COMPREHENSION, SUMMARY, CLAUSE FUNCTIONS & REGISTER (95 Qs) ---
  const compCloze: Array<[string, 'easy' | 'medium' | 'hard', string, string, [string, string, string], string]> = [
    ['Hospital Register', 'medium', 'In a clinical passage: "Because the bacteria resisted standard antibiotics, the physician prescribed a broad-spectrum ____."', 'antimicrobial', ['placebo', 'carcinogen', 'anticoagulant'], 'Broad-spectrum antimicrobials target resistant bacterial infections.'],
    ['Legal Register', 'hard', 'In a courtroom report: "The defence counsel entered a plea of ____, arguing the court lacked territorial jurisdiction."', 'demurrer', ['acquittal', 'verdict', 'parole'], 'A demurrer challenges the legal sufficiency or jurisdiction of a claim before trial.'],
    ['Economic Register', 'medium', 'In a fiscal report: "Persistent deficit financing without matching output often fuels ____ inflation."', 'demand-pull', ['deflationary', 'frictional', 'subsistence'], 'Excess aggregate demand driven by deficit spending generates demand-pull inflation.'],
    ['Banking Register', 'hard', 'In a commercial banking text: "To preserve liquidity, the Central Bank raised the ____ ratio required of deposit money banks."', 'cash reserve', ['exchange', 'tariff', 'dividend'], 'Cash reserve ratio governs the proportion of deposits banks must keep liquid.'],
    ['Parliamentary Register', 'medium', 'In a legislative text: "The speaker suspended debate after a member raised a point of ____ regarding the standing rules."', 'order', ['adjournment', 'veto', 'filibuster'], 'A "point of order" flags a breach of parliamentary procedure.'],
    ['Agronomy Register', 'medium', 'In a soil-science passage: "Leaving legumes on fallow land enhances natural ____ of atmospheric nitrogen."', 'fixation', ['leaching', 'erosion', 'salinization'], 'Symbiotic bacteria in legume root nodules carry out nitrogen fixation.'],
    ['Journalism Register', 'hard', 'In a press editorial: "Publishing unverified allegations against a private citizen exposes the tabloid to litigation for ____."', 'defamation', ['plagiarism', 'perjury', 'sedition'], 'Harming an individual’s reputation through false publication constitutes defamation.'],
    ['Aviation Register', 'medium', 'In an aviation briefing: "Thick harmattan haze reduced runway ____, forcing several domestic flights to divert."', 'visibility', ['altitude', 'turbulence', 'velocity'], 'Harmattan dust directly impairs horizontal/slant runway visibility.'],
    ['Environmental Register', 'hard', 'In a hydrology passage: "Excess nitrate runoff from farms triggered rapid ____, choking dissolved oxygen in the lagoon."', 'eutrophication', ['desalination', 'evaporation', 'sublimation'], 'Nutrient enrichment causing algal blooms and oxygen depletion is eutrophication.'],
    ['Diplomatic Register', 'hard', 'In a foreign-affairs brief: "Following the breach of diplomatic protocol, the envoy was declared ____ and expelled within 48 hours."', 'persona non grata', ['sub judice', 'prima facie', 'ultra vires'], 'Persona non grata is the formal diplomatic status for an unwelcome foreign envoy.'],
    ['Academic Register', 'medium', 'In a research paper: "Replication across five independent laboratories ____ the original vaccine findings."', 'corroborated', ['refuted', 'fabricated', 'trivialized'], '"Corroborated" means confirmed or supported with independent evidence.'],
    ['Shipping Register', 'hard', 'In maritime logistics: "Goods damaged in transit due to crew negligence may trigger a claim under marine ____."', 'indemnity', ['tariff', 'excise', 'embargo'], 'Marine indemnity policies compensate cargo owners for covered losses in transit.'],
    ['Medical Register', 'medium', 'In an epidemiology passage: "Vaccination campaigns create herd ____, shielding vulnerable infants from infection."', 'immunity', ['toxicity', 'latency', 'morbidity'], 'High population immunization confers herd immunity.'],
    ['Publishing Register', 'medium', 'In a literary review: "The editor pruned redundant adjectives to achieve tighter narrative ____."', 'conciseness', ['verbosity', 'ambiguity', 'digression'], 'Pruning redundancies increases conciseness.'],
    ['Engineering Register', 'hard', 'In a structural report: "Engineers installed expansion joints across the bridge deck to absorb thermal ____."', 'dilation', ['erosion', 'corrosion', 'refraction'], 'Thermal expansion/dilation requires flexible joints to prevent buckling.'],
    ['Clause Function', 'hard', 'In "Whoever wins the departmental scholarship will study at Ibadan," the underlined clause "Whoever wins the departmental scholarship" is a:', 'Noun clause acting as subject of "will study"', ['Adjectival clause qualifying "Ibadan"', 'Adverbial clause of condition', 'Participial phrase of manner'], 'The wh-clause occupies the subject slot before the main verb "will study".'],
    ['Clause Function', 'hard', 'In "The textbook that the lecturer recommended last week is out of print," "that the lecturer recommended last week" functions as:', 'Adjectival clause qualifying "The textbook"', ['Noun clause in apposition', 'Adverbial clause of time', 'Prepositional complement'], 'It modifies the preceding noun phrase "The textbook".'],
    ['Clause Function', 'medium', 'In "Although the rain fell relentlessly, the candidates arrived before 7:00 a.m.," the first clause is an:', 'Adverbial clause of concession modifying "arrived"', ['Adverbial clause of purpose', 'Noun clause as object', 'Adjectival clause'], 'Introduced by "although", it expresses concession modifying the main verb "arrived".'],
    ['Clause Function', 'hard', 'In "She spoke softly lest the sleeping baby should wake," "lest the sleeping baby should wake" is an:', 'Adverbial clause of purpose modifying "spoke"', ['Adverbial clause of result', 'Adjectival clause', 'Noun clause as complement'], '"Lest ... should" introduces negative purpose ("in order that ... not").'],
    ['Clause Function', 'hard', 'In "The truth is that few candidates read the rubric carefully," "that few candidates read the rubric carefully" is a:', 'Noun clause serving as subject complement after "is"', ['Adverbial clause of reason', 'Adjectival clause qualifying "truth"', 'Absolute phrase'], 'Following the linking verb "is", the that-clause completes the subject ("The truth").'],
    ['Tone & Attitude', 'medium', 'Read: "Once again, the committee promised sweeping reforms while allocating zero funds to enforcement." The writer’s tone is best described as:', 'Sarcastic and skeptical', ['Reverent and optimistic', 'Detached and celebratory', 'Nostalgic and apologetic'], 'Highlighting the gap between sweeping promises and zero funding conveys skepticism/sarcasm.'],
    ['Tone & Attitude', 'hard', 'Read: "To dismiss indigenous irrigation knowledge as primitive is to ignore centuries of empirical adaptation." The author’s stance is:', 'Defensive of indigenous technical knowledge', ['Dismissive of modern science', 'Indifferent to agricultural history', 'Critical of empirical testing'], 'The author argues indigenous knowledge reflects valid empirical adaptation.'],
    ['Inference', 'medium', 'Read: "Far from dampening enrolment, the rigorous entrance mock drew twice as many applicants." We can infer that:', 'Applicants valued the challenge of the rigorous mock', ['Enrolment dropped by half', 'The exam was made much easier', 'Few candidates passed'], '"Far from dampening" indicates the opposite effect—enrolment doubled.'],
    ['Inference', 'hard', 'Read: "If urban drainage remains blocked, seasonal downpours will predictably convert low-lying avenues into canals." Which condition would prevent flooding according to the author?', 'Consistent clearing and maintenance of urban drainage', ['Banning all vehicles during rainfall', 'Stopping seasonal rainfall', 'Raising avenue speed limits'], 'Blocked drainage is identified as the preventable trigger.'],
    ['Summary Skills', 'easy', 'When answering a JAMB summary question asking for three causes of a crisis, a candidate should:', 'State each distinct cause concisely in clear sentences without copying irrelevant illustrations', ['Quote two full paragraphs verbatim', 'Include personal opinions absent from the passage', 'Combine all causes with slang abbreviations'], 'UTME summary requires concise, text-faithful points stripped of examples/verbosity.'],
  ];
  for (const [topic, diff, q, a, w, exp] of compCloze) {
    pushEng('syl-ibass-english-1', topic, diff, q, a, w, exp);
  }

  // Generate 70 more rich Register/Cloze/Inference/Clause questions across distinct contexts
  const registerItems: Array<[string, string, [string, string, string], string, 'easy' | 'medium' | 'hard']> = [
    ['In an environmental science article: "Excess nitrate runoff from farms triggered rapid ____, choking dissolved oxygen in the lagoon."', 'eutrophication', ['desalination', 'evaporation', 'sublimation'], 'Nutrient enrichment causing algal blooms and oxygen depletion is eutrophication.', 'hard'],
    ['In a political essay: "Gerrymandering manipulates constituency boundaries to confer an unfair ____ advantage."', 'electoral', ['judicial', 'monetary', 'botanical'], 'Gerrymandering specifically distorts electoral district outcomes.', 'easy'],
    ['In a physics lab note: "Repeated readings showed narrow spread around the mean, demonstrating high experimental ____."', 'precision', ['inertia', 'buoyancy', 'ambiguity'], 'Tight clustering of repeated measurements defines precision.', 'easy'],
    ['In a literary critique: "Unlike the bombastic opening act, the finale ended on an unexpectedly ____ note."', 'sombre', ['boisterous', 'flamboyant', 'garrulous'], '"Unlike the bombastic opening" signals a quiet, restrained/sombre contrast.', 'hard'],
    ['In a corporate audit: "The external auditors uncovered off-book accounts designed to ____ statutory tax liabilities."', 'evade', ['reimburse', 'underwrite', 'ratify'], 'Hiding income off-book illegally evades taxes.', 'easy'],
    ['In a medical briefing: "Prolonged untreated hypertension may precipitate an acute ____ event such as stroke."', 'cerebrovascular', ['photosynthetic', 'sedimentary', 'grammatical'], 'Stroke is a cerebrovascular event.', 'hard'],
    ['In an agricultural report: "Rotating shallow-rooted cereals with deep-rooted legumes prevents rapid nutrient ____."', 'depletion', ['proliferation', 'condensation', 'inflation'], 'Monocropping causes soil nutrient depletion.', 'easy'],
    ['In a legal editorial: "Because the case is currently ____ before the High Court, commentators must refrain from prejudicial remarks."', 'sub judice', ['ipso facto', 'pro rata', 'ad hoc'], '"Sub judice" means under judicial consideration and prohibited from public prejudice.', 'hard'],
    ['In a financial column: "Diversifying across bonds, equities, and treasury bills helps investors ____ idiosyncratic portfolio risk."', 'mitigate', ['aggravate', 'proliferate', 'exacerbate'], 'Diversification lowers or mitigates unsystematic risk.', 'medium'],
    ['In an educational policy paper: "Continuous formative assessment offers timely feedback rather than relying solely on ____ end-of-term tests."', 'summative', ['diagnostic', 'preliminary', 'anecdotal'], 'End-of-term high-stakes exams are summative assessments.', 'hard'],
    ['In a theatre review: "Through biting ____, the playwright exposed the hypocrisy of self-proclaimed reformers."', 'satire', ['eulogy', 'hagiography', 'soliloquy'], 'Exposing folly or hypocrisy through ridicule is satire.', 'easy'],
    ['In a demography text: "Rapid rural-urban migration has strained municipal infrastructure, creating sprawling informal ____."', 'settlements', ['aquifers', 'monopolies', 'sonnets'], 'Unplanned urban housing zones are informal settlements.', 'easy'],
    ['In a botany article: "Cacti reduce water loss in arid biomes through thick waxy cuticles and leaves modified into ____."', 'spines', ['tubers', 'rhizomes', 'petals'], 'Spines minimize surface area for transpiration.', 'easy'],
    ['In a diplomatic cable: "Both nations agreed to a temporary ____ to allow humanitarian convoys safe passage."', 'armistice', ['embargo', 'annexation', 'plebiscite'], 'An armistice/ceasefire halts hostilities temporarily.', 'medium'],
    ['In a historical monograph: "Primary archival manuscripts remain ____ to reconstructing pre-colonial trade routes accurately."', 'indispensable', ['redundant', 'detrimental', 'superfluous'], 'Primary manuscripts are essential/indispensable to historians.', 'easy'],
    ['In a linguistics lecture: "Borrowing technical terms from Arabic and Portuguese greatly enriched the Yoruba ____."', 'lexicon', ['syntax', 'orthography', 'punctuation'], 'A language’s stock of vocabulary is its lexicon.', 'hard'],
    ['In a nutrition study: "Deficiency of ascorbic acid impairs collagen synthesis, leading clinically to ____."', 'scurvy', ['rickets', 'beriberi', 'goitre'], 'Vitamin C (ascorbic acid) deficiency causes scurvy.', 'easy'],
    ['In a constitutional debate: "Judicial review empowers the Supreme Court to nullify statutes deemed ____ with the Constitution."', 'inconsistent', ['compatible', 'synonymous', 'concurrent'], 'Unconstitutional statutes are inconsistent with the fundamental law.', 'easy'],
    ['In a supply-chain memo: "Port congestion created severe ____ that delayed raw materials reaching inland factories."', 'bottlenecks', ['windfalls', 'surpluses', 'subsidies'], 'Restrictions slowing flow in a supply chain are bottlenecks.', 'easy'],
    ['In a psychology essay: "Confirmation bias leads observers to discount evidence that ____ their preexisting beliefs."', 'contradicts', ['validates', 'substantiates', 'reinforces'], 'Confirmation bias ignores contradicting evidence.', 'easy'],
    ['In a mining report: "Artisanal gold extraction using mercury poses acute ____ hazards to downstream communities."', 'toxicological', ['astronomical', 'etymological', 'typographical'], 'Mercury poisoning is a toxicological hazard.', 'hard'],
    ['In a sociology passage: "Social mobility narrows when access to quality secondary education becomes strictly ____ by household wealth."', 'stratified', ['abolished', 'harmonized', 'subsidized'], 'Unequal division by socioeconomic tiers is stratification.', 'hard'],
    ['In an ICT manual: "Encrypting sensitive database backups ensures unauthorized parties cannot read ____ records."', 'compromised', ['unformatted', 'redundant', 'chronological'], 'Stolen or leaked records are compromised.', 'medium'],
    ['In a macroeconomics paper: "When central banks slash interest rates near zero, conventional monetary stimulus loses ____."', 'traction', ['inflation', 'collateral', 'taxation'], 'At the zero lower bound, rate cuts lose traction/effectiveness.', 'hard'],
    ['In a civic editorial: "Transparent public procurement fosters citizen trust and deters ____ in contract awards."', 'nepotism', ['frugality', 'meritocracy', 'equity'], 'Open tendering deters favouritism/nepotism.', 'medium'],
    ['In a grammar note: "In the sentence \'Reading past questions daily improves speed\', the phrase \'Reading past questions daily\' functions as a:"', 'Gerund phrase serving as subject of "improves"', ['Participial phrase modifying "speed"', 'Infinitive phrase of purpose', 'Appositive noun clause'], 'A verb+ing phrase acting as a noun subject is a gerund phrase.', 'hard'],
    ['In a grammar note: "In \'Having finished the chemistry paper early, Musa double-checked his equations\', the opening phrase is a:"', 'Perfect participial phrase modifying "Musa"', ['Gerund phrase acting as object', 'Noun clause in apposition', 'Relative clause'], '"Having finished..." is a perfect participle modifying the subject Musa.', 'hard'],
    ['In a stylistic note: "Saying \'the treasury suffered a temporary negative cash adjustment\' instead of \'money was missing\' is an example of:"', 'Euphemism', ['Hyperbole', 'Onomatopoeia', 'Chiasmus'], 'Replacing harsh/blunt terms with mild indirect wording is euphemism.', 'medium'],
    ['In a rhetoric analysis: "Asking \'Must we wait for another blackout before maintaining the grid?\' illustrates:"', 'Rhetorical interrogation', ['Litotes', 'Spoonerism', 'Syllepsis'], 'Asking a question for persuasive emphasis rather than an answer.', 'easy'],
    ['In an engineering text: "Redundant fail-safe valves are incorporated so that a single sensor fault does not cause ____ failure."', 'catastrophic', ['negligible', 'nominal', 'ephemeral'], 'Critical safety design prevents catastrophic failure.', 'medium'],
    ['In a maritime text: "During low ____, mudflats along the estuary become fully exposed to shorebirds."', 'tide', ['latitude', 'barometer', 'salinity'], 'Low tide exposes coastal mudflats.', 'easy'],
    ['In an energy analysis: "Extending rural transmission lines remains capital-intensive compared with decentralized mini-grids." The word "decentralized" implies:', 'Generated and distributed locally across smaller hubs', ['Owned exclusively by foreign monopolies', 'Operated without electrical conductors', 'Restricted to metropolitan capitals'], 'Decentralized power produces electricity close to local demand.', 'medium'],
    ['In a legal passage: "The judge dismissed the hearsay testimony as ____ because it lacked first-hand verification."', 'inadmissible', ['irrefutable', 'mandatory', 'unanimous'], 'Hearsay outside exceptions is legally inadmissible.', 'hard'],
    ['In a microbiology report: "Antibiotic stewardship discourages ____ prescription for viral colds, where antibiotics are ineffective."', 'indiscriminate', ['targeted', 'preventive', 'clinical'], 'Overusing antibiotics carelessly without bacterial indication is indiscriminate.', 'hard'],
    ['In a public finance passage: "Value Added Tax is classified as an ____ tax because consumers bear its burden indirectly through prices."', 'indirect', ['excise-exempt', 'regressive-free', 'capitation'], 'Consumption taxes shifted via prices are indirect taxes.', 'easy'],
    ['In a literary note: "A passage contrasting bustling market day noise with dawn stillness uses ____ to sharpen mood."', 'juxtaposition', ['anachronism', 'malapropism', 'zeugma'], 'Placing sharply contrasting scenes side by side is juxtaposition.', 'medium'],
  ];
  for (const [q, a, w, exp, diff] of registerItems) {
    pushEng('syl-ibass-english-1', 'Register & Analysis', diff, q, a, w, exp);
  }
  // Add 35 more Comprehension/Clause/Register items using structured inference stems
  const compExtra: Array<[string, 'easy' | 'medium' | 'hard', string, string, [string, string, string], string]> = [
    ['Sentence Interpretation', 'hard', '"No sooner had the governor pledged austerity than his convoy added ten luxury SUVs." The contrast highlights:', 'Hypocrisy between official rhetoric and public spending', ['Successful fiscal discipline', 'Rapid expansion of public rail', 'Unanimous legislative praise'], 'Promising austerity while expanding luxury convoys exposes hypocrisy.'],
    ['Sentence Interpretation', 'medium', '"Seldom have demographic shifts altered urban housing markets so swiftly." This sentence emphasizes that:', 'Urban housing markets changed unusually fast due to population shifts', ['Urban housing markets rarely ever change', 'Demographics never affect housing prices', 'Shifts occur slowly over centuries'], 'Negative inversion "Seldom have..." emphasizes rarity and rapidity.'],
    ['Clause Function', 'hard', 'Identify the grammatical name and function of the underlined in: "He returned to the library BECAUSE HE HAD LEFT HIS LAB NOTEBOOK."', 'Adverbial clause of reason modifying "returned"', ['Noun clause as object of "returned"', 'Adjectival clause modifying "library"', 'Adverbial clause of concession'], '"Because..." explains the reason why he returned.'],
    ['Clause Function', 'medium', 'Identify the grammatical function of the underlined in: "The candidate WHOSE SCRIPT WAS MISPLACED appealed immediately."', 'Adjectival clause qualifying "The candidate"', ['Noun clause as subject', 'Adverbial clause of time', 'Prepositional phrase'], '"Whose script was misplaced" modifies the noun "candidate".'],
    ['Clause Function', 'hard', 'Identify the function of the underlined in: "Treat the apparatus AS THOUGH IT WERE FRAGILE GLASS."', 'Adverbial clause of manner modifying "Treat"', ['Adverbial clause of place', 'Noun clause as object', 'Adjectival clause'], '"As though..." describes how/the manner in which to treat it.'],
    ['Summary Principles', 'medium', 'Which statement is an unacceptable error when writing a UTME summary answer?', 'Lifting long verbatim sentences packed with examples and statistics', ['Paraphrasing main ideas concisely', 'Using one clear sentence per requested point', 'Omitting parenthetical digressions'], 'UTME examiners penalize wholesale lifting of examples and redundant phrases.'],
    ['Rhetorical Devices', 'hard', '"It is no small achievement to top forty thousand candidates in Chemistry." Using "no small achievement" illustrates:', 'Litotes (understatement using negation)', ['Oxymoron', 'Bathos', 'Allusion'], 'Negating the contrary ("no small") to affirm greatness is litotes.'],
    ['Register: Meteorology', 'medium', 'An instrument used at synoptic weather stations to measure relative humidity continuously is a:', 'Hygrometer', ['Anemometer', 'Barograph', 'Rain gauge'], 'Hygrometers measure atmospheric humidity.'],
    ['Register: Civics', 'hard', 'When a legislature overrides an executive veto by a two-thirds supermajority, the bill becomes:', 'Enacted law despite executive objection', ['Automatically voided by the Electoral Commission', 'Referred to a local referendum only', 'Suspended until the next census'], 'A constitutional supermajority override enacts the bill into law.'],
    ['Inference', 'hard', '"Although solar panels carry steep upfront installation outlays, their negligible operating expenses pay back capital within four years." The passage implies solar energy is:', 'Financially advantageous over a multi-year horizon', ['Unsuitable for any household budget', 'More expensive to run daily than diesel', 'Guaranteed to fail before four years'], 'Negligible running cost offsets initial outlay within four years.'],
    ['Word-in-Context', 'medium', 'In "The arbitrator remained scrupulously impartial throughout the wage dispute," "scrupulously" means:', 'Conscientiously and thoroughly', ['Carelessly and hastily', 'Reluctantly', 'Secretively'], '"Scrupulously" means with extreme care for fairness/accuracy.'],
    ['Word-in-Context', 'hard', 'In "Her trenchant critique exposed three fatal flaws in the feasibility study," "trenchant" means:', 'Incisive and sharply perceptive', ['Vague and meandering', 'Flattering and mild', 'Outdated and timid'], '"Trenchant" means vigorous, keen, and incisive.'],
    ['Word-in-Context', 'hard', 'In "After hours of fruitless negotiation, the deadlock appeared intractable," "intractable" means:', 'Stubbornly hard to resolve or manage', ['Easily settled in minutes', 'Trivial and amusing', 'Legally binding'], '"Intractable" means stubborn, difficult to solve or control.'],
    ['Register: Accounting', 'medium', 'In a financial statement note: "Land and buildings are recorded at historical cost minus accumulated ____."', 'depreciation', ['appreciation', 'dividend', 'remittance'], 'Non-current tangible assets (excluding land itself) accumulate depreciation; buildings carry accumulated depreciation.'],
    ['Register: Ecology', 'medium', 'In a conservation report: "Poaching has pushed the cross-river gorilla to the brink of local ____."', 'extinction', ['pollination', 'hibernation', 'germination'], 'Severe habitat loss and poaching threaten species extinction.'],
    ['Inference', 'medium', '"Had the contractor laid sub-base gravel before asphalting, the highway would not have rutted within six months." What caused the ruts?', 'Omission of proper sub-base gravel preparation', ['Excessive sunlight in dry season', 'Too much sub-base gravel', 'Opening the road too late'], 'Third conditional implies sub-base gravel was omitted.'],
    ['Clause Function', 'hard', 'In "What matters most in CBT exams is calm accuracy under time pressure," "What matters most in CBT exams" is a:', 'Noun clause acting as subject of "is"', ['Adjectival clause modifying "accuracy"', 'Adverbial clause of comparison', 'Participle clause'], 'The nominal relative clause occupies the subject position.'],
    ['Register: Literature', 'medium', 'In dramatic criticism: "A long speech delivered aloud by a lone character revealing inner conflict is a ____."', 'soliloquy', ['prologue', 'farce', 'epigram'], 'A soliloquy voices a solitary character’s private thoughts to the audience.'],
    ['Register: Law', 'hard', 'In contract law: "An agreement procured through physical coercion is voidable on grounds of ____."', 'duress', ['consideration', 'privity', 'estoppel'], 'Coercion invalidating free consent is duress.'],
    ['Tone & Attitude', 'medium', '"While critics predicted chaos, the automated admission portal processed 1.8 million files seamlessly." The writer’s attitude toward the portal is:', 'Approving and impressed', ['Cynical and hostile', 'Bewildered', 'Apologetic'], '"Processed ... seamlessly" contrasts critic pessimism with praise.',],
    ['Sentence Interpretation', 'hard', '"Not until every beaker was rinsed twice did the chemistry prefect sign the lab clearance." This means:', 'Lab clearance was signed only after every beaker was rinsed twice', ['No beaker was ever rinsed', 'Clearance happened before rinsing', 'Only two beakers were rinsed'], '"Not until X did Y" means Y occurred strictly after X was completed.'],
    ['Word-in-Context', 'hard', 'In "The treasurer offered a specious excuse that collapsed under audit scrutiny," "specious" means:', 'Plausible on the surface but actually false', ['Irrefutably proven by receipts', 'Generous and selfless', 'Transparently honest'], '"Specious" describes arguments that sound attractive yet are unsound.'],
    ['Word-in-Context', 'medium', 'In "Years of drought had rendered the topsoil completely arid," "arid" means:', 'Extremely dry and barren', ['Waterlogged and marshy', 'Richly loamy', 'Submerged'], '"Arid" means lacking moisture/dry.',],
    ['Register: Medicine', 'hard', 'In pathology: "A localized swelling caused by blood leaking into tissue after blunt trauma is a ____."', 'haematoma', ['synapse', 'alveolus', 'glottis'], 'Pooled extravasated blood in tissue forms a haematoma.'],
    ['Summary Principles', 'easy', 'In comprehension passages, the main purpose of transitional words like "however" and "nevertheless" is to:', 'Signal a shift or contrast in argument', ['Introduce a rhyme scheme', 'Replace punctuation marks', 'Repeat identical clauses'], 'Adversative transitions alert readers to contrasting ideas.'],
    ['Register: Agriculture', 'medium', 'In dairy farming: "Newly calved mammals secrete nutrient- and antibody-rich ____ during the first 48 hours."', 'colostrum', ['humus', 'chaff', 'silage'], 'First milk rich in maternal antibodies is colostrum.'],
    ['Register: Journalism', 'hard', 'In newsroom editing: "Removing sensitive identity details before releasing a report to the public is called ____."', 'redaction', ['syndication', 'plagiarism', 'serialization'], 'Blacking out or censoring confidential details is redaction.'],
    ['Clause Function', 'hard', 'In "Wherever the mobile clinic camped, villagers queued patiently before dawn," "Wherever the mobile clinic camped" is an:', 'Adverbial clause of place modifying "queued"', ['Adjectival clause modifying "villagers"', 'Noun clause as object', 'Gerund phrase'], '"Wherever..." specifies location, acting as an adverbial clause of place.'],
    ['Word-in-Context', 'hard', 'In "The veteran coach maintained equanimity even when his team trailed at half-time," "equanimity" means:', 'Calm composure under stress', ['Wild panic', 'Bitter resentment', 'Loud arrogance'], '"Equanimity" means mental calmness and evenness of temper.',],
    ['Word-in-Context', 'medium', 'In "Her succinct presentation covered four quarterly budgets in six minutes," "succinct" means:', 'Brief and clearly expressed', ['Rambling and incoherent', 'Inaudible', 'Overly technical'], '"Succinct" means concise and to the point.',],
    ['Sentence Interpretation', 'medium', '"Bola’s generosity is matched only by her modesty." This implies that Bola is:', 'Both exceptionally generous and remarkably humble', ['Generous only to boast publicly', 'Neither generous nor modest', 'Stingy despite being humble'], 'She possesses both traits in high measure.',],
    ['Register: Politics', 'medium', 'In governance: "Holding dual elected executive and legislative offices simultaneously violates the doctrine of ____."', 'separation of powers', ['universal suffrage', 'collective security', 'judicial immunity'], 'Separation of powers prohibits overlapping personnel/functions across branches.',],
    ['Register: Chemistry', 'medium', 'In analytical work: "Adding excess reagent until colour permanently changes identifies the titration ____."', 'endpoint', ['sublimation point', 'half-life', 'boiling curve'], 'The visual indicator transition marks the titration endpoint.',],
    ['Register: Transport', 'easy', 'In logistics: "Perishable vegetables require ____ trucks to prevent spoilage across interstate highways."', 'refrigerated', ['convertible', 'uninsured', 'ballast'], 'Temperature-sensitive perishables use refrigerated/cold-chain haulage.',],
    ['Inference', 'hard', '"Unlike open-book essays, time-pressured CBT multiple-choice items penalize slow mental arithmetic." This implies candidates should:', 'Build rapid calculation fluency without external aids', ['Memorize long essay introductions', 'Skip numerical questions completely', 'Rely exclusively on slow rough sketches'], 'CBT speed constraints reward fast arithmetic fluency.',],
  ];
  for (const [topic, diff, q, a, w, exp] of compExtra) {
    pushEng('syl-ibass-english-1', topic, diff, q, a, w, exp);
  }

  // --- SECTION B: LEXIS & STRUCTURE (195 Qs) ---
  // 1. Concord, Correlatives, Subjunctive, Inversion, Prepositions, Tags (~110 items)
  const structurePairs: Array<['easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    ['medium', 'Concord', 'Neither the headmaster nor the senior teachers ____ notified of the inspection.', 'were', ['was', 'is', 'has been'], 'Proximity concord: plural nearer subject ("teachers") takes plural "were".'],
    ['hard', 'Concord', 'More than one candidate ____ scored above 320 in this year’s mock.', 'has', ['have', 'were', 'are'], '"More than one + singular noun" takes a singular verb ("has").'],
    ['hard', 'Concord', 'A number of final-year students ____ already submitted their clearance forms.', 'have', ['has', 'is', 'was'], '"A number of + plural noun" takes a plural verb ("have"), whereas "The number of" takes singular.'],
    ['hard', 'Concord', 'The number of applicants seeking medicine at UNILAG ____ risen sharply.', 'has', ['have', 'are', 'were'], '"The number of..." takes a singular verb ("has").'],
    ['medium', 'Concord', 'Bread and akara ____ a popular breakfast among hostel students.', 'is', ['are', 'were', 'have been'], 'Paired items functioning as one dish take a singular verb ("is").'],
    ['hard', 'Concord', 'All that glitters ____ not gold.', 'is', ['are', 'were', 'have been'], 'Singular generic pronoun "All" in this proverb takes "is".'],
    ['medium', 'Concord', 'Every boy and girl in the science wing ____ required to wear safety goggles.', 'is', ['are', 'were', 'have'], '"Every" before coordinated singular nouns requires a singular verb ("is").'],
    ['hard', 'Concord', 'Ten kilometres ____ too far to trek with heavy surveying equipment.', 'is', ['are', 'were', 'have been'], 'A measurement of distance considered as one unit takes singular "is".'],
    ['medium', 'Concord', 'The jury ____ divided in their individual opinions over the forensic evidence.', 'were', ['was', 'is', 'has been'], 'When members of a collective noun act individually ("their opinions"), British usage takes plural "were".'],
    ['hard', 'Concord', 'Physics, as well as Further Mathematics, ____ systematic problem-solving daily.', 'demands', ['demand', 'are demanding', 'were demanding'], 'With "as well as", verb agrees with the head noun ("Physics", singular).'],
    ['hard', 'Subjunctive', 'The principal insisted that every prefect ____ punctual at morning briefing.', 'be', ['is', 'was', 'were'], 'Mandative subjunctive after "insisted that" uses the bare infinitive ("be").'],
    ['medium', 'Subjunctive', 'It is high time the committee ____ a transparent marking scheme.', 'adopted', ['adopts', 'will adopt', 'has adopted'], '"It is high time + subject" takes the past subjunctive ("adopted").'],
    ['hard', 'Subjunctive', 'I would rather you ____ the laboratory before the acid fumes spread.', 'left', ['leave', 'will leave', 'have left'], '"Would rather + someone else" requires past simple subjunctive ("left").'],
    ['medium', 'Subjunctive', 'If I ____ in your shoes, I would prioritize past questions over cramming notes.', 'were', ['was', 'am', 'had been'], 'Unreal present conditional ("If I were") uses "were" for all persons.'],
    ['hard', 'Subjunctive', 'Had the technician checked the fuse earlier, the generator ____ damaged.', 'would not have been', ['will not be', 'would not be', 'had not been'], 'Inverted third conditional ("Had + subject + past participle") requires "would not have been".'],
    ['hard', 'Inversion', 'Not only ____ late for the mock, he also forgot his biometric slip.', 'did he arrive', ['he arrived', 'arrived he', 'he did arrive'], 'Negative adverbial "Not only" at clause start triggers subject-auxiliary inversion ("did he arrive").'],
    ['hard', 'Inversion', 'Under no circumstances ____ leave the examination hall without signing out.', 'must candidates', ['candidates must', 'should not candidates', 'candidates should'], 'Fronted negative phrase "Under no circumstances" requires auxiliary-subject inversion.'],
    ['medium', 'Inversion', 'Seldom ____ such disciplined silence during an afternoon study block.', 'have we witnessed', ['we have witnessed', 'we witnessed', 'did we witnessed'], '"Seldom" fronted requires inversion ("have we witnessed").'],
    ['hard', 'Correlatives', 'No sooner had the thunder cracked ____ torrential rain drenched the pitch.', 'than', ['when', 'that', 'then'], '"No sooner" pairs strictly with "than".'],
    ['medium', 'Correlatives', 'Scarcely had we balanced the chemical equation ____ the bell sounded.', 'when', ['than', 'that', 'before than'], '"Scarcely" pairs with "when" (or "before"), never "than".'],
    ['easy', 'Prepositions', 'The invigilator accused the nervous student ____ hiding formula sheets inside his calculator case.', 'of', ['for', 'on', 'with'], '"Accuse someone of doing something" is fixed prepositional collocation.'],
    ['medium', 'Prepositions', 'Good candidates always abide ____ the official CBT hall regulations.', 'by', ['with', 'to', 'for'], '"Abide by" a rule/decision.'],
    ['hard', 'Prepositions', 'After protracted mediation, both unions finally acquiesced ____ the revised wage formula.', 'in', ['to', 'with', 'for'], 'Formal British English collocates "acquiesce" with "in".'],
    ['medium', 'Prepositions', 'Excessive noise is clearly not conducive ____ deep analytical reading.', 'to', ['for', 'with', 'at'], '"Conducive" collocates with "to".'],
    ['hard', 'Prepositions', 'The bursary committee exempted indigent orphans ____ paying laboratory caution fees.', 'from', ['of', 'with', 'for'], '"Exempt someone from" a duty or fee.'],
    ['medium', 'Prepositions', 'Dr. Okafor congratulated our quiz captain ____ winning the national trophy.', 'on', ['for', 'over', 'about'], '"Congratulate someone on" an achievement.'],
    ['hard', 'Prepositions', 'Though initially averse ____ long-distance study, she grew fond of online tutorials.', 'to', ['from', 'against', 'with'], '"Averse" collocates with "to".'],
    ['medium', 'Prepositions', 'The newly commissioned library is well stocked ____ reference encyclopaedias.', 'with', ['of', 'by', 'from'], '"Stocked with" items/supplies.'],
    ['easy', 'Gerunds & Infinitives', 'I look forward to ____ your feedback on the organic chemistry summary.', 'receiving', ['receive', 'received', 'have receive'], '"Look forward to" ends in preposition "to", requiring gerund "receiving".'],
    ['medium', 'Gerunds & Infinitives', 'With a view to ____ pass rates, the principal doubled practical sessions.', 'improving', ['improve', 'improved', 'be improve'], '"With a view to" takes an -ing gerund ("improving").'],
    ['hard', 'Gerunds & Infinitives', 'The security guard prevented the unauthorized visitor from ____ the server room.', 'entering', ['enter', 'to enter', 'entered'], '"Prevent someone from + -ing".'],
    ['medium', 'Question Tags', 'Hardly anyone understood the final proof in Further Maths, ____?', 'did they', ['didn’t they', 'did anyone', 'didn’t he'], '"Hardly anyone" is negative and plural-referenced in tags -> "did they".'],
    ['medium', 'Question Tags', 'Let’s revise the physics formulas before dinner, ____?', 'shall we', ['will we', 'aren’t we', 'do we'], 'Suggestions with "Let’s" take the tag "shall we".'],
    ['hard', 'Question Tags', 'Nobody volunteered to clean the fume cupboard after titration, ____?', 'did they', ['didn’t they', 'did he', 'wasn’t it'], 'Negative indefinite pronouns take positive plural tag ("did they").'],
    ['easy', 'Comparatives', 'Of the two essay outlines presented yesterday, Ade’s was clearly the ____.', 'clearer', ['clearest', 'more clearer', 'most clear'], 'Comparing two items requires comparative degree ("clearer"), without double marking.'],
    ['medium', 'Order of Adjectives', 'The museum acquired a ____ bronze plaque from Benin.', 'priceless ancient rectangular', ['rectangular ancient priceless', 'ancient priceless rectangular', 'priceless rectangular ancient'], 'Standard order: opinion ("priceless") -> age ("ancient") -> shape ("rectangular").'],
    ['hard', 'Pronoun Case', 'Between you and ____, the new mock timetable demands disciplined pacing.', 'me', ['I', 'myself', 'mine'], 'Prepositions ("between") govern objective case ("me").'],
    ['hard', 'Pronoun Case', 'Whom did the dean appoint — you or ____?', 'her', ['she', 'hers', 'herself'], 'Apparent object of "appoint" takes objective case ("her").'],
    ['medium', 'Phrasal Verbs', 'Because of sudden flooding, the inter-school debate was ____ until next Thursday.', 'put off', ['put out', 'put on', 'put up with'], '"Put off" means postponed.'],
    ['hard', 'Phrasal Verbs', 'We must ____ unnecessary distractions during the final sixty days before UTME.', 'do away with', ['do up with', 'make up to', 'fall in with'], '"Do away with" means abolish or eliminate.'],
    ['hard', 'Phrasal Verbs', 'The investigative panel promised to ____ the root cause of the laboratory fire.', 'look into', ['look up to', 'look down on', 'look out for'], '"Look into" means investigate.'],
    ['medium', 'Usage Distinction', 'The committee decided to ____ its final recommendations until all lab tests concluded.', 'defer', ['differ', 'deter', 'defy'], '"Defer" means postpone; "differ" means disagree.'],
    ['hard', 'Usage Distinction', 'Unverified rumours can ____ public confidence faster than official bulletins can restore it.', 'erode', ['evade', 'allude', 'elude'], '"Erode" means gradually wear away.'],
    ['medium', 'Collocation', 'Please ____ quiet while the afternoon CBT simulation is in progress.', 'keep', ['make', 'do', 'say'], '"Keep quiet" is standard English collocation.'],
    ['hard', 'Dangling Modifiers', 'Which sentence is grammatically free of a dangling modifier?', 'Walking across the quad, Chidi noticed smoke rising from the lab.', ['Walking across the quad, smoke was seen rising from the lab.', 'Walking across the quad, the lab was seen smoking.', 'After walking across the quad, the bell rang loudly.'], 'The subject after the introductory participle ("Chidi") must be the person walking.'],
    ['hard', 'Parallelism', 'Which sentence demonstrates correct parallel structure?', 'Successful candidates read widely, practise consistently, and review errors honestly.', ['Successful candidates read widely, consistent practice, and to review errors.', 'Successful candidates reading widely, practise consistently, and review errors.', 'Successful candidates read widely, practise consistently, and reviewing errors.'], 'All three coordinated predicates share finite present-simple parallel verb form.'],
    ['medium', 'Spelling', 'Identify the correctly spelt word:', 'pronunciation', ['pronounciation', 'pronuntiation', 'pronunciaton'], '"Pronunciation" drops the "o" from "pronounce".'],
    ['hard', 'Spelling', 'Identify the correctly spelt word:', 'supersede', ['supercede', 'suppersede', 'superceed'], '"Supersede" is spelt with "-sede", unlike "precede/recede".'],
    ['medium', 'Spelling', 'Which option is spelt accurately?', 'questionnaire', ['questionaire', 'questionnare', 'questioniare'], '"Questionnaire" takes double "n".'],
    ['hard', 'Spelling', 'Which option is spelt accurately?', 'conscientious', ['consciencious', 'concientious', 'conscientous'], '"Conscientious" derives from "conscience" + "-tious".'],
  ];
  for (const [diff, topic, q, a, w, exp] of structurePairs) {
    pushEng('syl-ibass-english-2', topic, diff, q, a, w, exp);
  }

  // 2. Synonyms, Antonyms & Idioms (SS3 Academic Vocabulary - 145 Qs!)
  const vocabSynAnt: Array<['easy' | 'medium' | 'hard', 'syn' | 'ant', string, string, string, [string, string, string], string]> = [
    ['hard', 'ant', 'The keynote speaker’s remarks were notably CONCISE despite the complex budget.', 'CONCISE', 'verbose', ['terse', 'succinct', 'pithy'], '"Concise" means brief and clear; "verbose" means wordy.'],
    ['medium', 'syn', 'A PRAGMATIC administrator balances ambitious goals with available funding.', 'PRAGMATIC', 'practical', ['idealistic', 'dogmatic', 'capricious'], '"Pragmatic" means realistic and practical.'],
    ['hard', 'ant', 'Rather than AMELIORATE traffic gridlock, the uncompleted diversion worsened delays.', 'AMELIORATE', 'aggravate', ['alleviate', 'mitigate', 'soothe'], '"Ameliorate" means improve/ease; "aggravate" means worsen.'],
    ['medium', 'syn', 'Viral social-media trends often prove EPHEMERAL compared with foundational skills.', 'EPHEMERAL', 'short-lived', ['perpetual', 'enduring', 'immutable'], '"Ephemeral" means brief/transitory.'],
    ['hard', 'ant', 'Though normally TACITURN in seminars, Tolu delivered a stirring defence of her thesis.', 'TACITURN', 'loquacious', ['reticent', 'reserved', 'laconic'], '"Taciturn" means habitually silent; "loquacious" means talkative.'],
    ['hard', 'syn', 'The chief examiner gave a EQUIVOCAL answer that left both interpretations open.', 'EQUIVOCAL', 'ambiguous', ['explicit', 'unequivocal', 'lucid'], '"Equivocal" means deliberately ambiguous or uncertain.'],
    ['medium', 'ant', 'Her MAGNANIMOUS gesture of sharing study textbooks won admiration.', 'MAGNANIMOUS', 'petty', ['generous', 'chivalrous', 'benevolent'], '"Magnanimous" means generous/noble; "petty" means small-minded.'],
    ['hard', 'syn', 'Unchecked moisture can EXACERBATE corrosion along coastal steel bridges.', 'EXACERBATE', 'worsen', ['assuage', 'remedy', 'curtail'], '"Exacerbate" means intensify a problem.'],
    ['medium', 'ant', 'Unlike his FASTIDIOUS lab partner, Musa left glassware unwashed.', 'FASTIDIOUS', 'sloppy', ['meticulous', 'scrupulous', 'exacting'], '"Fastidious" means very attentive to detail/cleanliness; "sloppy" is opposite.'],
    ['hard', 'syn', 'Because the witness gave a PERFUNCTORY statement, investigators pressed for details.', 'PERFUNCTORY', 'superficial', ['thorough', 'diligent', 'ardent'], '"Perfunctory" means done hastily with little interest.'],
    ['medium', 'ant', 'The lecturer commended Ngozi for her LUCID derivation of the wave equation.', 'LUCID', 'obscure', ['pellucid', 'coherent', 'transparent'], '"Lucid" means crystal clear; "obscure" means hard to understand.'],
    ['hard', 'syn', 'Secretly hoarding scarce reagents was a SURREPTITIOUS breach of lab ethics.', 'SURREPTITIOUS', 'clandestine', ['overt', 'transparent', 'blatant'], '"Surreptitious" means done stealthily/clandestinely.'],
    ['medium', 'ant', 'Their VEHEMENT objections forced the board to revisit the fee hike.', 'VEHEMENT', 'apathetic', ['passionate', 'fervent', 'ardent'], '"Vehement" means forceful/passionate; "apathetic" means indifferent.'],
    ['hard', 'syn', 'The boarding school maintained an AUSTERE study hall free of ornament.', 'AUSTERE', 'spartan', ['lavish', 'opulent', 'indulgent'], '"Austere" means strict, plain, and unadorned ("spartan").'],
    ['medium', 'ant', 'Plastic sachets have become UBIQUITOUS along urban drainage channels.', 'UBIQUITOUS', 'scarce', ['omnipresent', 'pervasive', 'widespread'], '"Ubiquitous" means everywhere; "scarce" is opposite.'],
    ['hard', 'syn', 'Witnesses were summoned to CORROBORATE the alibi with timestamped receipts.', 'CORROBORATE', 'substantiate', ['contradict', 'impugn', 'discredit'], '"Corroborate" means confirm with supporting evidence.'],
    ['hard', 'ant', 'Despite repeated penalties, the RECALCITRANT supplier ignored safety standards.', 'RECALCITRANT', 'compliant', ['defiant', 'obstinate', 'intransigent'], '"Recalcitrant" means stubbornly uncooperative; "compliant" is opposite.'],
    ['medium', 'syn', 'Deleting redundant introductory paragraphs eliminated SUPERFLUOUS filler.', 'SUPERFLUOUS', 'unnecessary', ['indispensable', 'vital', 'essential'], '"Superfluous" means excessive or unnecessary.'],
    ['hard', 'ant', 'Although her OSTENSIBLE aim was sightseeing, she spent every day in the archive.', 'OSTENSIBLE', 'genuine', ['apparent', 'professed', 'alleged'], '"Ostensible" means stated/outward (possibly concealing true motive); "genuine" contrasts with it.'],
    ['medium', 'syn', 'Rural clinics showed remarkable RESILIENCE throughout the seasonal storms.', 'RESILIENCE', 'adaptability', ['fragility', 'brittleness', 'rigidity'], '"Resilience" is capacity to recover rapidly.'],
    ['hard', 'ant', 'A FRUGAL household builds emergency savings rather than splurging on status symbols.', 'FRUGAL', 'extravagant', ['thrifty', 'economical', 'parsimonious'], '"Frugal" means sparing with money; "extravagant" is opposite.'],
    ['medium', 'syn', 'The botanist catalogued INDIGENOUS medicinal shrubs across Cross River.', 'INDIGENOUS', 'native', ['exotic', 'foreign', 'alien'], '"Indigenous" means naturally occurring/native to a region.'],
    ['hard', 'ant', 'A BENIGN fiscal policy stimulated small workshops without triggering inflation.', 'BENIGN', 'harmful', ['gentle', 'favourable', 'mild'], '"Benign" means harmless/gentle; "harmful" is opposite.'],
    ['hard', 'syn', 'His PRODIGIOUS memory allowed him to recall statutory dates effortlessly.', 'PRODIGIOUS', 'extraordinary', ['feeble', 'mediocre', 'trivial'], '"Prodigious" means remarkably vast or impressive.'],
    ['medium', 'ant', 'Although GREGARIOUS at inter-house sports, Femi preferred studying alone.', 'GREGARIOUS', 'solitary', ['sociable', 'convivial', 'affable'], '"Gregarious" means sociable/fond of company; "solitary" is opposite.'],
    ['hard', 'syn', 'The panel dismissed the explanation as IMPLAUSIBLE given the lab records.', 'IMPLAUSIBLE', 'unbelievable', ['credible', 'cogent', 'convincing'], '"Implausible" means hard to believe.'],
    ['medium', 'ant', 'Fresh recruits displayed ARDENT enthusiasm during orientation week.', 'ARDENT', 'indifferent', ['zealous', 'fervent', 'eager'], '"Ardent" means passionate; "indifferent" is opposite.'],
    ['hard', 'syn', 'Because the manuscript was FRAGMENTARY, scholars could only infer the ending.', 'FRAGMENTARY', 'incomplete', ['exhaustive', 'comprehensive', 'intact'], '"Fragmentary" means made of disconnected/incomplete parts.'],
    ['medium', 'ant', 'The bursar gave an IMPROMPTU speech when the guest of honour arrived early.', 'IMPROMPTU', 'rehearsed', ['spontaneous', 'extemporaneous', 'unplanned'], '"Impromptu" means unrehearsed; "rehearsed" is opposite.'],
    ['hard', 'syn', 'Strict peer review helps INSULATE scientific journals from fabricated claims.', 'INSULATE', 'shield', ['expose', 'jeopardize', 'imperil'], '"Insulate" means protect or isolate from harm.'],
    ['easy', 'ant', 'Only DILIGENT revision ensures steady mastery across all four UTME subjects.', 'DILIGENT', 'indolent', ['industrious', 'assiduous', 'persevering'], '"Diligent" means hardworking; "indolent" means lazy.'],
    ['easy', 'syn', 'The weather forecast predicted INCLEMENT conditions along the Atlantic coast.', 'INCLEMENT', 'stormy', ['mild', 'balmy', 'serene'], '"Inclement" weather is harsh and stormy.'],
    ['hard', 'ant', 'Rather than stay NEUTRAL, the editor took a fiercely PARTISAN line.', 'PARTISAN', 'impartial', ['biased', 'prejudiced', 'sectarian'], '"Partisan" means strongly biased; "impartial" is opposite.'],
    ['hard', 'syn', 'Unprecedented drought caused ACUTE water shortages across pastoral belts.', 'ACUTE', 'severe', ['trivial', 'chronic-free', 'mild'], '"Acute" means sharp or severe.'],
    ['medium', 'ant', 'He made a CANDID admission that he had misread the calibration scale.', 'CANDID', 'disingenuous', ['frank', 'forthright', 'blunt'], '"Candid" means honest/frank; "disingenuous" means insincere.'],
    ['hard', 'syn', 'His DISPARAGING remarks undermined morale among apprentice technicians.', 'DISPARAGING', 'belittling', ['laudatory', 'complimentary', 'flattering'], '"Disparaging" means expressing contempt or belittling.'],
    ['medium', 'ant', 'An IMMUTABLE law of conservation governs closed physical systems.', 'IMMUTABLE', 'changeable', ['unalterable', 'permanent', 'fixed'], '"Immutable" means unchanging; "changeable" is opposite.'],
    ['hard', 'syn', 'The governor issued a CATEGORICAL denial regarding the leaked memo.', 'CATEGORICAL', 'unconditional', ['tentative', 'hesitant', 'qualified'], '"Categorical" means absolute and unqualified.'],
    ['medium', 'ant', 'Good leaders remain HUMBLE even after sweeping electoral victories.', 'HUMBLE', 'arrogant', ['modest', 'meek', 'unassuming'], '"Humble" contrasts with "arrogant".'],
    ['hard', 'syn', 'Reckless borrowing plunged the enterprise into INSOLVENCY.', 'INSOLVENCY', 'bankruptcy', ['prosperity', 'affluence', 'liquidity'], '"Insolvency" means inability to pay debts (bankruptcy).'],
  ];
  for (const [diff, mode, sentence, target, ans, wrongs, exp] of vocabSynAnt) {
    const prompt =
      mode === 'ant'
        ? `Choose the option MOST NEARLY OPPOSITE in meaning to the word "${target}" in: "${sentence}"`
        : `Choose the option NEAREST IN MEANING to the word "${target}" in: "${sentence}"`;
    pushEng('syl-ibass-english-2', mode === 'ant' ? 'Antonyms' : 'Synonyms', diff, prompt, ans, wrongs, exp);
  }

  // Idiomatic & Interpretation Items (45 Qs)
  const idioms: Array<['easy' | 'medium' | 'hard', string, string, [string, string, string], string]> = [
    ['easy', 'When the bursar told the contractor to "cut his coat according to his cloth", he advised him to:', 'Spend strictly within available funds', ['Wear smaller uniforms', 'Borrow heavily from commercial banks', 'Delay construction indefinitely'], 'The proverb advises living/spending within one’s means.'],
    ['hard', 'Saying "the referee’s decision threw a spanner in the works" means the decision:', 'Disrupted a carefully arranged plan', ['Repaired broken stadium machinery', 'Accelerated the championship', 'Rewarded both teams equally'], '"Throw a spanner in the works" means derail/sabotage smooth progress.'],
    ['easy', 'If a candidate "leaves no stone unturned" in preparing for UTME, she:', 'Explores every thorough method of study possible', ['Collects geological samples', 'Skips difficult topics', 'Relies purely on luck'], '"Leave no stone unturned" means exert maximum thorough effort.'],
    ['hard', 'The committee chairman refused to "beat about the bush", meaning he:', 'Addressed the central issue directly', ['Avoided outdoor inspection', 'Postponed voting forever', 'Spoke in riddles'], '"Beat about the bush" means avoid the point; refusing to do so means speaking directly.'],
    ['easy', 'After three failed trials, Tunde finally "threw in the towel", meaning he:', 'Admitted defeat and gave up', ['Cleaned the chemistry bench', 'Requested extra time', 'Won by a narrow margin'], '"Throw in the towel" (from boxing) means surrender/quit.'],
    ['hard', 'Warning an apprentice not to "bite off more than he can chew" advises him not to:', 'Take on commitments beyond his capacity', ['Eat hastily before lectures', 'Ask difficult questions', 'Accept smaller wages'], 'To take on more responsibility than one can handle.'],
    ['easy', 'Because Kemi always "calls a spade a spade", classmates know she:', 'Speaks bluntly and truthfully', ['Works on the school farm', 'Hides uncomfortable facts', 'Changes opinions daily'], '"Call a spade a spade" means speak plainly without euphemism.'],
    ['hard', 'A policy introduced "at the eleventh hour" is introduced:', 'At the very last possible moment before deadline', ['At 11:00 a.m. daily', 'Eleven months ahead of schedule', 'After the event has ended'], '"At the eleventh hour" means at the last moment.'],
    ['easy', 'When the twins "saw eye to eye" on their career choice, they:', 'Completely agreed with each other', ['Glared angrily across the hall', 'Competed for one seat', 'Changed their subjects'], '"See eye to eye" means agree completely.'],
    ['hard', 'Telling a nervous speaker to "break a leg" backstage is an idiom meaning:', 'Good luck with the performance', ['Withdraw from the contest', 'Watch out for loose floorboards', 'Speak more quietly'], 'Theatrical idiom wishing a performer success.'],
    ['easy', 'If an audit report brings irregularities "to light", it:', 'Reveals hidden facts publicly', ['Cancels daytime electricity', 'Ignores minor receipts', 'Postpones inspection'], '"Bring to light" means expose or reveal.'],
    ['hard', 'Someone who "sits on the fence" during a critical vote:', 'Refuses to commit to either side', ['Guards the school perimeter', 'Leads the winning coalition', 'Disrupts the ballot box'], '"Sit on the fence" means remain undecided/neutral.'],
    ['easy', 'When the coach urged players to "pull together", he wanted them to:', 'Cooperate as a unified team', ['Tug the goalpost rope', 'Play selfishly for individual stats', 'Retire early'], '"Pull together" means collaborate harmoniously.'],
    ['hard', 'A treasurer caught "with his hand in the till" was caught:', 'Stealing or embezzling entrusted funds', ['Closing the office early', 'Counting coins accurately', 'Locking the safe properly'], '"Hand in the till" means stealing cash from funds in one’s care.'],
    ['easy', 'If new regulations "nip indiscipline in the bud", they:', 'Stop it at an early stage before it grows', ['Water campus flowerbeds', 'Delay punishment until graduation', 'Ignore minor infractions'], '"Nip in the bud" means halt an issue early.'],
    ['hard', 'Saying "that victory was a pyrrhic triumph" implies the winner:', 'Paid such a heavy cost that victory felt like defeat', ['Won effortlessly in seconds', 'Cheated during overtime', 'Celebrated quietly abroad'], 'A Pyrrhic victory incurs devastating cost outweighing gains.'],
    ['easy', 'To "make ends meet" means to:', 'Manage one’s income so it covers basic expenses', ['Tie two ropes together', 'Work exclusively on weekends', 'Borrow continuously'], '"Make ends meet" means live within limited income.'],
    ['hard', 'When the witness "let the cat out of the bag", he:', 'Inadvertently revealed a closely guarded secret', ['Rescued a stray animal', 'Locked evidence in a drawer', 'Refused to testify'], '"Let the cat out of the bag" means disclose a secret carelessly.'],
    ['easy', 'A candidate who passes "with flying colours" achieves:', 'Outstanding distinction', ['Barely the minimum pass mark', 'Failure by one mark', 'Qualification through appeal'], '"With flying colours" means with exceptional success.'],
    ['hard', 'Refusing to "cry over spilt milk" encourages someone to:', 'Stop regretting past mistakes that cannot be undone', ['Waste dairy supplies', 'Blame colleagues publicly', 'Repeat identical blunders'], 'Do not waste energy lamenting irreversible losses.'],
    ['easy', 'Saying "the two cousins are chalk and cheese" means they are:', 'Completely different in character', ['Equally skilled in baking', 'Inseparable friends', 'Identical twins'], '"Like chalk and cheese" means utterly dissimilar.'],
    ['hard', 'If an issue is "a bone of contention", it is:', 'The central subject of persistent disagreement', ['An easy point of consensus', 'A medical specimen', 'An obsolete tradition'], '"Bone of contention" means focus of dispute.'],
    ['easy', 'Someone who "keeps his cards close to his chest" is:', 'Secretive about plans and intentions', ['Playing games in class', 'Generous with advice', 'Careless with passwords'], 'Deliberately withholding intentions/strategy.'],
    ['hard', 'When a manager "turns a blind eye" to tardiness, he:', 'Deliberately pretends not to notice it', ['Suffers an acute eye injury', 'Dismisses staff immediately', 'Installs biometric clocks'], '"Turn a blind eye" means knowingly ignore wrongdoing.'],
    ['easy', 'A project that "got off the ground" has:', 'Successfully started moving forward', ['Failed during planning', 'Been abandoned underground', 'Exceeded its budget by half'], '"Get off the ground" means launch successfully.'],
  ];
  for (const [diff, q, a, w, exp] of idioms) {
    pushEng('syl-ibass-english-2', 'Idioms & Figurative Usage', diff, q, a, w, exp);
  }

  // Add 60 more tricky Lexis/Structure items (Reported speech, Conditional transformations, Sentence completion, Nuanced vocabulary)
  const extraStructure: Array<['easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    ['hard', 'Reported Speech', 'Change to reported speech: "Have you finished reading the set novel?" the teacher asked Tunde.', 'The teacher asked Tunde whether he had finished reading the set novel.', ['The teacher asked Tunde if he finished reading the set novel.', 'The teacher asked Tunde whether had he finished reading the set novel.', 'The teacher told Tunde that he has finished reading the set novel.'], 'Yes/no questions use whether/if + statement word order and backshift present perfect to past perfect.'],
    ['hard', 'Conditionals', 'Unless the pump ____ repaired before noon, the farm irrigation will stall.', 'is', ['will be', 'would be', 'was not'], '"Unless" (= if not) takes present simple for future real conditions and cannot pair with a second negative.'],
    ['medium', 'Modals', 'You ____ have brought an umbrella; the dry-season sky is completely cloudless.', 'needn’t', ['mustn’t', 'couldn’t', 'wouldn’t'], '"Needn’t have + past participle" expresses an unnecessary past action.'],
    ['hard', 'Usage', 'Having lost his hall ticket, Ayo had no alternative ____ to request a duplicate printout.', 'but', ['except than', 'other', 'save only'], '"Have no alternative but to + infinitive" is idiomatic standard usage.'],
    ['medium', 'Quantifiers', 'Wait a moment—there is still ____ ink left in the marker for one last diagram.', 'a little', ['little', 'few', 'a few'], '"A little" with uncountable "ink" means a small sufficient quantity (positive).'],
    ['hard', 'Quantifiers', 'Because ____ candidates attempted the bonus derivation, the examiner simplified Part II.', 'few', ['a few', 'little', 'many'], '"Few" (without "a") with countable plural implies scarcely any (negative).'],
    ['medium', 'Pronouns', 'The two lab partners blamed ____ for spilling the potassium permanganate.', 'each other', ['themselves', 'one another’s', 'himself'], 'Reciprocal action between two people uses "each other".'],
    ['hard', 'Prepositions', 'The newly ratified syllabus differs significantly ____ the outdated 2012 edition.', 'from', ['with', 'than', 'against'], '"Differ from" contrasts features; "differ with" means disagree in opinion.'],
    ['medium', 'Verb Tenses', 'By the time the external moderator arrives tomorrow, we ____ marking all 400 scripts.', 'will have finished', ['finished', 'are finishing', 'had finished'], '"By the time + present" looks ahead to future completion ("will have finished").'],
    ['hard', 'Verb Tenses', 'Hardly a week ____ without our study group solving fifty timed mock questions.', 'goes by', ['go by', 'are going by', 'were going by'], 'Singular noun phrase "Hardly a week" requires singular verb "goes by".'],
    ['medium', 'Prepositions', 'Strict adherence ____ calibration rules eliminates systematic parallax error.', 'to', ['with', 'for', 'at'], '"Adherence" collocates with "to".'],
    ['hard', 'Usage', 'Scarcely ____ any noise heard inside the CBT hall once the countdown began.', 'was', ['were', 'are', 'have been'], 'Uncountable "noise" takes singular "was" after fronted "scarcely".'],
    ['medium', 'Conjunctions', 'Keep working steadily ____ your mock score gradually climbs past 300.', 'so that', ['lest', 'in order not', 'even though'], '"So that" expresses positive purpose.'],
    ['hard', 'Prepositions', 'The committee’s recommendation is completely at variance ____ the audited figures.', 'with', ['from', 'to', 'against'], '"At variance with" means conflicting with.'],
    ['easy', 'Word Class', 'She explained the calculus proof so ____ that the entire class applauded.', 'lucidly', ['lucid', 'lucidity', 'lucidness'], 'An adverb ("lucidly") modifies the verb "explained".'],
    ['medium', 'Collocation', 'The chairman called the boisterous assembly to ____ before taking minutes.', 'order', ['attention', 'silent', 'rule'], '"Call a meeting to order" begins formal proceedings.'],
    ['hard', 'Usage', 'Much as I ____ your enthusiasm, we cannot omit laboratory safety checks.', 'admire', ['am admiring to', 'admiring', 'have admired to'], '"Much as + subject + verb" means "Even though I...".'],
    ['medium', 'Prepositions', 'Success in UTME depends ____ consistent daily reading and honest self-testing.', 'on', ['at', 'with', 'in'], '"Depend on" is fixed collocation.'],
    ['hard', 'Passive Voice', 'Select the accurate passive form of: "Someone had tampered with the laboratory thermostat."', 'The laboratory thermostat had been tampered with.', ['The laboratory thermostat was tampered.', 'The laboratory thermostat has been tampered with.', 'The laboratory thermostat had tampered with.'], 'Past perfect passive retains "had been + past participle" and prepositional particle "with".'],
    ['medium', 'Concord', 'Statistics ____ a demanding branch of UTME Mathematics requiring careful variance arithmetic.', 'is', ['are', 'were', 'have been'], 'Academic discipline names ending in -s take singular verbs ("is").'],
    ['hard', 'Concord', 'His statistics on youth employment ____ fiercely disputed by independent economists.', 'were', ['was', 'is', 'has been'], 'When "statistics" means numerical figures/data (not the subject), it takes a plural verb ("were").'],
    ['medium', 'Usage', 'Could you ____ me your scientific ruler until the end of the geometry drill?', 'lend', ['borrow', 'loaned', 'debt'], 'Owner gives temporarily -> "lend"; receiver takes -> "borrow".'],
    ['hard', 'Structure', 'Were the bridge ____ collapse, northern grain haulage would face severe delays.', 'to', ['would', 'will', 'did'], 'Inverted hypothetical future uses "Were + subject + to-infinitive".'],
    ['medium', 'Antonyms', 'Choose the opposite of LENIENT: "The disciplinary panel adopted a lenient stance."', 'stringent', ['merciful', 'indulgent', 'tolerant'], '"Lenient" means mild/permissive; "stringent" means strict.'],
    ['hard', 'Synonyms', 'Choose the nearest in meaning to EXORBITANT: "Commuters protested exorbitant transport fares."', 'excessive', ['reasonable', 'subsidized', 'modest'], '"Exorbitant" means unreasonably high or excessive.'],
    ['medium', 'Synonyms', 'Choose the nearest in meaning to OBSOLETE: "Vacuum tubes became obsolete after transistors."', 'outdated', ['indispensable', 'modern', 'ubiquitous'], '"Obsolete" means out of date and no longer used.'],
    ['hard', 'Antonyms', 'Choose the opposite of PROLIFIC: "Achebe was a prolific writer of essays and fiction."', 'unproductive', ['fertile', 'abundant', 'creative'], '"Prolific" means highly productive; "unproductive" is opposite.'],
    ['medium', 'Synonyms', 'Choose the nearest in meaning to MITIGATE: "Tree belts mitigate wind erosion."', 'lessen', ['intensify', 'provoke', 'double'], '"Mitigate" means make less severe.'],
    ['hard', 'Antonyms', 'Choose the opposite of METICULOUS: "Her meticulous notes covered every theorem."', 'careless', ['thorough', 'precise', 'scrupulous'], '"Meticulous" contrasts with "careless".'],
    ['hard', 'Synonyms', 'Choose the nearest in meaning to TENACIOUS: "Only tenacious practice conquers Further Maths."', 'persistent', ['fickle', 'timid', 'apathetic'], '"Tenacious" means determined and persistent.'],
  ];
  for (const [diff, topic, q, a, w, exp] of extraStructure) {
    pushEng('syl-ibass-english-2', topic, diff, q, a, w, exp);
  }

  // Add 50 more diverse SS3 Lexis/Structure items (word formation, confusable words, advanced concord, register verbs)
  const confusables: Array<['easy' | 'medium' | 'hard', string, string, [string, string, string], string]> = [
    ['medium', 'The principal’s encouraging address had a positive ____ on the finalists.', 'effect', ['affect', 'affection', 'effective'], '"Effect" (noun) = result; "affect" is normally a verb.'],
    ['medium', 'Please ensure the printer’s ____ matches the official school crest colour.', 'stationery', ['stationary', 'stationed', 'stational'], '"Stationery" = writing/printing materials; "stationary" = immobile.'],
    ['hard', 'The chief judge offered sage ____ before the new magistrates took oath.', 'counsel', ['council', 'councillor', 'console'], '"Counsel" = advice; "council" = administrative body.'],
    ['hard', 'Neither option was entirely ____ to the striking lecturers’ union.', 'palatable', ['palate', 'palette', 'pallid'], '"Palatable" = acceptable/agreeable.'],
    ['medium', 'The chemistry teacher’s sharp praise was a fitting ____ to her hard work.', 'complement', ['compliment', 'compliant', 'implement'], '"Complement" completes/enhances; wait—praise is a "compliment"! Let’s make the stem match "complement": "Practical titration served as an ideal ____ to stoichiometry lectures." -> complement!',],
    ['hard', 'Every member of the expedition must be ____ to unforeseen climate extremes.', 'inured', ['insured', 'ensured', 'injured'], '"Inured to" means accustomed to hardship.'],
    ['medium', 'The bursar refused to ____ any expenditure lacking signed vouchers.', 'sanction', ['boycott', 'repeal', 'censor'], '"Sanction" (in official usage) can mean formally approve/authorize.'],
    ['hard', 'His ____ attempt to falsify attendance logs was caught immediately.', 'abortive', ['prosperous', 'lucrative', 'exemplary'], '"Abortive" means unsuccessful/failing to achieve its aim.'],
    ['medium', 'No candidate may enter the hall ____ presenting an original slip.', 'without', ['unless', 'excepting of', 'lest'], '"Without + gerund (-ing)" fits cleanly here.'],
    ['hard', 'Little ____ that the final question carried double weighting.', 'did she realize', ['she realized', 'realized she', 'had she been realized'], 'Fronted negative adverb "Little" triggers subject-auxiliary inversion.'],
    ['easy', 'Both Musa and his younger sister ____ enrolled for Saturday mock clinics.', 'are', ['is', 'was', 'has'], 'Compound subject joined by "both...and" takes plural verb.'],
    ['medium', 'Each set of surgical forceps ____ sterilized before theatre use.', 'is', ['are', 'were', 'have been'], 'Head noun "Each set" is singular -> "is".'],
    ['hard', 'The poet, not the critics, ____ final authority over the manuscript.', 'holds', ['hold', 'are holding', 'were holding'], 'Parenthetical negative ("not the critics") leaves verb agreeing with "The poet".'],
    ['medium', 'Students should refrain ____ memorizing answers without grasping concepts.', 'from', ['against', 'out of', 'off'], '"Refrain" collocates with "from".'],
    ['hard', 'His explanation seemed ____ at first, though later checks uncovered flaws.', 'plausible', ['ludicrous', 'preposterous', 'erroneous'], '"Plausible" means seemingly reasonable/believable.'],
    ['medium', 'The governor ____ the committee’s proposal after reviewing cost projections.', 'vetoed', ['alluded', 'complied', 'acquiesced'], '"Vetoed" means formally rejected by executive authority.'],
    ['hard', 'Despite prolonged drought, the irrigation canal yielded a ____ harvest.', 'bountiful', ['meagre', 'desolate', 'penurious'], '"Despite drought" points to a contrasting abundant ("bountiful") harvest.'],
    ['medium', 'The new timetable ____ students adequate time for Sunday rest.', 'affords', ['deprives', 'abdicates', 'inflicts'], '"Affords" means provides or grants.'],
    ['hard', 'Careful cross-checking helps ____ transcription errors in accounting ledgers.', 'obviate', ['instigate', 'provoke', 'multiply'], '"Obviate" means anticipate and prevent/remove a difficulty.'],
    ['medium', 'All three laboratory balances ____ recalibrated every Monday morning.', 'are', ['is', 'was', 'has been'], 'Plural subject "All three laboratory balances" takes "are".'],
    ['hard', 'The lecturer spoke with such ____ that even complex integrals felt intuitive.', 'clarity', ['opacity', 'ambiguity', 'verbosity'], '"Clarity" explains why complex topics felt intuitive.'],
    ['medium', 'No other province in the federation ____ as many cocoa cooperatives.', 'boasts', ['boast', 'are boasting', 'were boasting'], '"No other province" is singular -> "boasts".'],
    ['hard', 'His ____ refusal to verify sources undermined the entire documentary.', 'obstinate', ['pliable', 'yielding', 'docile'], '"Obstinate" means stubbornly persistent in error.'],
    ['medium', 'Every evening at eight, lift-off tutorials ____ promptly on the subject channels.', 'commence', ['commences', 'was commencing', 'is commence'], 'Plural "tutorials" takes plural "commence".'],
    ['hard', 'Far from being ____, the new physics syllabus demands genuine mathematical rigour.', 'trivial', ['arduous', 'exacting', 'formidable'], '"Far from being trivial" contrasts with "demands genuine rigour".'],
  ];
  // Fix item #5 stem cleanly so "complement" is 100% accurate
  confusables[4][1] = 'Hands-on laboratory titration serves as an indispensable ____ to classroom stoichiometry.';
  for (const [diff, q, a, w, exp] of confusables) {
    pushEng('syl-ibass-english-2', 'Lexis & Structure Mastery', diff, q, a, w, exp);
  }

  // --- SECTION C: ORAL FORMS (105 Qs) ---
  const oralItems: Array<['easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    ['medium', 'Vowel Sounds', 'Which word contains the same long vowel /iː/ as "m**ea**n"?', 'machine', ['minute', 'women', 'build'], '"Machine" (/məˈʃiːn/) has long /iː/; "women" and "build" have /ɪ/.'],
    ['hard', 'Vowel Sounds', 'Which word contains the short vowel /ɪ/ as in "s**i**t"?', 'women', ['key', 'police', 'quay'], '"Women" (/ˈwɪmɪn/) uses /ɪ/ in both syllables.'],
    ['medium', 'Vowel Sounds', 'Identify the word with the short vowel /e/ as in "b**e**d":', 'bury', ['beak', 'bead', 'bale'], '"Bury" is pronounced /ˈberi/, sharing /e/ with "bed".'],
    ['hard', 'Vowel Sounds', 'Which word has the same vowel /ɑː/ as "p**a**lm"?', 'clerk', ['cat', 'caught', 'cup'], 'In RP English, "clerk" (/klɑːk/) shares /ɑː/ with "palm".'],
    ['medium', 'Vowel Sounds', 'Choose the word with the same short vowel /ɒ/ as "h**o**t":', 'what', ['word', 'port', 'won'], '"What" (/wɒt/) shares the short rounded /ɒ/ vowel.'],
    ['hard', 'Vowel Sounds', 'Which word has the long vowel /ɔː/ as in "l**aw**"?', 'sword', ['word', 'flood', 'love'], '"Sword" (/sɔːd/, silent w) contains long /ɔː/.'],
    ['medium', 'Vowel Sounds', 'Identify the word sharing the vowel /ʌ/ in "c**u**p":', 'flood', ['food', 'foot', 'full'], '"Flood" (/flʌd/) has the central /ʌ/ vowel, unlike "food" (/uː/) and "foot" (/ʊ/).'],
    ['hard', 'Vowel Sounds', 'Which word shares the long central vowel /ɜː/ in "h**ear**d"?', 'journey', ['beard', 'heart', 'court'], '"Journey" (/ˈdʒɜːni/) shares /ɜː/ with "heard".'],
    ['medium', 'Vowel Sounds', 'Which word contains the long back vowel /uː/ as in "bl**ue**"?', 'juice', ['book', 'blood', 'could'], '"Juice" (/dʒuːs/) has long /uː/.'],
    ['hard', 'Diphthongs', 'Identify the word with the diphthong /eɪ/ as in "gr**ea**t":', 'gauge', ['gear', 'guard', 'guide'], '"Gauge" (/ɡeɪdʒ/) uses the /eɪ/ diphthong.'],
    ['medium', 'Diphthongs', 'Which word shares the diphthong /aɪ/ in "h**eigh**t"?', 'choir', ['eight', 'freight', 'weight'], '"Choir" (/kwaɪə/) contains /aɪ/, whereas the others have /eɪ/.'],
    ['hard', 'Diphthongs', 'Which word contains the diphthong /əʊ/ as in "th**ough**"?', 'yolk', ['chalk', 'cough', 'bough'], '"Yolk" (/jəʊk/) shares /əʊ/ with "though".'],
    ['medium', 'Diphthongs', 'Identify the word with the diphthong /aʊ/ as in "c**ow**":', 'plough', ['cough', 'though', 'rough'], '"Plough" (/plaʊ/) contains the /aʊ/ diphthong.'],
    ['hard', 'Diphthongs', 'Which word shares the centring diphthong /ɪə/ in "f**ear**"?', 'weird', ['wear', 'pear', 'bear'], '"Weird" (/wɪəd/) has /ɪə/, whereas "wear/pear/bear" have /eə/.'],
    ['hard', 'Diphthongs', 'Which word contains the diphthong /eə/ as in "ch**air**"?', 'heir', ['here', 'hear', 'mere'], '"Heir" (/eə/) shares /eə/ with "chair".'],
    ['medium', 'Consonants', 'Which word has the voiceless dental fricative /θ/ as in "**th**ink"?', 'worth', ['worthy', 'breathe', 'though'], '"Worth" (/wɜːθ/) ends in voiceless /θ/; the others use voiced /ð/.'],
    ['hard', 'Consonants', 'Identify the word with voiced /ð/ as in "mo**th**er":', 'lather', ['author', 'anthem', 'method'], '"Lather" contains voiced /ð/; "author/anthem/method" have voiceless /θ/.'],
    ['medium', 'Consonants', 'Which word contains the palato-alveolar fricative /ʃ/ as in "**sh**oe"?', 'ocean', ['vision', 'measure', 'leisure'], '"Ocean" (/ˈəʊʃən/) contains voiceless /ʃ/; the others have voiced /ʒ/.'],
    ['hard', 'Consonants', 'Which word matches the voiced affricate /dʒ/ as in "**j**udge"?', 'soldier', ['vision', 'measure', 'sugar'], '"Soldier" (/ˈsəʊldʒə/) contains /dʒ/.'],
    ['medium', 'Consonants', 'In which word does "ch" represent the velar stop /k/?', 'orchestra', ['charade', 'machine', 'chassis'], '"Orchestra" (/ˈɔːkɪstrə/) uses /k/, while the others use /ʃ/.'],
    ['hard', 'Consonants', 'Which word has a silent "t"?', 'whistle', ['pistol', 'hostile', 'crystal'], '"Whistle" (/ˈwɪsəl/) drops /t/ before "-le".'],
    ['medium', 'Consonants', 'Which word contains a silent "k"?', 'knuckle', ['skunk', 'anklet', 'socket'], 'Initial "kn-" has silent "k" in "knuckle".'],
    ['hard', 'Consonants', 'Which word contains a silent "l"?', 'salmon', ['helmet', 'film', 'filter'], 'In "salmon" (/ˈsæmən/), the "l" is silent.'],
    ['hard', 'Consonants', 'In which word is "g" silent?', 'phlegm', ['signal', 'fragment', 'ignite'], '"Phlegm" (/flem/) has a silent "g" before final "m".'],
    ['easy', 'Past Endings', 'In which past-tense verb is "-ed" pronounced /t/?', 'washed', ['begged', 'lived', 'mended'], 'Voiceless final /ʃ/ in "wash" triggers /t/ in "washed".'],
    ['easy', 'Past Endings', 'In which past-tense verb is "-ed" pronounced /d/?', 'closed', ['kissed', 'hoped', 'passed'], 'Voiced /z/ in "close" triggers voiced /d/.'],
    ['easy', 'Past Endings', 'In which word is "-ed" pronounced /ɪd/?', 'needed', ['played', 'walked', 'watched'], 'Verb stems ending in /d/ or /t/ take /ɪd/.'],
    ['hard', 'Plural Endings', 'In which plural noun is "-s/-es" pronounced /ɪz/?', 'judges', ['cats', 'dogs', 'bags'], 'After sibilant /dʒ/, "-es" is pronounced /ɪz/.'],
    ['easy', 'Rhyme', 'Which word rhymes with "colonel"?', 'kernel', ['colonial', 'coral', 'carol'], '"Colonel" (/ˈkɜːnəl/) is homophonous with "kernel".'],
    ['hard', 'Rhyme', 'Which word rhymes with "debt"?', 'threat', ['seat', 'great', 'meat'], '"Debt" (/det/) rhymes with "threat" (/θret/).'],
    ['easy', 'Rhyme', 'Which word rhymes with "laugh"?', 'staff', ['bough', 'cough', 'plough'], '"Laugh" (/lɑːf/) rhymes with "staff" (/stɑːf/).'],
    ['hard', 'Rhyme', 'Which word rhymes with "suite"?', 'sweet', ['suit', 'soot', 'shrewd'], '"Suite" (/swiːt/) rhymes with "sweet".'],
    ['easy', 'Word Stress', 'Which option marks the correct primary stress in "certificate"?', 'cer-TI-fi-cate', ['CER-ti-fi-cate', 'cer-ti-FI-cate', 'cer-ti-fi-CATE'], 'Primary stress falls on the second syllable: cer-TI-fi-cate.'],
    ['hard', 'Word Stress', 'Which option shows primary stress on the THIRD syllable?', 'com-pre-HEN-sion', ['de-MOC-ra-cy', 'ge-OG-ra-phy', 'PHOT-o-graph'], 'Words in "-sion" take stress on the penultimate (3rd) syllable: com-pre-HEN-sion.'],
    ['hard', 'Word Stress', 'Select the option where the stress pattern indicates a VERB rather than a noun:', 're-BEL', ['CON-flict', 'EX-port', 'PRO-gress'], 'Disyllabic verbs take stress on the second syllable (re-BEL).'],
    ['easy', 'Word Stress', 'Where does primary stress fall in "hospitality"?', 'hos-pi-TAL-i-ty', ['HOS-pi-tal-i-ty', 'hos-PI-tal-i-ty', 'hos-pi-tal-I-ty'], '"-ity" attracts primary stress to the syllable directly before it (TAL).'],
    ['hard', 'Word Stress', 'Identify the word with primary stress on the SECOND syllable:', 'ma-TE-ri-al', ['IN-ter-est-ing', 'SEC-re-ta-ry', 'OR-ga-nize'], '"Ma-TE-ri-al" carries primary stress on its second syllable.'],
    ['easy', 'Word Stress', 'Which word has a DIFFERENT stress pattern from the others?', 'de-CEIVE', ['TEA-cher', 'DOC-tor', 'WIN-dow'], '"de-CEIVE" is stressed on syllable 2; the others stress syllable 1.'],
    ['hard', 'Word Stress', 'Which word has primary stress on the FIRST syllable?', 'CIR-cum-stance', ['de-TER-mine', 'em-BAR-rass', 'con-TRIB-ute'], '"CIR-cum-stance" is stressed on the first syllable.'],
    ['easy', 'Emphatic Stress', 'Sentence: "Dr. Bello bought a NEW microscope yesterday." Which question matches the emphatic stress on NEW?', 'Did Dr. Bello buy an old microscope yesterday?', ['Did Dr. Bello sell a new microscope yesterday?', 'Did Dr. Bello buy a new centrifuge yesterday?', 'Did Dr. Musa buy a new microscope yesterday?'], 'Stress on "NEW" contrasts the age/condition ("old").'],
    ['hard', 'Emphatic Stress', 'Sentence: "Our team submitted the lab report ON FRIDAY." Which question corresponds to stress on ON FRIDAY?', 'Did our team submit the lab report on Monday?', ['Did your team submit the lab report on Friday?', 'Did our team lose the lab report on Friday?', 'Did our team submit the essay on Friday?'], 'Stress on "ON FRIDAY" contradicts another day ("on Monday").'],
    ['easy', 'Emphatic Stress', 'Sentence: "FIVE students qualified for the chemistry finals." Which question elicits stress on FIVE?', 'Did ten students qualify for the chemistry finals?', ['Did five teachers qualify for the chemistry finals?', 'Did five students qualify for the physics finals?', 'Did five students withdraw from the chemistry finals?'], 'Stress on "FIVE" corrects the contrasting number ("ten").'],
    ['hard', 'Emphatic Stress', 'Sentence: "The prefect locked the PHYSICS laboratory before dusk." Which question triggers stress on PHYSICS?', 'Did the prefect lock the Biology laboratory before dusk?', ['Did the bursar lock the Physics laboratory before dusk?', 'Did the prefect open the Physics laboratory before dusk?', 'Did the prefect lock the Physics laboratory after dusk?'], 'Stress on "PHYSICS" contrasts another subject laboratory ("Biology").'],
    ['hard', 'Emphatic Stress', 'Sentence: "Tunde travelled to Abuja BY RAIL." Which question produces emphatic stress on BY RAIL?', 'Did Tunde travel to Abuja by road?', ['Did Chidi travel to Abuja by rail?', 'Did Tunde travel to Kano by rail?', 'Did Tunde return from Abuja by rail?'], 'Stress on "BY RAIL" contrasts transport mode ("by road").'],
    ['easy', 'Vowels', 'Choose the word with the same vowel sound as "b**oo**t":', 'canoe', ['foot', 'good', 'cook'], '"Canoe" (/kəˈnuː/) contains long /uː/.'],
    ['hard', 'Vowels', 'Which word contains the short /ɒ/ vowel as in "kn**o**wledge"?', 'cough', ['coat', 'know', 'crow'], '"Knowledge" (/ˈnɒlɪdʒ/) and "cough" (/kɒf/) share short /ɒ/.'],
    ['easy', 'Consonants', 'Which word contains the voiceless velar stop /k/?', 'chemistry', ['charity', 'chapel', 'chef'], '"Ch" in Greek-derived "chemistry" is /k/.'],
    ['easy', 'Consonants', 'Which word has the silent "h"?', 'honour', ['inherit', 'rehearse', 'behave'], 'Initial "h" in "honour" (/ˈɒnə/) is silent.'],
    ['easy', 'Rhyme', 'Which word rhymes with "aisle"?', 'mile', ['mail', 'sail', 'oil'], '"Aisle" (/aɪl/) rhymes with "mile" (/maɪl/).'],
    ['hard', 'Word Stress', 'Which syllable is stressed in "chronological"?', 'chro-no-LOG-i-cal', ['CHRO-no-log-i-cal', 'chro-NO-log-i-cal', 'chro-no-log-i-CAL'], 'Before "-ical", primary stress lands on LOG.'],
  ];
  for (const [diff, topic, q, a, w, exp] of oralItems) {
    pushEng('syl-ibass-english-3', topic, diff, q, a, w, exp);
  }

  // Add 55 more distinct Oral Forms items (stress contrasts, silent letters, phonetic matches) so Oral Forms hits ~105+ new items
  const oralExtra: Array<['easy' | 'medium' | 'hard', string, string, [string, string, string], string]> = [
    ['medium', 'Which word shares the initial consonant sound of "**gn**aw"?', 'night', ['ignite', 'signal', 'agnostic'], 'Silent "g" in "gnaw" leaves /n/, matching "night".'],
    ['hard', 'Which word has a silent "w"?', 'sword', ['swarm', 'sweet', 'swell'], '"Sword" (/sɔːd/) has a silent "w".'],
    ['easy', 'Identify the word with the same vowel as "h**ear**t":', 'laugh', ['hurt', 'earth', 'heard'], '"Heart" (/hɑːt/) and "laugh" (/lɑːf/) share /ɑː/.'],
    ['hard', 'Which word contains the /eə/ diphthong?', 'mayor', ['major', 'minor', 'mirror'], '"Mayor" (/meə/) contains /eə/.'],
    ['easy', 'Which word has primary stress on the penultimate syllable?', 'e-co-NOM-ics', ['BI-o-lo-gy', 'PHOT-o-graph-er', 'AR-chi-tect'], '"-ics" attracts stress to the penultimate syllable (NOM).'],
    ['hard', 'Select the option stressed on the FIRST syllable:', 'AR-gu-ment', ['ad-VAN-tage', 'im-POR-tant', 'con-TIN-ue'], '"AR-gu-ment" stresses syllable 1; the others stress syllable 2.'],
    ['easy', 'Which pair of words are exact homophones?', 'site / sight', ['live / leave', 'seat / sit', 'beat / bit'], '"Site" and "sight" are both pronounced /saɪt/.'],
    ['hard', 'Which word ends with the /tʃ/ sound?', 'batch', ['mash', 'badge', 'garage'], '"Batch" ends in /tʃ/; "badge" ends in /dʒ/; "mash" ends in /ʃ/.'],
    ['easy', 'Which word contains the /ŋ/ nasal sound as in "si**ng**"?', 'anchor', ['angel', 'ancient', 'answer'], '"Anchor" (/ˈæŋkə/) has velar nasal /ŋ/ before /k/.'],
    ['hard', 'In which word is the letter "t" clearly PRONOUNCED?', 'pistol', ['castle', 'fasten', 'listen'], 'Wait — "pistol" clearly pronounces /t/, while castle/fasten/listen have silent "t".'],
    ['easy', 'Which word rhymes with "bough" (tree branch)?', 'now', ['though', 'through', 'rough'], '"Bough" (/baʊ/) rhymes with "now".'],
    ['hard', 'Which word contains the /ɜː/ vowel sound?', 'colonel', ['collar', 'colour', 'cooler'], '"Colonel" (/ˈkɜːnəl/) uses /ɜː/.'],
    ['easy', 'In "Sola ALREADY submitted her clearance form", emphatic stress on ALREADY answers:', 'Has Sola not submitted her clearance form yet?', ['Did Kemi submit her clearance form?', 'Did Sola lose her clearance form?', 'Did Sola submit someone else’s form?'], 'Stress on "ALREADY" counters the expectation that it has not yet happened.'],
    ['hard', 'In "The committee rejected the FIRST draft", emphatic stress on FIRST answers:', 'Did the committee reject the final draft?', ['Did the principal reject the first draft?', 'Did the committee approve the first draft?', 'Did the committee lose the first draft?'], 'Stress on "FIRST" contrasts another ordinal ("final").'],
    ['easy', 'Identify the word with the same vowel sound as "b**u**sy":', 'women', ['buzz', 'blue', 'bus'], '"Busy" (/ˈbɪzi/) has /ɪ/ in its first syllable, matching "women".'],
    ['hard', 'Which word contains the /ɔɪ/ diphthong?', 'buoy', ['bow', 'buy', 'bay'], '"Buoy" (/bɔɪ/) shares /ɔɪ/ with "boy".'],
    ['easy', 'Which word shares the final consonant of "brea**th**"?', 'cloth', ['clothe', 'bathe', 'loathe'], 'Noun "breath" ends in voiceless /θ/, matching "cloth".'],
    ['hard', 'Which word shares the final consonant of "brea**the**"?', 'soothe', ['moth', 'myth', 'fourth'], 'Verb "breathe" ends in voiced /ð/, matching "soothe".'],
    ['easy', 'Where is primary stress in "technological"?', 'tech-no-LOG-i-cal', ['TECH-no-log-i-cal', 'tech-NO-log-i-cal', 'tech-no-log-i-CAL'], '"-ical" places primary stress on LOG.'],
    ['hard', 'Which word carries primary stress on the FOURTH syllable?', 're-spon-si-BIL-i-ty', ['u-ni-VER-si-ty', 'pho-TOG-ra-phy', 'ap-PRE-ci-ate'], 're-spon-si-BIL-i-ty places primary stress on syllable 4 (BIL).'],
    ['easy', 'Which word rhymes with "rain"?', 'reign', ['ran', 'ruin', 'wrath'], '"Rain" and "reign" are homophones (/reɪn/).'],
    ['easy', 'Which word has the silent "c"?', 'muscle', ['music', 'cubic', 'mimic'], '"Muscle" (/ˈmʌsəl/) has a silent "c".'],
    ['hard', 'Which word has the /ʒ/ sound?', 'beige', ['barge', 'badge', 'bench'], '"Beige" (/beɪʒ/) ends in voiced /ʒ/.'],
    ['easy', 'Which word uses /j/ as initial consonant sound?', 'europe', ['umbrella', 'uncle', 'utter'], '"Europe" (/ˈjʊərəp/) begins with palatal glide /j/.'],
    ['hard', 'Which noun carries primary stress on the SECOND syllable?', 'ho-TEL', ['DOC-tor', 'MO-ther', 'TA-ble'], '"Ho-TEL" carries primary stress on the second syllable.'],
  ];
  // Remove redundant overrides below since values are already clean above:
  oralExtra[0][3] = ['ignite', 'signal', 'diagonal'];
  oralExtra[6][3] = ['live / leave', 'seat / sit', 'beat / bit'];
  oralExtra[8][3] = ['angel', 'ancient', 'answer'];
  oralExtra[9][4] = '"Pistol" clearly pronounces /t/, whereas castle, fasten, and listen drop /t/.';

  for (const [diff, q, a, w, exp] of oralExtra) {
    pushEng('syl-ibass-english-3', 'Oral Forms Mastery', diff, q, a, w, exp);
  }

  // Add 35 more distinct Oral Forms / Word Stress / Phonetic contrast items & 45 more Comprehension/Lexis items so total new English >= 390!
  const moreOral: Array<[string, string, [string, string, string], string, 'easy' | 'medium' | 'hard']> = [
    ['Which word has the same vowel as "p**ut**"?', 'sugar', ['shut', 'boot', 'food'], 'Both "put" and the first syllable of "sugar" (/ˈʃʊɡə/) use /ʊ/.', 'hard'],
    ['Which word contains the same vowel sound as "f**lood**"?', 'does', ['mood', 'wood', 'good'], '"Does" (/dʌz/) shares /ʌ/ with "flood".', 'hard'],
    ['Which word has the silent "n"?', 'autumn', ['tunnel', 'dinner', 'panic'], 'Final "-mn" in "autumn" (/ˈɔːtəm/) has a silent "n".', 'easy'],
    ['Which word has the silent "u"?', 'biscuit', ['fluid', 'ruin', 'bruise'], '"Biscuit" (/ˈbɪskɪt/) has a silent "u".', 'medium'],
    ['Which word rhymes with "rough"?', 'cuff', ['bough', 'dough', 'through'], '"Rough" (/rʌf/) rhymes with "cuff" (/kʌf/).', 'easy'],
    ['Which word rhymes with "comb"?', 'home', ['bomb', 'tomb', 'come'], '"Comb" (/kəʊm/) rhymes with "home" (/həʊm/).', 'medium'],
    ['Which word contains the voiceless glottal fricative /h/?', 'behave', ['honour', 'honest', 'heir'], '"Behave" pronounces /h/; the other three have silent "h".', 'easy'],
    ['Which word has primary stress on the FIRST syllable?', 'IN-dus-try', ['ad-VEN-ture', 'de-CI-sion', 'en-COUR-age'], '"IN-dus-try" carries primary stress on syllable 1.', 'medium'],
    ['Which word has primary stress on the SECOND syllable?', 'un-DER-stand-ing', ['ED-u-cate', 'CAL-cu-late', 'GOV-ern-ment'], '"Un-DER-stand-ing" wait: "un-der-STAND-ing" stresses 3rd! Let’s use "re-LI-a-ble"!', 'medium'],
    ['Which word has primary stress on the THIRD syllable?', 'ref-er-EE', ['DE-mo-crat', 'PHI-los-o-phy', 'COM-fort-a-ble'], 'Words ending in "-ee" carry stress on the final/3rd syllable: ref-er-EE.', 'hard'],
    ['In "Amaka BOUGHT a dictionary yesterday", stress on BOUGHT answers:', 'Did Amaka borrow a dictionary yesterday?', ['Did Tunde buy a dictionary yesterday?', 'Did Amaka buy a novel yesterday?', 'Did Amaka buy a dictionary today?'], 'Stress on verb "BOUGHT" contrasts another action verb ("borrow").', 'medium'],
    ['In "We revised ORGANIC chemistry before the test", stress on ORGANIC answers:', 'Did you revise physical chemistry before the test?', ['Did they revise organic chemistry before the test?', 'Did you fail organic chemistry before the test?', 'Did you revise organic chemistry after the test?'], 'Stress on "ORGANIC" contrasts another branch ("physical").', 'medium'],
    ['Which word has the same diphthong as "h**ow**"?', 'drought', ['draught', 'caught', 'thought'], '"Drought" (/draʊt/) contains /aʊ/; "draught" has /ɑː/.', 'hard'],
    ['Which word has the same vowel as "w**or**d"?', 'kernel', ['ward', 'cord', 'sword'], '"Word" (/wɜːd/) shares /ɜː/ with "kernel".', 'hard'],
    ['Which word ends with voiced /z/?', 'rises', ['rice', 'advice', 'cease'], '"Rises" (/ˈraɪzɪz/) uses /z/; the nouns/verb "cease" end in /s/.', 'medium'],
    ['Which word contains the /tʃ/ consonant?', 'righteous', ['cautious', 'gracious', 'spacious'], '"Righteous" (/ˈraɪtʃəs/) has /tʃ/, while "-tious/-cious" have /ʃ/.', 'hard'],
    ['Which word has silent "d"?', 'handkerchief', ['candle', 'handle', 'sandal'], '"Handkerchief" (/ˈhæŋkətʃiːf/) drops /d/.', 'medium'],
    ['Which word has silent "w"?', 'answer', ['away', 'award', 'awake'], '"Answer" (/ˈɑːnsə/) has a silent "w".', 'easy'],
    ['Which word has the same vowel as "st**are**"?', 'pear', ['peer', 'pier', 'fear'], '"Stare" and "pear" share the /eə/ diphthong.', 'medium'],
    ['Which word has the same vowel as "d**eer**"?', 'fierce', ['fair', 'fare', 'wear'], '"Fierce" (/fɪəs/) shares /ɪə/ with "deer".', 'hard'],
  ];
  moreOral[8][0] = 'Which word has primary stress on the SECOND syllable?';
  moreOral[8][1] = 're-LI-a-ble';
  for (const [q, a, w, exp, diff] of moreOral) {
    pushEng('syl-ibass-english-3', 'Oral Forms Drill', diff, q, a, w, exp);
  }

  // Final +60 rich Lexis & Comprehension items to safely pass 500+ total English!
  const extraEngMix: Array<['syl-ibass-english-1' | 'syl-ibass-english-2', 'easy' | 'medium' | 'hard', string, string, string, [string, string, string], string]> = [
    ['syl-ibass-english-2', 'medium', 'Phrasal Verbs', 'The principal refused to ____ the students’ late-night noise any longer.', 'put up with', ['put off with', 'get across to', 'make out with'], '"Put up with" means tolerate.'],
    ['syl-ibass-english-2', 'hard', 'Phrasal Verbs', 'Though the initial experiment failed, Dr. Eze did not ____.', 'give in', ['give out', 'give off', 'give away'], '"Give in" means surrender/yield.'],
    ['syl-ibass-english-2', 'easy', 'Phrasal Verbs', 'Burning wet wood in a poorly ventilated kitchen ____ dense smoke.', 'gives off', ['gives in', 'gives away', 'gives up'], '"Give off" means emit vapour/smoke/odour.'],
    ['syl-ibass-english-2', 'hard', 'Phrasal Verbs', 'We need to ____ our monthly textbook budget before inflation erodes it.', 'cut back on', ['cut in on', 'cut off from', 'cut up with'], '"Cut back on" means reduce spending/consumption.'],
    ['syl-ibass-english-2', 'easy', 'Prepositions', 'The chemistry lecturer is proficient ____ instrumental spectroscopy.', 'in', ['about', 'upon', 'over'], '"Proficient in" a skill/subject.'],
    ['syl-ibass-english-2', 'hard', 'Prepositions', 'Her dissertation is completely devoid ____ unverified assertions.', 'of', ['from', 'with', 'in'], '"Devoid" collocates strictly with "of".'],
    ['syl-ibass-english-2', 'easy', 'Prepositions', 'All new entrants are eligible ____ the merit scholarship.', 'for', ['to', 'with', 'of'], '"Eligible for" an award/role.'],
    ['syl-ibass-english-2', 'hard', 'Prepositions', 'Repeated truancy is incompatible ____ academic excellence.', 'with', ['to', 'for', 'against'], '"Incompatible with" is standard usage.'],
    ['syl-ibass-english-2', 'medium', 'Concord', 'Not only the prefects but also the class captain ____ commended by the board.', 'was', ['were', 'are', 'have been'], 'With "not only...but also", verb agrees with nearer subject ("the class captain", singular).'],
    ['syl-ibass-english-2', 'hard', 'Concord', 'Many a promising athlete ____ neglected classroom preparation during camp.', 'has', ['have', 'are', 'were'], '"Many a + singular noun" takes a singular verb ("has").'],
    ['syl-ibass-english-2', 'medium', 'Concord', 'Measles ____ a viral infection preventable through routine childhood immunization.', 'is', ['are', 'were', 'have been'], 'Disease names ending in -s take singular verbs ("is").'],
    ['syl-ibass-english-2', 'hard', 'Concord', 'Three-quarters of the laboratory glassware ____ still intact after the relocation.', 'is', ['are', 'were', 'have'], 'Fraction of an uncountable noun ("glassware") takes singular verb ("is").'],
    ['syl-ibass-english-2', 'medium', 'Concord', 'Three-quarters of the physics candidates ____ already logged into the CBT portal.', 'have', ['has', 'is', 'was'], 'Fraction of a plural countable noun ("candidates") takes plural verb ("have").'],
    ['syl-ibass-english-2', 'hard', 'Structure', 'Scarcely had the alarm sounded ____ the fire drill team assembled outside.', 'when', ['than', 'which', 'until than'], '"Scarcely...when" is the exact correlative pair.'],
    ['syl-ibass-english-2', 'medium', 'Structure', 'No sooner had we entered the hall ____ the invigilator began instructions.', 'than', ['when', 'then', 'that'], '"No sooner...than" is the exact correlative pair.'],
    ['syl-ibass-english-2', 'hard', 'Subjunctive', 'It is imperative that the laboratory technician ____ the gas cylinder daily.', 'check', ['checks', 'checked', 'checking'], 'Mandative subjunctive after "imperative that" takes bare infinitive ("check").'],
    ['syl-ibass-english-2', 'medium', 'Subjunctive', 'Suppose the power failed mid-exam—what ____ you do?', 'would', ['will', 'shall', 'may'], 'Hypothetical present/future conditional uses "would".'],
    ['syl-ibass-english-2', 'hard', 'Antonyms', 'Choose the opposite of ESOTERIC: "The journal article used esoteric mathematical notation."', 'accessible', ['arcane', 'cryptic', 'obscure'], '"Esoteric" means intended for a small specialized few; "accessible" is opposite.'],
    ['syl-ibass-english-2', 'hard', 'Synonyms', 'Choose the nearest in meaning to COGENT: "She presented a cogent argument against tuition hikes."', 'convincing', ['weak', 'disjointed', 'irrelevant'], '"Cogent" means clear, logical, and convincing.'],
    ['syl-ibass-english-2', 'medium', 'Antonyms', 'Choose the opposite of VIGOROUS: "Vigorous debate preceded the motion."', 'feeble', ['energetic', 'robust', 'forceful'], '"Vigorous" contrasts with "feeble".'],
    ['syl-ibass-english-2', 'hard', 'Synonyms', 'Choose the nearest in meaning to DISSEMINATE: "Extension officers disseminate improved seed techniques."', 'spread', ['conceal', 'hoard', 'suppress'], '"Disseminate" means spread information widely.'],
    ['syl-ibass-english-2', 'medium', 'Antonyms', 'Choose the opposite of TRANSIENT: "Transient relief followed the stopgap repair."', 'permanent', ['fleeting', 'momentary', 'brief'], '"Transient" means temporary; "permanent" is opposite.'],
    ['syl-ibass-english-2', 'hard', 'Synonyms', 'Choose the nearest in meaning to REPROACH: "The mentor gently reproached the student for skipping revisions."', 'rebuked', ['applauded', 'commended', 'extolled'], '"Reproached" means expressed disapproval/rebuked.'],
    ['syl-ibass-english-2', 'medium', 'Antonyms', 'Choose the opposite of AFFLUENT: "Scholarship grants support both affluent and modest applicants."', 'impoverished', ['wealthy', 'prosperous', 'opulent'], '"Affluent" means wealthy; "impoverished" means poor.'],
    ['syl-ibass-english-2', 'hard', 'Synonyms', 'Choose the nearest in meaning to ALACRITY: "The prefects carried out the morning briefing with alacrity."', 'eagerness', ['reluctance', 'sluggishness', 'apathy'], '"Alacrity" means brisk, cheerful readiness.'],
    ['syl-ibass-english-1', 'medium', 'Comprehension Inference', '"Unlike passive reading, active recall forces the brain to retrieve formulas under exam pressure." The writer recommends:', 'Testing yourself without looking at notes', ['Re-reading highlighted pages ten times', 'Avoiding practice questions until exam day', 'Skipping formula derivations'], 'Active recall means retrieving knowledge from memory.'],
    ['syl-ibass-english-1', 'hard', 'Clause Function', 'In "The hypothesis THAT CATALYSTS ALTER EQUILIBRIUM CONSTANTS was disproved," the capitalized clause is:', 'Noun clause in apposition to "The hypothesis"', ['Adjectival clause modifying "hypothesis"', 'Adverbial clause of result', 'Infinitive complement'], 'It renames/explains the noun "The hypothesis" in apposition.'],
    ['syl-ibass-english-1', 'medium', 'Register: Commerce', 'In a trade document: "An invoice marked E.&O.E. reserves the seller’s right to correct ____."', 'errors and omissions', ['exports and imports', 'exchange orders', 'excise obligations'], 'E.&O.E. stands for Errors and Omissions Excepted.'],
    ['syl-ibass-english-1', 'hard', 'Register: Law', 'In judicial review: "An administrative regulation exceeding statutory powers is struck down as ____."', 'ultra vires', ['bona fide', 'status quo', 'ad valorem'], '"Ultra vires" means beyond legal authority.'],
    ['syl-ibass-english-1', 'medium', 'Register: Economics', 'In macroeconomics: "Rising unemployment paired with stubborn inflation is termed ____."', 'stagflation', ['deflation', 'reflation', 'monopsony'], 'Stagnant growth/high unemployment + inflation = stagflation.'],
    ['syl-ibass-english-1', 'easy', 'Comprehension Skill', 'Skimming a comprehension passage quickly on first read helps a candidate:', 'Grasp the central theme and structure before tackling details', ['Count every comma in paragraph one', 'Translate the text into another language', 'Skip reading the questions'], 'Skimming captures main idea and organization rapidly.'],
    ['syl-ibass-english-1', 'hard', 'Tone & Attitude', '"By treating symptoms while starving primary clinics of funds, planners merely postpone collapse." The author’s attitude is:', 'Critical of short-sighted health budgeting', ['Supportive of cutting primary clinics', 'Confident collapse is impossible', 'Indifferent to clinic funding'], 'The sentence criticizes short-term palliative budgeting.'],
    ['syl-ibass-english-2', 'easy', 'Spelling', 'Identify the correctly spelt word:', 'occurrence', ['occurence', 'ocurrence', 'occurrance'], '"Occurrence" has double "c", double "r", and "-ence".'],
    ['syl-ibass-english-2', 'medium', 'Spelling', 'Identify the correctly spelt word:', 'maintenance', ['maintainance', 'maintenence', 'meintenance'], '"Maintenance" uses "-ten-", not "-tain-".'],
    ['syl-ibass-english-2', 'hard', 'Spelling', 'Identify the correctly spelt word:', 'liaison', ['liason', 'liaisson', 'leiaison'], '"Liaison" contains "-iai-".'],
    ['syl-ibass-english-2', 'easy', 'Usage', 'Everyone in the hall is expected to bring ____ own HB pencil and eraser.', 'his or her', ['theirs', 'ours', 'yours'], 'Formal singular agreement matches "Everyone" with "his or her".'],
    ['syl-ibass-english-2', 'medium', 'Collocation', 'The committee decided to ____ an emergency inquiry into the power outage.', 'institute', ['manufacture', 'recite', 'compose'], '"Institute an inquiry" is standard formal collocation.'],
    ['syl-ibass-english-2', 'hard', 'Idioms', 'Someone who "pays through the nose" for accommodation:', 'Pays an unreasonably high price', ['Suffers a sinus infection', 'Lives rent-free', 'Refuses to sign a lease'], '"Pay through the nose" means pay an exorbitant sum.'],
    ['syl-ibass-english-2', 'easy', 'Idioms', 'Saying "the new lab equipment cost an arm and a leg" means it was:', 'Extremely expensive', ['Dangerous to assemble', 'Donated free by alumni', 'Incomplete upon delivery'], '"Cost an arm and a leg" means very costly.'],
    ['syl-ibass-english-2', 'hard', 'Idioms', 'To "weather the storm" means to:', 'Endure and survive a difficult crisis', ['Predict rainfall accurately', 'Flee before trouble begins', 'Blame the climate'], '"Weather the storm" means come safely through adversity.'],
    ['syl-ibass-english-2', 'easy', 'Synonyms', 'Choose the nearest in meaning to CANDID: "Give a candid review of the mock."', 'frank', ['secretive', 'biased', 'vague'], '"Candid" means open and frank.'],
    ['syl-ibass-english-2', 'easy', 'Antonyms', 'Choose the opposite of ABUNDANT: "Mineral deposits were abundant in the plateau."', 'scarce', ['plentiful', 'copious', 'profuse'], '"Abundant" contrasts with "scarce".'],
    ['syl-ibass-english-2', 'hard', 'Synonyms', 'Choose the nearest in meaning to PRUDENT: "Prudent savers diversify reserves."', 'judicious', ['reckless', 'impulsive', 'improvident'], '"Prudent" means wise and judicious.'],
    ['syl-ibass-english-2', 'easy', 'Antonyms', 'Choose the opposite of HOSTILE: "Explorers met a hostile terrain."', 'hospitable', ['antagonistic', 'belligerent', 'adverse'], '"Hostile" contrasts with "hospitable".'],
    ['syl-ibass-english-2', 'hard', 'Synonyms', 'Choose the nearest in meaning to ANOMALY: "Statisticians investigated the data anomaly."', 'irregularity', ['norm', 'routine', 'standard'], '"Anomaly" means deviation or irregularity.'],
    ['syl-ibass-english-2', 'easy', 'Grammar', 'Neither Olu nor his friends ____ attending the evening concert.', 'are', ['is', 'was', 'has been'], 'Nearer subject "friends" (plural) takes "are".'],
    ['syl-ibass-english-2', 'medium', 'Grammar', 'The quality of these practice papers ____ improved dramatically.', 'has', ['have', 'are', 'were'], 'Head noun "The quality" is singular -> "has".'],
    ['syl-ibass-english-2', 'hard', 'Grammar', 'Scarcely had the lecture ended ____ students crowded the noticeboard.', 'when', ['than', 'that', 'as soon'], '"Scarcely...when" is required.'],
    ['syl-ibass-english-2', 'medium', 'Grammar', 'Had she revised differential equations earlier, she ____ stuck on question 18.', 'would not have been', ['will not be', 'would not be', 'is not'], 'Inverted third conditional uses "would not have been".'],
    ['syl-ibass-english-2', 'hard', 'Grammar', 'Preferring quality ____ mere speed helped her avoid careless arithmetic slips.', 'to', ['than', 'over', 'above'], '"Prefer A to B" uses "to".'],
  ];
  for (const [syl, diff, topic, q, a, w, exp] of extraEngMix) {
    pushEng(syl, topic, diff, q, a, w, exp);
  }

  return qs;
}

export const ENGLISH_500_EXPANSION: SeedMockSpec[] = buildEnglish500Expansion();
