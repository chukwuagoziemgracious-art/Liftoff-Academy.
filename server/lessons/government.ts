import type { AuthoredLesson } from './types.ts';

export const GOVERNMENT_LESSONS: Record<string, AuthoredLesson> = {
  'syl-ibass-government-154': {
    title: 'Basic Concepts in Government',
    outline: 'Power, authority, legitimacy, sovereignty, state vs nation',
    body:
      '• **Power:** Ability to influence others’ behaviour — even against their will (coercive, reward, expert, legitimate). **Authority:** **Rightful/legitimate power** accepted as proper (Max Weber’s types: **Traditional**, **Charismatic**, **Legal-Rational**).\n' +
      '• **Legitimacy:** Popular acceptance of a government’s right to rule (earned through free elections, rule of law, good governance, custom).\n' +
      '• **Sovereignty:** Supreme, absolute, indivisible authority of a state — **internal** (supreme over all citizens/groups) and **external** (free from foreign control). Limits: international treaties, UN, global opinion, economic dependence.\n' +
      '• **State vs Nation:** A **State** needs 4 elements: **population, territory, government, sovereignty**. A **Nation** is a group sharing common culture, language, history, or ancestry (may lack sovereignty!).\n' +
      '• **Political Socialization:** Lifelong learning of political values via **family, school, peer groups, media, parties**. **Political Culture:** Shared attitudes/beliefs (parochial, subject, participant).',
    traps: ['Sovereignty belongs to the **STATE**; Nigeria became a **sovereign state** in 1960 and fully republican in **1963**.'],
  },
  'syl-ibass-government-155': {
    title: 'Forms of Government',
    outline: 'Monarchy, republic, aristocracy, autocracy, totalitarianism, democracy',
    body:
      '• **Monarchy:** Head of state inherits throne (**Absolute**: unrestricted power, e.g., Saudi Arabia; **Constitutional**: ceremonial monarch bound by law, e.g., UK).\n' +
      '• **Republic:** Head of state is **elected** (no hereditary monarch — Nigeria since 1 Oct 1963!).\n' +
      '• **Democracy:** Power belongs to the people (*Direct* — citizens vote directly on laws, ancient Athens; *Representative/Indirect* — elected lawmakers).\n' +
      '• **Autocracy / Dictatorship / Oligarchy / Aristocracy:** Rule by one person (autocracy), a few wealthy/elite (oligarchy), or noble class (aristocracy).\n' +
      '• **Totalitarianism:** State controls *every* aspect of public and private life (press, religion, economy, family).',
    traps: ['A **Constitutional Monarchy** (like Britain) IS democratic — citizens elect Parliament, while the King/Queen plays a ceremonial role!'],
  },
  'syl-ibass-government-156': {
    title: 'Arms of Government & Checks and Balances',
    outline: 'Legislature, executive, judiciary, separation of powers',
    body:
      '• **Legislature (National Assembly / Parliament):** Makes, amends, and repeals laws; approves budget; oversight/impeachment; ratifies treaties (**Unicameral** = 1 chamber; **Bicameral** = 2 chambers, e.g., Nigeria’s Senate + House of Reps).\n' +
      '• **Executive (President, Ministers, Civil Service):** Implements laws, directs foreign policy, commands armed forces, prepares budget, grants prerogative of mercy.\n' +
      '• **Judiciary (Courts & Judges):** Interprets laws, settles disputes, **judicial review** (strikes down unconstitutional laws!). Needs **independence** via security of tenure, independent funding, merit appointment.\n' +
      '• **Separation of Powers (Montesquieu):** Divides functions across three distinct arms to prevent tyranny; **Checks and Balances** lets each arm restrain the others (veto, veto override, impeachment, judicial review).',
    traps: ['**Rule of Law (A.V. Dicey):** Supremacy of law, equality before the law, and fundamental rights — undermined by military decrees, arbitrary detention, and immunity abuses.'],
  },
  'syl-ibass-government-157': {
    title: 'Structures of Governance (Unitary, Federal & Confederal)',
    outline: 'Unitary vs federal vs confederal, Exclusive/Concurrent/Residual lists',
    body:
      '• **Unitary System:** All supreme power concentrated in **one central government** (UK, Ghana, France). Pros: cheaper, uniform laws, quick action. Cons: ignores minority diversity, risk of central overload.\n' +
      '• **Federal System:** Constitutional power **shared** between central (federal) and component units (states/regions) — e.g., **Nigeria, USA, India, Canada**.\n' +
      '  - **Exclusive List:** Federal only (defence, currency, foreign affairs, immigration, aviation).\n' +
      '  - **Concurrent List:** Both Federal & State (education, health, tax, roads — **federal law prevails** on conflict!).\n' +
      '  - **Residual List:** State only (local government, markets, chieftaincy).\n' +
      '• **Confederal System:** Loose alliance of **sovereign states** where central body is weak and members can freely withdraw (e.g., historic Senegambia, loose regional blocs).',
    traps: ['In Nigeria’s federalism, when Federal and State laws clash on a **Concurrent** item, the **Federal law prevails** (*doctrine of covering the field*).'],
  },
  'syl-ibass-government-158': {
    title: 'Systems of Government (Presidential vs Parliamentary)',
    outline: 'Presidential vs cabinet/parliamentary, collective responsibility',
    body:
      '• **Presidential System (Nigeria 1979–present, USA):** Head of State & Head of Government = **same elected President**. **Clear separation of powers** — Ministers are NOT members of the legislature. Fixed term (hard to remove except impeachment). **Individual ministerial responsibility**.\n' +
      '• **Parliamentary / Cabinet System (UK, Nigeria 1960–1966):** **Dual executive** — ceremonial Head of State (Queen/President) + **Prime Minister** (Head of Government, leader of majority party in Parliament). **Fusion of powers** — Ministers sit inside Parliament! **Collective responsibility** (cabinet stands or falls together on a **vote of no confidence**!).',
    traps: ['Nigeria practiced the **Parliamentary** system in the **First Republic (1960–66)** and switched to the **Presidential** system in **1979**!'],
  },
  'syl-ibass-government-159': {
    title: 'Political Ideologies',
    outline: 'Democracy, capitalism, socialism, communism, fascism, feudalism',
    body:
      '• **Capitalism (Free Market):** Private ownership of means of production, profit motive, price competition, minimal state interference (*laissez-faire*).\n' +
      '• **Socialism:** Public/state ownership of major industries, equitable wealth distribution, welfare services.\n' +
      '• **Communism (Marx/Lenin):** Theoretical classless, stateless society with total communal ownership after proletarian revolution.\n' +
      '• **Fascism / Nazism:** Extreme nationalist, militarist one-party dictatorship crushing dissent and praising racial/state supremacy (Mussolini, Hitler).\n' +
      '• **Feudalism:** Medieval land-based hierarchy (King → Lords → Vassals → Serfs trading labour for protection).\n' +
      '• **Communalism / Mixed Economy:** Shared village/African land heritage (Ujamaa); mixed economy blends private enterprise + state regulation (Nigeria).',
    traps: ['**Socialism** allows democratic elections and limited private property; **Communism** envisions abolishing private property and the state entirely.'],
  },
  'syl-ibass-government-160': {
    title: 'Constitutions & Constitutionalism',
    outline: 'Written/unwritten, rigid/flexible, constitutionalism, rule of law',
    body:
      'A **Constitution** is the supreme body of fundamental rules governing a state (sources: statutes, judicial precedents, conventions, customs, international treaties).\n' +
      '• **Written** (single codified document, e.g., Nigeria, USA) vs **Unwritten** (spread across laws, customs, precedents, e.g., **UK, New Zealand**).\n' +
      '• **Rigid** (special hard amendment procedure, e.g., ⅔ majority + state assemblies — typical of federal states!) vs **Flexible** (amended like ordinary law, e.g., UK).\n' +
      '• **Constitutionalism:** Strict adherence to constitutional limits on government power — **arbitrary rule is forbidden**!',
    traps: ['"Unwritten" does NOT mean zero written laws — Britain has Magna Carta and Acts of Parliament, just no **single codified book**!'],
  },
  'syl-ibass-government-161': {
    title: 'Principles of Democratic Government',
    outline: 'Majority rule, minority rights, free press, periodic elections, rule of law',
    body:
      'Key pillars of true democracy: **popular sovereignty**, **periodic free & fair elections**, **universal adult suffrage**, **independent judiciary**, **free press & freedom of speech**, **multi-party choice**, **rule of law**, and **majority rule with protected minority rights**.\n' +
      '**Fundamental Human Rights** (civil/political: life, speech, association, movement; socio-economic: education, work) can only be limited lawfully (state of emergency, public safety, defamation, court conviction).',
    traps: ['Democracy is NOT unrestricted majority tyranny — **minority rights** must always remain constitutionally protected!'],
  },
  'syl-ibass-government-162': {
    title: 'Processes of Legislation (How a Bill Becomes Law)',
    outline: 'Public/private bills, 1st–3rd readings, committee, presidential assent',
    body:
      '**Law-Making Stages (Nigeria / Bicameral)**\n' +
      '1. **First Reading:** Bill title is read aloud and printed (no debate yet).\n' +
      '2. **Second Reading:** General debate on principles and merits (**most critical debate stage!**).\n' +
      '3. **Committee Stage:** Line-by-line scrutiny, amendments, public hearings.\n' +
      '4. **Report Stage:** Committee reports amended bill back to the whole house.\n' +
      '5. **Third Reading:** Final polishing and vote.\n' +
      '6. Passes to the **other chamber** (Senate/House) → **Presidential Assent** turns the Bill into an **Act of Parliament** (if President vetoes, ⅔ majority of both chambers overrides!).\n' +
      '**Delegated Legislation:** Laws made by Ministers/agencies/local councils under an Act of Parliament (saves time, handles technical detail; risks abuse without judicial/legislative control).',
    traps: ['A **Bill** becomes a **Law/Act** only after **Presidential Assent** (or a ⅔ legislative override)!'],
  },
  'syl-ibass-government-163': {
    title: 'Citizenship: Acquisition, Rights & Duties',
    outline: 'Birth, descent, registration, naturalization, duties, loss',
    body:
      '**Ways of Acquiring Citizenship (Nigeria)**\n' +
      '1. **Birth:** Born in Nigeria (with parent/grandparent from Nigerian community) or abroad to Nigerian parent.\n' +
      '2. **Registration:** Foreign spouse of a Nigerian citizen, or person of Nigerian descent applying with oath of allegiance.\n' +
      '3. **Naturalization:** Foreigner residing continuously (typically **15 years** in Nigeria), good character, language knowledge, renounces prior loyalty (except dual rights).\n' +
      '**Rights vs Duties:** Rights (life, liberty, fair hearing, vote) come with Duties (obey laws, **pay taxes**, vote responsibly, defend the nation, respect national symbols).\n' +
      '**Loss:** Renunciation, treason, disloyalty, imprisonment within initial years (only naturalized/registered — **birthright citizenship cannot be stripped**!).',
    traps: ['Citizenship **by birth** in Nigeria **cannot** be involuntarily revoked by government!'],
  },
  'syl-ibass-government-164': {
    title: 'The Electoral Process, Franchises & Systems',
    outline: 'Suffrage, secret ballot, FPTP vs PR, delimitation, gerrymandering',
    body:
      '• **Franchise / Suffrage:** Right to vote (**Universal Adult Suffrage** in Nigeria at age **18+**).\n' +
      '• **Types of Election:** *Direct* vs *Indirect* (electoral college), *Primary* (party candidates), *General*, *Bye-election* (replaces dead/resigned rep), *Referendum / Plebiscite* (yes/no policy vote).\n' +
      '• **Electoral Systems:**\n' +
      '  - **First-Past-the-Post (Simple Majority):** Highest vote wins seat (Nigeria, UK) — simple, strong government, may waste minority votes.\n' +
      '  - **Absolute Majority / Second Ballot:** Needs **>50%** (runoff if nobody hits 50%).\n' +
      '  - **Proportional Representation (PR):** Seats match vote % share — fair to minorities, may yield unstable coalitions.\n' +
      '• **Gerrymandering:** Unfairly redrawing constituency borders to favour one party!',
    traps: ['**Bye-election** fills ONE vacant seat mid-term; **General election** elects the whole legislature/executive.'],
  },
  'syl-ibass-government-165': {
    title: 'Political Parties & Party Systems',
    outline: 'Party functions, one-party, two-party, multi-party systems',
    body:
      '**Core Functions:** Aggregate public interests, nominate & sponsor candidates, **campaign & educate voters**, form government (winner) or constructive opposition (loser), write **manifestos**.\n' +
      '• **One-Party System:** Only one legal party (risk of dictatorship, suppresses dissent, yet avoids ethnic party clashes).\n' +
      '• **Two-Party System (USA, UK, Nigeria SDP/NRC 1993):** Clear choice & stable governments; may under-represent minor views.\n' +
      '• **Multi-Party System (Nigeria 1999–present, France):** Wide voter choice and minority representation; risks coalition fragility and vote splitting.',
    traps: ['Unlike a **pressure group**, a political party aims to **win and control government power directly**!'],
  },
  'syl-ibass-government-166': {
    title: 'Pressure Groups (Interest Groups)',
    outline: 'Types (ASUU, NLC, NBA), lobbying/strikes, vs political parties',
    body:
      '**Pressure Groups** organize people sharing common interests to **influence government policy WITHOUT seeking political office**.\n' +
      '• **Types:** *Economic/Occupational* (NLC, TUC, MAN), *Professional* (NBA, NMA, NUJ, ASUU), *Promotional/Cause* (SERAP, Red Cross, environmental groups), *Religious/Anomic* (spontaneous riots).\n' +
      '• **Tactics:** **Lobbying** lawmakers, press releases, peaceful **protests/strikes**, boycotts, court litigation, campaign donations, petitions.',
    traps: ['Key difference: **Political Parties** nominate candidates to **WIN office**; **Pressure Groups** push policies from **OUTSIDE office**.'],
  },
  'syl-ibass-government-167': {
    title: 'Public Opinion',
    outline: 'Formation, measurement (polls/referendum), media, influence',
    body:
      '**Public Opinion** is the collective view of citizens on public issues at a given time.\n' +
      '• **How Shaped:** Family, education, **mass media / social media**, political leaders, religious groups, peer discussions.\n' +
      '• **How Measured:** **Opinion polls/surveys**, **elections**, **referendums**, letters to editors, town halls, public protests.\n' +
      '• **Limits:** Easily manipulated by propaganda/fake news, low voter literacy, vocal minorities drowning silent majorities.',
    traps: ['Public opinion is **not** always unanimous — it usually reflects the dominant majority view on a current issue.'],
  },
  'syl-ibass-government-168': {
    title: 'The Civil Service & Bureaucracy',
    outline: 'Anonymity, neutrality, permanence, meritocracy, Ombudsman',
    body:
      'The **Civil Service** is the permanent administrative backbone that executes government policies regardless of which party wins.\n' +
      '**Core Principles**\n' +
      '• **Political Neutrality / Impartiality:** Serve every lawful government faithfully without partisan loyalty.\n' +
      '• **Anonymity:** Civil servants do **not** take public political blame or credit — the **Minister** speaks and answers for the ministry!\n' +
      '• **Permanence (Continuity):** Politicians come and go; civil servants stay until retirement.\n' +
      '• **Merit Recruitment & Hierarchy:** Hired by exam/qualification (Civil Service Commission).\n' +
      '**Problems:** Red-tapism (slow paperwork), corruption, tribalism/nepotism, low pay. **Control:** Public Complaints Commission (**Ombudsman**), Code of Conduct Bureau, legislative oversight.',
    traps: ['Under **anonymity**, when a ministry fails, **the Minister** answers publicly — NOT the Permanent Secretary!'],
  },
  'syl-ibass-government-169': {
    title: 'Pre-Colonial Polities (Hausa-Fulani, Yoruba & Igbo)',
    outline: 'Centralized Sokoto Emirate, semi-centralized Oyo, acephalous Igbo',
    body:
      '• **Hausa-Fulani (Sokoto Caliphate — Highly Centralized):** Headed by the **Emir** (executive, legislative & judicial authority under **Sharia law**). Assisted by *Waziri* (PM), *Galadima* (capital admin), *Madawaki* (army), *Ma’aji* (treasurer), *Sarkin Fada* (palace), *Alkali* (judge). Taxes: *Haraji* (land), *Jangali* (cattle), *Zakat*.\n' +
      '• **Yoruba (Old Oyo Empire — Semi-Centralized Constitutional Monarchy):** **Alaafin** checked by the **Oyomesi** (7 kingmakers led by **Bashorun**, could demand suicide via empty calabash!) and the **Ogboni** cult (secret society balancing both). *Are-Ona-Kakanfo* led the army.\n' +
      '• **Igbo (Segmentary / Acephalous — Decentralized Democracy):** No single king! Decisions made democratically by **Village Assembly (*Oha na Eze*)**, **Council of Elders (*Ofo* titleholders)**, **Age Grades** (enforced tasks/security), *Umuada* (daughters), and **Ozo** titleholders.',
    traps: ['Know the exact classic contrast: Hausa-Fulani = **centralized** | Yoruba (Oyo) = **checks & balances (semi-centralized)** | Igbo = **acephalous / decentralized**!'],
  },
  'syl-ibass-government-170': {
    title: 'Imperialist Penetration & Indirect Rule in Nigeria',
    outline: '1884 Berlin Conference, Indirect Rule success/failure, French Assimilation',
    body:
      '**British Indirect Rule (Lord Lugard, 1914 Amalgamation):** Ruled through **existing traditional rulers** to save money, manpower, and reduce resistance.\n' +
      '• **North:** **Very successful** (centralized Emirs + tax system already existed!).\n' +
      '• **West:** **Partially successful** (Obas had checks from Oyomesi/educated elite resisted).\n' +
      '• **East:** **Failed** (acephalous Igbo lacked kings → British imposed unpopular **Warrant Chiefs**, sparking the **1929 Aba Women’s Riot**!).\n' +
      '**French Policy of Assimilation (later Association):** Aimed to turn West Africans into "Black Frenchmen" (*Direct Rule* from Paris, ignored traditional chiefs, restricted rights to *evolués*).',
    traps: ['The **1929 Aba Women’s Riot** was sparked by **Warrant Chiefs** imposing taxation on women in Eastern Nigeria!'],
  },
  'syl-ibass-government-171': {
    title: 'Process of Decolonization & Colonial Constitutions',
    outline: 'Nationalism, Clifford 1922, Richards 1946, Macpherson 1951, Lyttelton 1954',
    body:
      '**Key Constitutional Milestones (Before Independence)**\n' +
      '• **Clifford (1922):** Introduced the **elective principle** (Lagos 3 seats, Calabar 1) — sparked early parties (**NNDP** by Herbert Macaulay!).\n' +
      '• **Richards (1946):** Introduced **regionalism** (North, West, East) & linked North to South in Legislative Council (criticized for no Nigerian consultation!).\n' +
      '• **Macpherson (1951):** Broad consultation; created House of Representatives & regional legislatures.\n' +
      '• **Lyttelton (1954):** Formally established **true FEDERALISM** in Nigeria (shared powers, Regional Premiers: Awolowo, Azikiwe, Ahmadu Bello!).\n' +
      '**Key Drivers of Nationalism:** WWII returnees, educated elites (Azikiwe’s *West African Pilot*, Macaulay, Awolowo), **Zikist Movement**, labour unions, Atlantic Charter.',
    traps: ['**Clifford 1922** = Elective Principle | **Richards 1946** = Regionalism | **Lyttelton 1954** = True Federalism!'],
  },
  'syl-ibass-government-173': {
    title: 'Post-Independence Constitutions (1960–1999)',
    outline: '1960 Independence, 1963 Republican, 1979 Presidential, 1999 Constitution',
    body:
      '• **1960 Independence Constitution:** Parliamentary system; Queen remained ceremonial Head of State (represented by Governor-General **Azikiwe**); **Tafawa Balewa** = PM; Privy Council (London) = highest court.\n' +
      '• **1963 Republican Constitution:** Abolished monarchy — **Azikiwe became first ceremonial President**; **Supreme Court of Nigeria** replaced British Privy Council!\n' +
      '• **1979 Second Republic Constitution:** Switched to **American-style Executive Presidential system** (Shagari = President); **Executive Head of State & Govt combined**; federal character principle.\n' +
      '• **1999 Fourth Republic Constitution (current):** Retained presidential system, bicameral **National Assembly** (109 Senators + 360 Reps), 36 states + FCT, 774 LGAs.',
    traps: ['**1963** replaced the British **Privy Council** with Nigeria’s **Supreme Court**; **1979** replaced the **Parliamentary** system with **Presidential**!'],
  },
  'syl-ibass-government-174': {
    title: 'Post-Independence Institutions of Government',
    outline: 'National Assembly, Presidency, Supreme Court, Revenue Allocation',
    body:
      'Post-independence Nigeria balances powers among the **Executive** (President, Federal Executive Council), **Legislature** (Senate: 3 per state + 1 FCT = **109**; House of Reps: population-based = **360**), and **Judiciary** (Supreme Court → Court of Appeal → Federal/State High Courts → Sharia/Customary/Magistrate).\n' +
      '**Key Fiscal Institutions:** **Federation Account** collects oil/tax revenue and shares vertically (Federal, State, LGA) and horizontally (population, equality, derivation principle — e.g., **13% oil derivation**!).',
    traps: ['Senate has **109** members (equal state representation — 3 × 36 + 1 FCT); House of Reps has **360** members (based on population!).'],
  },
  'syl-ibass-government-175': {
    title: 'Public Commissions (1979 & 1999 Constitutions)',
    outline: 'INEC, FCC, NJC, RMAFC, CCB, Police Service Commission',
    body:
      '• **INEC:** Conducts federal/state elections & registers political parties.\n' +
      '• **Federal Character Commission (FCC):** Ensures equitable spread of appointments across states/regions to prevent domination.\n' +
      '• **Code of Conduct Bureau (CCB) & Tribunal:** Asset declaration & anti-corruption for public officers.\n' +
      '• **Revenue Mobilization, Allocation & Fiscal Commission (RMAFC):** Advises on revenue sharing & public officials’ salaries.\n' +
      '• **National Judicial Council (NJC):** Recommends & disciplines judges.\n' +
      '• **National Population Commission (NPC):** Conducts national census.',
    traps: ['The **RMAFC** (not the President or Senate) fixes/advises on official **remuneration** of political office holders!'],
  },
  'syl-ibass-government-176': {
    title: 'Party Politics in Post-Independence Nigeria',
    outline: '1st Republic (NPC/NCNC/AG), 2nd (NPN/UPN/NPP), 3rd (SDP/NRC), 4th (PDP/APC)',
    body:
      '• **First Republic (1960–66):** Dominated by regionally rooted parties: **NPC** (North, Ahmadu Bello), **NCNC** (East/South, Azikiwe), **AG** (West, Awolowo). Alliances fractured into **NNA vs UPGA** during 1964 elections → **1965 Western Region crisis** → Jan 1966 coup!\n' +
      '• **Second Republic (1979–83):** **NPN** (Shagari), **UPN** (Awolowo), **NPP** (Azikiwe), **GNPP, PRP, NAP**. Ended by Buhari coup Dec 1983.\n' +
      '• **Aborted Third Republic (1993):** Government-created two-party system: **SDP** (Abiola — **June 12, 1993**, widely deemed freest election, annulled by Babangida!) vs **NRC** (Tofa).\n' +
      '• **Fourth Republic (1999–present):** Multi-party democracy led by **PDP (1999–2015)** and **APC (2015–present)** — **first peaceful opposition takeover in 2015!**',
    traps: ['**1964 Election Alliances:** **UPGA** (NCNC + AG + NEPU + UMBC) vs **NNA** (NPC + NNDP).'],
  },
  'syl-ibass-government-177': {
    title: 'Structure & Workings of Nigerian Federalism',
    outline: 'State creation (3→4→12→19→21→30→36), fiscal federalism, challenges',
    body:
      '**Evolution of States in Nigeria**\n' +
      '3 Regions (1954/60) → **4** (Mid-West added **1963**) → **12 States** (**1967**, Gowon, to prevent secession) → **19** (**1976**, Murtala) → **21** (**1987**) → **30** (**1991**, Babangida) → **36 States + FCT** (**1996**, Abacha).\n' +
      '**Core Issues:** Revenue allocation (*derivation vs population vs equality*), minority fear of domination (**Willink Commission 1957** recommended constitutional rights rather than new states!), **census disputes**, federal character vs merit, resource control.',
    traps: ['**12 States** were created in **1967** by **Yakubu Gowon** right before the Nigerian Civil War; **36 States** were completed in **1996** under **Sani Abacha**.'],
  },
  'syl-ibass-government-178': {
    title: 'Public Corporations & Parastatals',
    outline: 'Statute-created enterprises, NNPC/FAAN/FRSC, control, privatization',
    body:
      '**Public Corporations** (e.g., NTA, FAAN, NRC, NIPOST) are created by **Acts of Parliament** to deliver **essential public services** where private monopoly would exploit citizens or profit is slow.\n' +
      '• **Controls:** Ministerial approval, legislative inquiry, Auditor-General audit, judicial review.\n' +
      '• **Common Problems:** Political interference, corruption, inefficiency, overstaffing, debt.\n' +
      '• **Privatization vs Commercialization:** **Privatization** sells ownership to private investors (e.g., NITEL, PHCN discos). **Commercialization** keeps **government ownership** while running the body for profit without subsidy!',
    traps: ['**Commercialization** retains **government ownership**; **Privatization** transfers ownership to private buyers!'],
  },
  'syl-ibass-government-179': {
    title: 'Local Government Administration in Nigeria',
    outline: '1976 Reform, 774 LGAs, tiers, funding, state-joint account challenges',
    body:
      'Local Government is the **third tier** of government closest to the grassroots (currently **774 LGAs**).\n' +
      '• **1976 Local Government Reform (Murtala/Obasanjo):** Made LGs a **uniform, recognized third tier** nationwide with elected councils, fixed tenure, and statutory funding from the Federation Account!\n' +
      '• **Functions:** Primary education support, primary healthcare, markets, refuse disposal, feeder roads, birth/death registration, naming streets.\n' +
      '• **Challenges:** State interference via State-LG Joint Accounts, lack of fiscal autonomy, low internal revenue, corruption.',
    traps: ['The landmark **1976 Local Government Reform** standardized Nigerian LGs as the **third tier of government**!'],
  },
  'syl-ibass-government-180': {
    title: 'The Military in Nigerian Politics',
    outline: 'Causes of coups, 1966–1999 timeline, achievements, defects',
    body:
      '**Causes of Military Intervention:** Ethnic rivalry, election rigging (1965/1983), massive corruption, economic decline, weak institutions, regional distrust.\n' +
      '**Key Military Rulers:** **Ironsi** (Jan 1966 — Unification Decree 34) → **Gowon** (1966–75, Civil War 1967–70, 12 states, NYSC 1973) → **Murtala Mohammed** (1975–76, 19 states, Abuja FCT) → **Obasanjo** (1976–79, handed power to Shagari!) → **Buhari** (1983–85) → **Babangida** (1985–93, SAP, annulled June 12) → **Abacha** (1993–98, 36 states) → **Abdulsalami Abubakar** (1998–99, returned democracy **29 May 1999**!).\n' +
      '**Rule by Decrees (Federal) & Edicts (State):** Suspends constitution, curtails human rights, zero press freedom.',
    traps: ['Military governments issue **Decrees** at the federal level and **Edicts** at the state level — they suspend democratic constitutions!'],
  },
  'syl-ibass-government-181': {
    title: 'Foreign Policy: Principles & Determinants',
    outline: 'National interest, diplomacy, non-alignment, instruments',
    body:
      '**Foreign Policy** is the set of strategies a state uses in dealing with other states to protect its **national interest** (security, economic prosperity, territorial integrity, prestige).\n' +
      '• **Determinants:** Geography, economy, military strength, population, domestic politics, leadership personality, international law/UN.\n' +
      '• **Instruments:** **Diplomacy** (negotiation/embassies), **Economic aid & sanctions**, **Propaganda / Soft power**, **Military force** (last resort!).',
    traps: ['The ultimate guiding goal of EVERY country’s foreign policy is its **national interest**!'],
  },
  'syl-ibass-government-182': {
    title: 'Nigeria’s Foreign Policy Since 1960',
    outline: 'Africa-centred policy, non-alignment, anti-apartheid, peacekeeping',
    body:
      '**Core Pillars of Nigeria’s Foreign Policy**\n' +
      '1. **Africa as the Centrepiece** (decolonization support for Angola, Namibia, Zimbabwe; **anti-apartheid leadership** in South Africa!).\n' +
      '2. **Non-Alignment** (refused formal Cold War alliance with USA or USSR).\n' +
      '3. **Respect for Sovereignty & Non-Interference** in other states’ internal affairs.\n' +
      '4. **Peaceful Resolution & Multilateralism** (active in UN, AU, ECOWAS, Commonwealth — peacekeeping in Congo, Liberia, Sierra Leone!).\n' +
      '5. **Economic Diplomacy & Technical Aid Corps (TAC)**.',
    traps: ['Nigeria severed/led strong sanctions against **apartheid South Africa** and was labelled a **"Frontline State"** despite geography!'],
  },
  'syl-ibass-government-183': {
    title: 'Nigeria’s Relations with Africa & International Organizations',
    outline: 'AU (OAU 1963), ECOWAS (1975), UN (1945), Commonwealth, OPEC',
    body:
      '• **OAU → African Union (AU):** OAU founded **1963** (Addis Ababa); transformed to **AU (2002)** to speed economic integration & peacebuilding.\n' +
      '• **ECOWAS (1975):** Treaty of Lagos, HQ Abuja; **ECOMOG** peacekeeping in Liberia & Sierra Leone.\n' +
      '• **United Nations (1945, HQ New York):** Main organs — General Assembly, **Security Council** (15 members; 5 permanent veto powers: **USA, UK, France, Russia, China**), ICJ (The Hague), Secretariat.\n' +
      '• **Commonwealth of Nations:** Former British colonies sharing English heritage & democratic values.\n' +
      '• **OPEC (Nigeria joined 1971):** Coordinates oil production/pricing among petroleum exporters.',
    traps: ['Only the **5 Permanent Members** of the UN Security Council (**USA, UK, France, Russia, China**) hold **veto power**!'],
  },
};
