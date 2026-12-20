import type { AuthoredLesson } from './types.ts';

export const COMMERCE_PART_1B: Record<string, AuthoredLesson> = {
  'syl-ibass-commerce-330': {
    title: 'Advertising: Types, Media & Ethics',
    outline: 'Informative/persuasive/competitive, print/broadcast/digital, ARCON',
    body: `**1. Meaning and Roles of Advertising**
**Advertising** is any **paid, non-personal form of public communication** by an identified sponsor promoting goods, services, or ideas through mass media. Its core commercial roles are to introduce new products, boost sales and mass production (lowering unit costs!), build brand loyalty, inform buyers of prices/locations, and fight off rival brands. *Criticisms:* can encourage **impulse buying of harmful/unnecessary goods**, distort truth, raise retail prices, and give big firms unfair advantage over small startups.

**2. Five Types of Advertising**
1. **Informative Advertising:** Purely **factual** — announces new products, technical features, prices, locations, public health alerts, or job vacancies (e.g., NAFDAC safety notice, new bus route timetable).
2. **Persuasive Advertising:** Uses emotion, humour, slogans, music, and celebrity endorsements to **convince consumers to buy** and create strong desire (e.g., soft drinks, perfumes, phones).
3. **Competitive Advertising:** Specifically urges consumers to choose **Brand A OVER Brand B** (e.g., MTN vs Airtel data bundles, toothpaste comparisons).
4. **Generic / Collective / Cooperative Advertising:** Paid jointly by producers to promote an **entire product industry** rather than a single brand (e.g., *"Drink Milk Every Day"*, *"Eat Nigerian Rice"*, *"Buy Made-in-Nigeria"*!).
5. **Direct / Reminder Advertising:** Keeps an already famous brand fresh in consumers’ minds (e.g., Coca-Cola billboard logos at stadiums!).

**3. Major Advertising Media — Strengths & Limits**
• **Television:** Combines **sight, sound, colour, and live demonstration** — massive emotional impact & reach, *but* **very expensive** and fleeting!
• **Radio:** **Cheap**, reaches remote rural areas and non-literate audiences in local languages (*Hausa, Yoruba, Igbo, Pidgin!*), *but* **audio-only** (no pictures!).
• **Newspapers & Magazines:** Newspapers give **daily local reach + permanent written detail** (*coupons/cut-outs!*); Magazines give **glossy colour & niche targeting** (*fashion, cars, tech*), though slower!
• **Billboards / Posters / Transit (Outdoor):** 24/7 visual reminders on busy roads and buses; great for brand logos, weak for long text.
• **Digital / Social Media (Instagram, YouTube, TikTok, Google Ads):** **Cheapest precise targeting** (by age, city, interest!), clickable instant checkout, measurable live analytics — requires internet access and faces *ad-blockers/skipping*.
• **Window Display, Trade Fairs, Direct Mail, Free Samples.**

**4. Regulation & Ethics in Nigeria**
To stop deceptive claims (fake miracle cures, hidden charges, exploitative ads targeting children), Nigeria regulates advertising through **ARCON (Advertising Regulatory Council of Nigeria — formerly APCON)**, alongside **NAFDAC** (food, drug, cosmetics ads), **FCCPC** (consumer deception), and **NBC** (broadcast standards). All ads must be **legal, decent, honest, and truthful**.

**Worked Example 1 — Classifying Ad Types**
*Problem:* Classify these campaigns: (a) *"Drink Fresh Milk Daily — Good for Strong Bones!"* (no brand named), (b) *"Switch to Sparkle Toothpaste — Whitens 2× Faster than Brand X!"*, (c) *"Vaccinate Your Child Free at General Hospital, Saturday 8am."*
*Solution:*
1. **(a)** **Generic / Collective advertising** (promotes the whole dairy industry!).
2. **(b)** **Competitive advertising** (pits one brand against rivals!).
3. **(c)** **Informative advertising** (pure public-service facts!).

**Worked Example 2 — Picking the Right Media**
*Problem:* A rural agricultural cooperative wants to alert small-scale farmers across northern villages about a new drought-resistant millet seed on a tiny budget. Which medium is best and why?
*Solution:*
1. **Local-language Radio** — **low cost**, reaches illiterate listeners directly across remote villages without needing electricity/internet for TV or smartphones!`,
    traps: [
      '**Generic / Collective advertising** promotes a **whole class of goods** (*"Eat Eggs"*); **Competitive advertising** promotes **one specific brand** against rivals.',
      '**ARCON** (formerly **APCON**) is Nigeria’s statutory advertising regulator enforcing honesty and vetting ads before broadcast.',
      '**Radio** is unmatched for **low-cost rural reach**; **TV** offers the strongest **audio-visual demonstration**.',
    ],
  },

  'syl-ibass-commerce-331': {
    title: 'Banking: CBN, Commercial Banks & Cheques',
    outline: 'CBN roles, commercial banks, accounts, cheques, dishonouring',
    body: `**1. Central Bank of Nigeria (CBN — Est. 1958, Commenced 1959)**
The **Central Bank** sits at the apex of Nigeria's financial system. Unlike commercial banks, it does **NOT accept deposits from or lend directly to ordinary citizens**! Its statutory functions are:
1. **Sole Currency Issuer:** Prints and mints Naira notes and coins legally.
2. **Banker & Financial Adviser to the Federal Government:** Holds federal accounts (TSA), collects revenues, issues Treasury Bills/Bonds, and pays public debt.
3. **Banker to Commercial Banks (Lender of Last Resort!):** Holds banks' statutory reserves, operates the clearing house, and lends emergency cash to solvent banks facing temporary shortages.
4. **Monetary Policy Controller:** Regulates money supply and inflation using **MPR (Monetary Policy Rate / Bank Rate)**, **OMO (Open Market Operations)**, **CRR (Cash Reserve Ratio)**, and **Liquidity Ratio**.
5. **Manager of Foreign Reserves & Exchange Rate:** Stabilises the Naira internationally and enforces **FX** rules.
6. **Supervision & Licensing:** Licenses and examines commercial banks, microfinance banks, and fintechs to prevent bank failures.

**2. Commercial Banks & Types of Bank Accounts**
Commercial banks accept deposits from the public and earn profit mainly by **charging higher interest on loans than they pay on deposits**! Other services include **safe custody, funds transfer, credit creation, foreign exchange, ATM/POS/cards, issuing bank drafts, and acting as executors/trustees**.
• **Current Account:** Used by **businesses and salary earners** — operates with **cheques**, allows **bank overdrafts** (*pre-approved short-term negative balance!*), charges maintenance fees (**COT/SMS**), and usually earns **zero interest**.
• **Savings Account:** Designed for **small personal savers** — earns **regular interest**, uses ATM/passbook/app, **no cheque book, no overdraft**.
• **Fixed / Time Deposit Account:** Large sum **locked away for a fixed term** (e.g., 3, 6, 12 months) — earns the **HIGHEST interest rate**; early withdrawal triggers a penalty!

**3. Cheques — Parties, Crossings & Dishonouring**
A **cheque** is an unconditional written order instructing a banker to pay a stated sum on demand.
• **Drawer:** The **account holder** who writes and signs the cheque!
• **Drawee:** The **BANK** ordered to pay out the money!
• **Payee:** The **person/firm** named to receive payment!

*Types of Crossings:*
• **Open (Uncrossed) Cheque:** May be cashed directly **over the bank counter** (*risky if stolen!*).
• **General Crossing:** Two parallel diagonal lines drawn across the face (with/without *" & Co."*) — **MUST be paid into a bank account** (cannot be cashed over the counter!).
• **Special Crossing:** Name of a **specific bank** written between the lines (e.g., *Access Bank*) — **MUST be paid into that exact bank**! (*"Account Payee Only"* restricts further endorsement completely!)

**Why a Bank Dishonours ("Bounces") a Cheque:**
1. **Insufficient funds** (*stamped **R/D — Refer to Drawer** or **N/S**!*).
2. **Irregular / mismatched signature**.
3. **Stale cheque** — presented **more than 6 months** after its written date!
4. **Post-dated cheque** — presented *before* the date written on it!
5. **Amount in words differs from figures**.
6. **Unsigned alterations, torn/mutilated cheque, stopped cheque** (*countermanded*), or notice of the **drawer’s death, insanity, or bankruptcy**.

**Worked Example 1 — Identifying Cheque Parties**
*Problem:* Chinedu keeps his account with Zenith Bank and writes a cheque payable to Hauwa Stores. Name the Drawer, Drawee, and Payee.
*Solution:*
1. **Drawer** = **Chinedu** (writes & signs!).
2. **Drawee** = **Zenith Bank** (pays!).
3. **Payee** = **Hauwa Stores** (receives!).

**Worked Example 2 — Why Cross a Cheque?**
*Problem:* Explain why a Lagos firm paying ₦2 million to a contractor writes *"A/C Payee Only"* inside two parallel lines on the cheque.
*Solution:*
1. It prevents thieves from cashing the cheque over the counter **and** forces funds solely into the named payee’s traceable bank account — eliminating cash theft risk!`,
    traps: [
      '**Drawer** = account holder writing the cheque; **Drawee** = **the BANK**; **Payee** = receiver of cash — do not swap Drawer and Drawee!',
      'A **stale cheque** is older than **6 months** from the date written on it.',
      'Only a **Current Account** normally permits **cheque books** and **overdrafts**; **Fixed Deposit** pays the **highest interest**.',
    ],
  },

  'syl-ibass-commerce-332': {
    title: 'Communication Systems',
    outline: 'Postal, telecoms, courier, internet, importance to trade',
    body: `**1. Meaning and Commercial Importance of Communication**
**Communication** is the transmission of information, ideas, messages, and instructions from a **sender** through a chosen **channel/medium** to a **receiver** (with feedback to confirm understanding!). Without fast, accurate communication, modern commerce collapses: buyers could not verify prices, banks could not clear instant transfers, ships could not coordinate port arrival, and head offices could not monitor distant branches.

**Core Benefits to Trade:**
• Speeds up **enquiries, quotes, orders, and payments**, cutting waiting time.
• Links producers with **international suppliers and markets** 24/7.
• Reduces **stock-outs, excess warehousing, and costly business travel** (video calls replace flights!).
• Builds customer trust via **tracking updates, receipts, and after-sales support**.
• Supports **advertising, mobile banking, and real-time logistics**.

**2. Traditional Postal Services (NIPOST in Nigeria)**
Operated by the **Nigerian Postal Service (NIPOST)**:
• **Ordinary & Registered Mail:** Regular letters and insured high-value envelopes (signed receipt on delivery!).
• **Poste Restante:** Letters held safely at a post office for travellers without a fixed street address!
• **Business Reply Service:** Pre-paid return envelopes boosting survey/order replies.
• **Parcels & EMS (Express Mail Service / Speedpost):** Fast tracked parcels across towns and overseas.
• **Money Orders & Postal Orders:** Remitting modest cash safely to people without bank accounts.
• **P.O. Box & Private Mail Bag (PMB):** Secure lockable mail collection boxes.

**3. Private Courier Services**
Fast **door-to-door** pickup and delivery of urgent documents, passports, medical samples, and e-commerce parcels with real-time GPS tracking and proof-of-delivery signatures — e.g., **DHL, FedEx, UPS, GIG Logistics, Red Star Express**. Faster and more reliable than regular post, though pricier.

**4. Telecommunications & Digital Communication**
• **Voice Calls, SMS & USSD:** Instant mobile communication even without smartphones.
• **Internet, Email & Cloud Platforms:** Instant global transmission of PDF invoices, contracts, Bills of Lading, and high-resolution catalogues at virtually zero marginal cost.
• **Video Conferencing & VoIP:** Zoom, Teams, WhatsApp Business — live multi-country board meetings and remote customer support!
• **EDI (Electronic Data Interchange):** Automated computer-to-computer exchange of standard orders and invoices directly between retail supermarkets and factory suppliers — zero paper, zero re-typing errors!
• **Satellite & Fibre-Optic Networks:** Enable global stock-exchange trading, maritime ship tracking, and live financial broadcasts.

**5. Barriers to Effective Communication**
Messages fail due to **network/power outages, noisy channels, language barriers, unclear jargon, poor timing, wrong addresses, or lack of feedback** — so businesses verify critical orders in writing!

**Worked Example 1 — Choosing the Best Channel**
*Problem:* An exporter in Lagos must send original signed shipping documents urgently to a buyer in London within 48 hours. Which service fits best?
*Solution:*
1. An **international private courier service** (e.g., DHL / FedEx) — offers **fast door-to-door air transit, customs clearance, tracking, and signed proof of delivery**.

**Worked Example 2 — Explaining Poste Restante**
*Problem:* A travelling auditor moving between cities has no permanent street address in Port Harcourt. Which NIPOST facility allows her mail to wait safely for collection?
*Solution:*
1. **Poste Restante** — letters addressed *"c/o Poste Restante, General Post Office, Port Harcourt"* are held safely until the recipient collects them in person with valid ID.`,
    traps: [
      '**Poste Restante** serves **travellers without a fixed local address**; **Private Mail Bag (PMB)** serves **firms receiving high volumes of mail**.',
      '**Courier services** specialize in **fast door-to-door tracked delivery** of urgent documents and parcels.',
      '**EDI (Electronic Data Interchange)** transmits structured orders/invoices **directly computer-to-computer** without paper.',
    ],
  },

  'syl-ibass-commerce-333': {
    title: 'Insurance: Principles & Types',
    outline: '6 core principles, life assurance vs insurance, non-insurable',
    body: `**1. Meaning of Insurance & Risk Pooling**
**Insurance** is a legal contract whereby one party (**the insurer**) agrees, in return for a regular fee (**the premium**), to compensate another party (**the insured**) against financial loss arising from a specific uncertain event (**the peril**, e.g., fire, flood, accident, burglary). It works by **pooling risks**: thousands pay small premiums into a common fund so the unlucky few who suffer loss are rescued! *(Contrast **gambling**, which *creates* artificial risk for profit; insurance *reduces* existing pure risk!)*

• **Insurable Risks:** Probabilities can be statistically calculated from past records (fire, motor accidents, theft, marine loss, death).
• **Non-Insurable Risks:** Cannot be measured reliably mathematically (bad management, sudden change in fashion, business competition, war, losses from breaking the law!).

**2. The Six Essential Principles of Insurance**
Every valid policy rests on six ironclad legal doctrines — heavily tested in JAMB!
1. **Utmost Good Faith (*Uberrimae Fidei*):** Both parties must **disclose ALL material facts truthfully and completely** without hiding anything (e.g., declaring a serious heart condition on life cover or petrol drums stored inside a shop). Concealment makes the policy **void**!
2. **Insurable Interest:** You can **ONLY** insure property or a life where **YOU personally suffer direct financial loss** if it is damaged or dies! (You can insure your *own* car, house, spouse, or business debtor — **NOT** your neighbour's car or a stranger's house!)
3. **Indemnity:** Restores the insured to their **exact prior financial position before the loss — NO profit may be made!** *(**BIG EXCEPTION: LIFE ASSURANCE & Personal Accident!** Human life has no market price, so indemnity does NOT apply to life policies!)*
4. **Proximate Cause:** Insurer pays **ONLY** if the **nearest, direct, dominant cause** of loss is an **insured peril** (e.g., a fire policy pays for smoke/water damage caused fighting a fire, *not* unrelated roof rot!).
5. **Subrogation:** Once the insurer pays a claim **in full**, the insurer **steps into the shoes of the insured** — taking over ownership of any **damaged scrap/salvage** AND any legal right to sue a negligent third party! (Prevents the owner from collecting *twice*!)
6. **Contribution:** If the same property is **double-insured** with two insurers, both insurers **share the payout proportionally** upon loss — the owner still gets only 100% of actual loss, **never 200%!**

**3. Insurance vs Assurance + Major Policy Types**
• **Insurance:** Covers events that **MAY** happen (fire, burglary, motor [third-party vs comprehensive], marine [*hull, cargo, freight*], fidelity guarantee [staff fraud!], consequential loss, public liability).
• **Assurance:** Covers events that **MUST** happen eventually — **death or old age** (**Life Assurance**: *Whole Life* pays on death; *Endowment* pays on death **OR** surviving a set maturity age!).

**4. Average Clause (Penalty for Under-Insurance!)**
If you deliberately under-insure a building to pay cheaper premiums, the insurer penalises partial losses proportionally using the **Average Clause**:
**Claim Payout = (Sum Insured ÷ Actual Value of Property) × Actual Loss**

**Worked Example 1 — Average Clause Calculation**
*Problem:* A warehouse actually worth **₦20,000,000** is insured for only **₦12,000,000** under a policy containing an average clause. A fire destroys goods worth **₦5,000,000**. How much will the insurer pay?
*Solution:*
1. Payout = (₦12,000,000 ÷ ₦20,000,000) × ₦5,000,000 = 0.6 × ₦5,000,000 = **₦3,000,000**! *(The owner bears the remaining ₦2,000,000 as a self-insurer!)*

**Worked Example 2 — Contribution Principle**
*Problem:* A shop worth **₦4,000,000** is insured with Insurer A for **₦3,000,000** and Insurer B for **₦1,000,000**. Fire causes **₦800,000** damage. How much does each insurer pay?
*Solution:*
1. Total cover = ₦3M + ₦1M = ₦4M (**ratio 3 : 1**).
2. Insurer A pays 3/4 × ₦800,000 = **₦600,000**; Insurer B pays 1/4 × ₦800,000 = **₦200,000** (total = **₦800,000** — no profit!).`,
    traps: [
      '**Indemnity, Subrogation, and Contribution** do **NOT apply to Life Assurance** because human life cannot be valued in Naira!',
      '**Insurance** covers events that *may* happen; **Assurance** covers events that *must* happen (death / maturity).',
      '**Fidelity Guarantee Insurance** protects an employer specifically against **fraud/embezzlement by dishonest employees**!',
    ],
  },

  'syl-ibass-commerce-334': {
    title: 'Tourism in Commerce',
    outline: 'Types, benefits, Nigerian tourist sites, barriers',
    body: `**1. Meaning and Types of Tourism**
**Tourism** is the temporary travel of people away from their usual home environment (for **more than 24 hours and less than one year**) for leisure, culture, religion, business, health, or education, without taking up permanent paid employment at the destination.
• **Domestic Tourism:** Citizens travelling *within* their own country (e.g., Lagos family visiting Obudu or Yankari).
• **International (Inbound / Outbound) Tourism:** Crossing national borders. **Inbound foreign tourists** bring foreign currency into Nigeria — counted as an **invisible export** in Nigeria's **Balance of Payments**!
• **Specialised Forms:** *Eco-tourism* (wildlife/nature), *Cultural/Heritage tourism* (festivals, palaces), *Religious tourism* (pilgrimages), *Medical tourism*, *Business/Conference tourism*.

**2. Economic & Commercial Benefits of Tourism**
1. **Foreign Exchange Earnings:** Spending by foreign visitors on hotels, crafts, food, and flights injects dollars/pounds into the local economy.
2. **Job Creation:** Generates millions of direct and indirect jobs across airlines, hotels, tour guides, drivers, chefs, artisans, and entertainment.
3. **Stimulates Aids to Trade:** Drives upgrades in **roads, airports, banking (FX/ATMs), telecoms, hospitality, and security**.
4. **Preserves Cultural Heritage & Wildlife:** Revenue funds conservation of endangered species and traditional arts/crafts.
5. **Tax Revenue & Local Growth:** Hotel occupancy taxes, visa fees, and park entry tickets raise government revenue and revive rural towns!

**3. Major Tourist Attractions in Nigeria (High-Yield Exam List!)**
• **Yankari Game Reserve** (*Bauchi State*) — elephants, wildlife, Wikki Warm Spring!
• **Obudu Mountain Resort (Cattle Ranch)** (*Cross River State*) — cool highland climate, cable car!
• **Ikogosi Warm Spring** (*Ekiti State*) — warm and cold springs meeting side by side!
• **Erin-Ijesha (Olumirin) Waterfall** (*Osun State*) — seven-layered waterfall!
• **Olumo Rock** (*Abeokuta, Ogun State*) — historic Egba fortress rock!
• **Zuma Rock** (*Niger State, near Abuja*) — iconic monolith on the Abuja–Kaduna highway!
• **Osun-Osogbo Sacred Grove** (*Osun State*) — UNESCO World Heritage site!
• **Argungu International Fishing Festival** (*Kebbi State*) & **Calabar Carnival** (*Cross River State*)!
• **Tinapa Business & Leisure Resort** (*Calabar*) & **Badagry Slave History Sites** (*Lagos*)!

**4. Challenges Hindering Nigerian Tourism & Solutions**
Key barriers include **insecurity (kidnapping/banditry)**, **poor roads/rail and irregular electricity**, **weak global marketing**, **visa bottlenecks**, and **poor maintenance** of parks/museums. Solutions: stronger highway/park security, **public–private partnerships (PPPs)** to refurbish resorts, reliable power/broadband, simplified e-visas, and active global digital branding!

**Worked Example 1 — Tourism in Balance of Payments**
*Problem:* European tourists spend €500,000 in Calabar hotels during Carnival. Is this an *export* or *import* for Nigeria, and *visible* or *invisible*?
*Solution:*
1. **Invisible Export!** Foreigners pay money *into* Nigeria (export earning), and the product enjoyed is hospitality/experience rather than a physical crate shipped abroad (*invisible*!).

**Worked Example 2 — Matching Nigerian Attractions**
*Problem:* Name the Nigerian state hosting: (a) Ikogosi Warm Spring, (b) Yankari Game Reserve, (c) Obudu Mountain Resort.
*Solution:*
1. **(a)** **Ekiti State**; **(b)** **Bauchi State**; **(c)** **Cross River State**.`,
    traps: [
      'Foreign tourists spending money locally count as an **INVISIBLE EXPORT** (credit entry in the Balance of Payments); Nigerians travelling abroad count as an **invisible import**!',
      'Excursions lasting **under 24 hours** (day-trippers) are normally classed as **excursionists**, not full overnight tourists.',
    ],
  },
};
