# Market Research: Podium, Yext, Birdeye

Date: 2026-12-16. Added at the PM's request.

**What this is:** competitor research from public sources (filings, press releases, YouTube interviews, review sites). These are observations about *other companies*, not findings about SocialPilot's own users, so they don't replace the insight check in AGENTS.md §2a for our own data. Use this file for context and ideas when designing the trial experience.

**How to read the tags**
- [Vendor] = the company's own claim (press release, filing, its own video). Treat numbers as claims.
- [Independent] = third party: user reviews, analysts, competitors' videos (which may be biased).
- [Video] = taken from a YouTube transcript (timestamps in Sources).
- [Mockup] = our own illustration of how something works. These are not real screens.

---

## 1. Summary

**One line each**
- **Podium:** went *deeper* into small businesses by selling AI "employees" that do customer-facing work (answer leads, book jobs). It grows through agent revenue in a few industries.
- **Yext:** *pushed small businesses out on purpose* to focus on enterprise. Its recent growth came from an acquisition and cost cuts, not AI. It's now coming back to small businesses with a free text-message agent (Corvo).
- **Birdeye:** kept a broad small-business base and grew by landing with reviews and cross-selling more modules, at very low cost. It's now moving upmarket with "AI Coworkers."

**The shared pattern (all three have converged on it)**
1. A job-based AI owner: one AI "person" owns one result, e.g. Podium's Jerry/Larry, Yext's Scout/Corvo, Birdeye's Jay/Myna/Robin.
2. Suggest, then the user approves: AI prepares the work, and a human says yes (with configurable automation).
3. Outcomes, not dashboards: show "what happened / did it work", not more charts.

**The open question for SocialPilot:** all three charge hundreds of dollars per location and use people to onboard customers. SocialPilot charges $10–30 per location. How do we get the first win *without* a human doing the setup?

| | Podium | Yext | Birdeye |
|---|---|---|---|
| Small-business strategy | Went deeper with AI employees | Pushed small customers out, now re-entering via Corvo | Kept them; moving upmarket |
| How it grew | AI agent revenue; vertical focus (auto, home services, med spa) | Hearsay acquisition + cost cuts | Cross-selling modules, low cost base, enterprise AI deals |
| Retention | Annual contracts | Listings lock-in (revert on cancel), enterprise contracts | Annual prepaid contracts, auto-renew |
| Price (approx.) | Custom/premium; ~$2,500/mo per AI agent | Quote via sales; Corvo free / Plus paid | $299 / $349 / $449 per location per month |
| AI products | Jerry, Larry, Avery (AI employees), Operator, Rainmaker | Scout, Action Center, Corvo AI | BirdAI: Jay, Myna, Robin (AI Coworkers), Search AI |

---

## 2. Podium

### 2.1 Snapshot and growth story
- Started by helping the founder's dad's tire shop get reviews via text message. Built for that busy owner, who said he had "no time for that" and never used it. That is the trial-user problem in one sentence. [Video]
- Before AI, it proved demand by hand: in 2015 an employee answered a customer's texts manually, posing as the software, until it couldn't scale. [Video]
- First AI attempt (2021, GPT-3.5) for review replies failed: it answered 1★ reviews with "we're a small business, don't be mean to us". Shelved. [Video]
- Restarted narrow (late 2023): best engineers given one job, answering car-dealer leads and booking test drives, then selling it. That became **Jerry** (AI BDC, the person who handles leads and appointments). [Video]
- Growth numbers [Vendor]:
  - About $100M agent revenue in about 24 months, later $150M AI ARR. Eric says this is contract revenue, not one month ×12.
  - 4,000 dealers on Jerry (Sep 2026), up from 3,000+ in mid-2025.
  - About 10,000 AI employees sold across industries; 10M+ customer conversations.
  - About 50% of revenue now from car dealerships; Podium is in about 30% of US OEM dealers, and its AI in about 10%.
  - 60,000+ customers; $420M raised in total.
  - About $2,500/month per AI agent (contrasted with a $5k/month reporting tool).
- Earlier: layoffs of 12% (Dec 2022) and 23% (Aug 2023). The company was rebuilt around AI while keeping customer workflows and data. [Independent]
- Industry-specific AI employees: **Jerry** (auto), **Larry** (home services: calls and booking), **Avery** (med spa; owners rename it). Med spa runs like a startup inside Podium with its own sales, product, onboarding and support. [Video]
- **Operator** = an AI business manager that coordinates the other agents. Priced by usage; very heavy users get a call about a price increase. [Video]
- **Home-services AI operating system** (Dec 2026): Larry + Operator + an AI Membership Coordinator, plus field-service management, estimates and invoices, which competes with ServiceTitan. [Vendor]
- **ServiceTitan cut-off** (Aug 2026): ServiceTitan ended Podium's integration with 4 weeks' notice in busy season, affecting about 1,000 shared customers. Podium says ServiceTitan wanted a revenue cut. [Independent/Video]
- Podium does almost no product marketing: sales and account managers spread new features. Its affiliate program pays $500 per new customer. [Video]

### 2.2 How it works in action [Mockup based on Podium sources]
1. **Set a goal.** Onboarding asks: "What do you wish you could do but don't have the people for?" The owner picks one goal (grow, or do the same with fewer people) and one narrow starting point (e.g. after-hours only). Podium warns that mistakes will happen early.
2. **After hours.** Larry answers the 10 PM text or call and books the job. The visible early win is the owner walking in to jobs already booked. In med spas, 40% of Avery's bookings happen after hours.
3. **Asks for help.** When data is missing (e.g. is the part in stock?), the AI pings the right person ("human in the loop"), gets the answer and continues.
4. **Corrections become rules.** The owner says "never quote ductwork, offer an estimate visit" and it becomes a rule. AI Studio also suggests changes based on the conversations that converted best.
5. **Operator suggests, owner approves.** It spots a problem (e.g. callers drop off when the next slot is 2 weeks out), proposes a fix, and applies it only after approval. Van Horn saw about 20% more service bookings in week 1. [Vendor]
6. **After the job.** Review requests and invoice reminders go out automatically. The membership coordinator brings customers back. Air Design Heating and Cooling claims 187 jobs and $35K with zero staff calls. [Vendor]

### 2.3 Onboarding and adoption practices [Video]
- Buyers treat it like hiring: "buy AI like interviewing an employee, not buying software."
- About 90 days of training, done like coaching a new hire; the AI is tuned per business (pushy for high-volume dealers, consultative for luxury).
- Expectation-setting up front: "Jerry will make a mistake, guaranteed."
- On-site onboarding for anything that replaces human labor. In one example, an engineer spent 6 hours in a coffee shop building in a skeptical GM's feedback; the GM then got mad when staff interrupted Jerry.
- Value only shows up if the owner changes how they work, so Podium sets the goal with each customer.
- Training the AI on a dealer's old text messages made it *worse*, because the texts were full of bad habits.
- Starting narrow wins trust: a 700-location collision chain started with after-hours and weekend calls only, which grew to 61% of all calls at 96% satisfaction. [Vendor]
- Van Horn's path: reputation management first, then web chat in the same inbox, then AI. Reviews were the way in. [Vendor video]
- **Rainmaker** (opt-in): tests the best-performing setups across customers on a small slice of traffic, then suggests or applies proven changes. Example win: splitting long messages into short ones raised conversion. Customers want better targeting, not more messages. [Video]

### 2.4 What users say / complaints [Independent]
- Contracts, cancellation and price are the most common complaints. Prices went from published ($399/$599) to hidden.
- Worth it mainly when several modules are used; a very small business that only needs texting pays for unused features (BizGuide).
- Cons reported: limited search and reporting, notification glitches, a weaker mobile app, mixed reviews for Phones, support quality that depends on the rep.
- Silent failures: after the ServiceTitan cut-off, review requests stopped and nobody noticed for about a month. Annual contracts meant customers still owed for an integration that no longer worked.
- A competitor claims a customer left because Podium's AI "was not generating any business" (biased source).
- An electrician who saw the home-services demo found the AI impressive but the boring basics (scheduling, dispatch, job costing) thin.

### 2.5 Customer stories [Vendor]
- Van Horn Auto: about 70% faster lead response, 8× more conversations than top reps, up to 30% higher conversion. Freed-up staff moved into specialist roles.
- Central Maine Motors: 148 sales, about $600K.
- Rise Rejuvenation (med spa): a painful 6–8 weeks, asked to turn it off; Operator later filled the membership goal.
- Dealer service: 87% of bookings finished with no human; 40% of service calls had been going unanswered.

### 2.6 Lessons from Podium for SocialPilot
1. Start where nobody is working, e.g. auto-replies to reviews that arrive overnight or on weekends.
2. Reviews get them in the door; then expand into one inbox and one system.
3. Make one visible early win and point to it ("X reviews replied, Y new reviews this week").
4. Suggest, then one click to apply, as with Operator.
5. Ask for one goal at signup and set up around it.
6. Learn from many customers at once (opt-in), e.g. the best review-request wording and timing.
7. Silent failures cause churn: alert when review-request sends drop.
8. Unused features cause churn: push adoption of multiple features during the trial, and make reports a strength.
9. Set expectations honestly ("the AI will make mistakes; correct it like a new hire").
10. Prove demand by hand before automating.

---

## 3. Yext

### 3.1 FY26 shareholder letter (Q4 FY26, 9 Mar 2026) [Vendor]
- Revenue: FY26 $446.6M (+6%), Q4 $112.0M (−1%). Growth was "entirely driven by" the Hearsay acquisition (Aug 2024).
- Profit: Adj. EBITDA $107.3M (24% margin, up from 16%); GAAP net income $37.9M (was a −$27.9M loss).
- Sales and marketing fell to 30% of revenue (from 42%). Management says the cost reset is "largely behind us."
- Total ARR $444.3M, basically flat; about $8.4M of that is from currency.
- **≥$50K customers:** $403.6M ARR (91%), +2%, NRR 99%, GRR 90%.
- **<$50K customers:** $40.6M ARR (9%), −14%, NRR 86%, **GRR 75%**. By Q1 FY27 it was $37.7M, −19%.
- Yext has "largely eliminated" sales resources for the small segment and sends less self-sufficient SMBs to resellers. Self-sufficient SMBs are expected to be served by AI and automation.
- Reporting: the direct/reseller split is replaced by a size split; no financial guidance and no quarterly earnings calls any more; investor days planned.
- Buybacks of $67.0M in FY26 plus a tender offer for 18–20% of shares; $99M of debt raised.
- Outlook: stable to modestly growing ARR.

### 3.2 Why Yext pushed small customers out (Walrath, CEO) [Video]
- Enterprise customers (high margin) were churning, and Yext covered the gap by signing small businesses that cost a lot to acquire and lost money.
- He raised sales and marketing to about 70% of revenue to grow out of it, and nothing changed.
- The fix: focus the roadmap on enterprise, help unprofitable small customers "find the door", and accept 2–3 years of negative growth.
- Headcount was roughly halved and more than $100M of cost removed. Sales, success and solutions roles are merging into teams that each own a "book" of customers.
- He grants that lightweight SMB software is at risk from AI-native rivals.
- About 20M US location-based businesses, failing at about 20% a year: a built-in churn floor for any SMB product.

### 3.3 Scout (enterprise AI)
- What it is: AI search visibility and competitive intelligence. It tracks you against your 20 closest rivals, shows how AI describes you, and recommends fixes. Built partly on the Places Scout acquisition (Feb 2025) and 2B+ data points; brand-level AI search was added via GoShine (late 2026). A Scout MCP exists for other AI tools. [Vendor]
- **Action Center** (Sep 2026): agents carry out Scout's fixes across listings, reviews, social and pages, e.g. localizing posts and turning 5★ reviews into social content. People approve where judgment matters. [Vendor]
- Data point: about **42% of AI citations come from online directories** and about 44% from brand-owned sites; reviews lift AI visibility for brands that generate and respond to them. [Vendor]
- **In action** [Mockup based on the Organic Krush video]:
  1. Goal ("win back fall regulars"); Scout already knows the account.
  2. Diagnose: where you lose to rivals (search, AI answers, reviews, missing pages).
  3. Plan sized to the team (e.g. 3 tasks a week per manager; menu changes wait until October).
  4. Agents act; people approve; store managers get phone alerts with the task *and the reason*.
  5. The owner sees only: needs your decision / what's new / how it's going.
  6. A 6-week "did this work matter?" check, then a new goal. (Yext gave no result numbers.)
- **AI-search content loop:** rank the questions where you lose → read the top 20 sources AI cites → write a brief and an article → link each piece to the change in visibility. [Video]
- Price: quoted per location after a sales demo; no self-serve. [Independent]

### 3.4 Corvo AI (small business, Sep 2026)
- A free scan at askcorvo.com shows platforms you're missing from, wrong hours/name/categories, who ranks above you, and whether ChatGPT recommends you or a rival. [Vendor]
- It's all text messages: the owner texts a change ("closed Monday"), Corvo repeats it back, the owner replies "yes", and it updates everywhere. A morning brief arrives by text; review replies and competitor checks also happen in the thread. No dashboard to log into. [Vendor]
- Free covers Google, Bing, Apple and Facebook; **Corvo Plus** covers 50+ platforms in real time. [Vendor]
- Hook number: businesses on 50+ platforms got about 2× the calls (about 66 vs 38 a month for one location). [Vendor]
- Partner program: agencies get a co-branded link, tracked signups and a revenue share of Plus fees. [Vendor]
- It was pushed out early: it was in "alpha" about a month before Walrath's interview, and he forced about $2K of paid ads over one weekend to get real signups. [Video]
- A Yext executive said small business owners don't want another dashboard to check. [Vendor]
- **In action** [Mockup]: (1) free scan shows gaps → (2) the first fix happens in the signup message → (3) a morning brief suggests the next fix → (4) the owner texts a change and replies "yes" → (5) review replies are drafted and edited in plain words → (6) upgrade to Plus for the remaining platforms (the gap the scan already showed).

### 3.5 "Outcomes, not dashboards" at Yext
- The Reviews Overview screen was deprecated (Dec 2025) as duplicate analytics. [Vendor]
- The Listings Performance tab follows a funnel: impressions → clicks → estimated conversions and revenue. [Vendor]
- The platform increasingly "recommends (and in many cases executes)" actions. [Vendor]
- Caveat: enterprise customers still have Report Builder; dashboards moved behind the "what to do next" layer.

### 3.6 Are Scout and Corvo driving Yext's growth? **No (not yet).**
- FY26 growth came from Hearsay; ARR is flat apart from currency; profit came from cost cuts.
- Scout is called "one of the fastest growing products", but no adoption or revenue numbers are given. In mid-2026 Yext still only expected it to be "meaningful" in FY27. It helps renewals, upsells and prospects.
- Corvo is too new, and small-business ARR was still falling (−19%).

### 3.7 What users say [Independent]
- G2 4.4 (about 1,100 reviews) vs Trustpilot 2.0 (348 reviews; split 48% 5★, 35% 1★): customers either love it or hate it.
- Listings revert or go stale when you cancel ("held hostage"); hard to cancel; auto-renew.
- No trial, no public price (sales call only).
- Agencies leave over a clunky tool, slow support, and recurring per-location cost as the client list grows (Whitespark agency story).
- Users like updating once and having it sync everywhere, and AI reply drafts (often edited to add a personal touch).

### 3.8 Lessons from Yext
- **Copy:** show the gap before asking for effort (free scan); suggest, then one "yes"; report outcomes, not dashboards; meet owners where they are (text, no login); give a reason to care in numbers; size the work to the team.
- **Avoid:** small customers served by people lose money (75% vs 90% GRR); buying growth doesn't fix churn; lock-in breeds resentment; no trial or price; clunky tool and slow support.
- **Watch:** Corvo's free tier overlaps our $20 Listings plan; the Corvo partner program targets the same agencies we serve.

---

## 4. Birdeye

### 4.1 Growth story in 3 stages
1. **2012–2021: small-business reviews tool.** Review requests and monitoring for local businesses; surveys added in 2017, then messaging and payments. Sales-led (phone, tradeshows, annual contracts). 80,000 businesses by early 2022. [Vendor]
2. **2022–2023: more products, more countries.** $60M Series C (Accel-KKR, about $93M raised in total); Social and Appointments launched; acquired Cube Online (UK, Australia, NZ), reaching 100,000+ businesses and about 1,000 staff. **$100M ARR in 2023 with under $10M burned since founding**, credited to an "onshore/offshore cost structure" (big team in India). [Vendor]
3. **2025–2026: enterprise AI.** BirdAI vision (May 2025), Search AI for ChatGPT/Gemini visibility (Sep 2025), agentic platform with 10+ agents (Sep 2025), Listings Optimization Agent, then AI Coworkers (Sep 2026). Enterprise customers +113%, average enterprise deal +135%, $100K+ customers more than doubled, pipeline doubled; **81% of enterprise customers use 4+ products**. #1 enterprise ranking in 10+ G2 categories (Spring 2026). [Vendor]

### 4.2 The product engine
- **Review requests run by themselves.** Integrations (3,000+, e.g. Dentrix, Open Dental, Eaglesoft, athenahealth, eClinicalWorks, POS and CRMs) pull in each visit and send requests by text daily, automatically. Users say it relieves front staff of asking for reviews. [Vendor/Independent]
- Then everything else is sold on top: one inbox for reviews, texts and webchat; listings; social; surveys; payments; appointments; referrals.
- Pricing [Independent estimates]: **Starter $299, Growth $349, Dominate $449 per location per month**, prepaid annually, plus onboarding fees (about $1,000 per location) and add-ons; custom quotes at 4+ locations. That's 10–30× SocialPilot's price.
- G2: about 1 month to implement, about 9 months to ROI. [Independent]

### 4.3 What users say [Independent]
- G2 4.7 from about 4,300 reviews. Praise: easy to use (about 1,070 mentions), fast support (about 750), more reviews (about 500), reviews in one place (about 500). Many reviews thank onboarding reps by name.
- Product complaints: missing features such as reports and TikTok (about 250), slow UI and weak AI (about 160), limited features (about 150), learning curve (about 140), confusing review management and spam removal.
- Outside G2, **contracts and cancelling dominate**: 116 BBB complaints in 3 years. The policy allows early closure only with an opt-out clause; annual auto-renew; tradeshow signups bound by contract; a "gym membership"-style comparison.
- **Unverified allegations** (BBB): reviews collected on Birdeye's public business pages disappearing, and negative reviews appearing there while Birdeye was pitching the business. They recur but are not proven.
- An agency partner says Birdeye competing with partners is awkward.

### 4.4 Growth drivers beyond enterprise deals (most important first)
1. Automation that makes results visible: review counts rise with no staff effort, so renewals are easier.
2. Starting with one industry: dental and healthcare integrations, then appointments and recalls, make it hard to rip out.
3. Using its own product for marketing: it asks customers for reviews right after onboarding, giving 8,000+ reviews on its own page and 4,300+ on G2 (vs about 1,100 for Yext). That wins G2 rankings and inbound leads.
4. High-touch service at low cost: named onboarding reps, mostly offshore.
5. Annual prepaid contracts: cash up front, churn delayed (and complaints).
6. Tiered bundles: each tier adds modules (webchat, social, chatbot).
7. Agencies resell it.

### 4.5 AI Coworkers, explained simply (launched 9 Sep 2026) [Vendor]
There are **3 coworkers**. Each owns one result and manages a team of small **agents** (27–30+ in total). Why: the CEO says "nobody wants to remember the name of 27 agents". You name the outcome and a coworker owns it.

| Coworker | Like a… | One job | Agents it manages | Example |
|---|---|---|---|---|
| **Jay** | Marketer | Get new customers to find the business | Review generation, review response, review marketing, review tagging, listings, AI search (ChatGPT/Gemini), local and FAQ pages, social publishing and engagement, campaigns, segmentation | A 5★ review comes in; Jay replies and turns it into a social post |
| **Myna** | Receptionist | Book appointments, run the front desk | Answers calls, booking, reminders, waitlists, recalls, insurance checks, outbound | A 9 PM call with tooth pain is booked for 8 AM and confirmed by text |
| **Robin** | Customer care manager | Find what customers dislike and get it fixed | Surveys, sentiment, ticketing, reports | Repeated wait complaints become a ticket for that clinic's manager |

- **They share memory and work together.** Birdeye's example: a 1★ review about recurring waits. Jay posts a compliant reply; Robin opens a ticket for that location's leadership and removes the customer from marketing sends, within seconds. Another example: a booking pattern Myna spots can trigger a survey from Robin or a listings update from Jay.
- **Myna's call flow:** identify the caller → match the patient record → work out why they're calling → apply the practice's rules → find a slot → book and confirm by text. Claims: resolves 85% of calls on her own, takes 44% of front-desk work off staff, books 47% more appointments. Healthcare and dental only so far.
- **Guardrails:** humans decide what runs automatically and what needs approval, per workflow and per location; feedback works like coaching; every action is traced. Agent Studio builds custom agents from sample call transcripts.
- Reported results: a healthcare system with +30% AI visibility and 2.2× monthly reviews; 49,000 reviews handled by the Review Response Agent, 91% with no human edit; a dental group with +29% review volume; senior living with +53% leads; self-storage with 62% auto-pay adoption.

### 4.6 How it maps to SocialPilot
- **Jay ≈ SocialPilot's feature set**: review requests, review replies, listings, social, campaigns, widgets and pages. Birdeye didn't add features; it put existing ones under one named owner with one result ("get found").
- **No Myna equivalent**: we don't do calls or bookings.
- **Robin ≈ our feedback forms + reports.**
- This matches the PM's idea that an AI layer can combine existing features into a flow for one job, and Birdeye's per-workflow approvals match our principle that the AI acts only with user approval.

---

## 5. Cross-competitor lessons for SocialPilot (trial conversion and churn)
1. **Show the gap before asking for effort.** A scan or diagnosis on connect (Corvo scan, Scout diagnosis).
2. **One narrow first win, made visible.** Start where nobody is working (after-hours/weekend reviews), then point to the result.
3. **Automation that produces results with no effort.** Birdeye's integration-triggered review requests; the review count visibly goes up.
4. **AI prepares, the user approves.** One-tap or one-word yes (Corvo "yes", Operator, Birdeye guardrails), configurable per workflow.
5. **Organize by job, not by feature.** A named owner per outcome ("get found", "handle every review"), using features we already have.
6. **Report outcomes, not dashboards.** Decision / new / how it's going; a "did it work?" check.
7. **Reach owners where they are** (text, email brief), not only inside the app.
8. **Ask for one goal at signup** and set up around it.
9. **Set expectations; turn corrections into rules.**
10. **Prevent silent failures** (alert when review requests stop) **and unused-feature churn** (guide toward a second job).
11. **Use our own product for marketing**: ask our customers for reviews after their first win.
12. **Agencies are a channel competitors are actively courting** (Corvo partners, Birdeye resellers).

**Things that don't fit us**
- Human-led onboarding (calls, on-site, 90-day training): not affordable at $10–30 per location.
- Contract lock-in and hard cancellation: it drives complaints; we can win by staying because of value.
- Sales-only, hidden pricing: our self-serve trial and published prices are an advantage.
- Per-industry operating systems (EMR, field service): too heavy for our scope.
- Default-on automation without user intent conflicts with our user-control principle.

---

## 6. Caveats
- Almost all growth numbers are self-reported (Podium and Birdeye are private; Yext's letters are its own framing).
- Many videos come from the companies themselves or from competitors (Whitespark, FieldCamp, GBPPromote, a Lead Truffle host), so treat their claims with care.
- The "in action" walkthroughs are our mockups based on the companies' descriptions; the screens, businesses and message wording are invented.
- Not verified: Birdeye's current small-business customer count (pages say 100,000+ and 200,000); Birdeye business-page allegations; Organic Krush results (no numbers given).
- Conflict: in an interview Walrath described being CEO about 4 years, but Yext's site says he became CEO in 2019. We go with the site.
- Birdeye and Podium pricing are third-party estimates.

---

## 7. Sources

**Podium videos**
- How Two Mormon Missionaries Built a Multi-Billion Dollar Empire (Car Dealership Guy, Sep 2026): https://www.youtube.com/watch?v=kSvG2KBS3us
- "This Is the Worst It'll Ever Be": State of Dealership AI, Eric Rea (Car Dealership Guy, 2025): https://www.youtube.com/watch?v=u0N5DZHm5SE
- Fighting Bureaucracy & AI for Small Businesses, Eric Rea (PodCrash, Jun 2025): https://www.youtube.com/watch?v=hSPijSVtWac
- Beyond the Chatbot: Leveraging AI Employees with Podium (AmSpa, Mar 2026): https://www.youtube.com/watch?v=UIkP3nSz85Q
- How Van Horn Auto Uses AI to Support, Not Replace, Its BDC (Podium, Nov 2026): https://www.youtube.com/watch?v=wfbqfF0FsyQ
- ~20% More Service Bookings in Week 1: Podium Operator (Podium, Oct 2026): https://www.youtube.com/watch?v=ABT3VTNnxKU
- Podium for Home Services: The AI Operating System (Podium, Dec 2026): https://www.youtube.com/watch?v=l0sZ6grKEc8
- ServiceTitan Just Cut Off Podium (Bryan Shankman, Aug 2026): https://www.youtube.com/watch?v=SHAz1OSy2iw
- ServiceTitan Podium Integration Ending: 4 Options (FieldCamp, Aug 2026): https://www.youtube.com/watch?v=brp2P5XGjwc
- Podium Software Overview & Review (BizGuide, Jul 2026): https://www.youtube.com/watch?v=C8kIZO_s4s4

**Yext videos**
- $682M Public CEO: The Magic of 80% Gross Margin (TOPLINE, ~Nov 2026): https://www.youtube.com/watch?v=1WS1j39ozGE
- $100M+ Profit. Stock Down 72%. CEO Explains Why (TOPLINE, ~Jun 2026): https://www.youtube.com/watch?v=ZkmoG-j9uKU
- Corvo: More Places, More Customers (Yext): https://www.youtube.com/watch?v=q7xzC9jsPgI
- Corvo for Partners (Yext): https://www.youtube.com/watch?v=S2hNRK1ezPc
- How Organic Krush Uses Yext Scout (Yext): https://www.youtube.com/watch?v=epAUkQ_38i4
- How to Improve AI Search Visibility | Yext Scout (Yext): https://www.youtube.com/watch?v=5m9ZXzspdSI
- Yext Scout Review for Multi-Location AI Visibility (GEO Mastery with Adam): https://www.youtube.com/watch?v=kYLtWnS93BE
- Why This SEO Agency Left Yext (Whitespark): https://www.youtube.com/watch?v=ZZp1e1Xe01M
- Yext Review 2026: Honest Verdict (GBPPromote, Dec 2026): https://www.youtube.com/watch?v=nBQbgxQ-A5Q

**Yext documents and pages**
- Q4 FY26 shareholder letter: https://investors.yext.com/sec-filings/all-sec-filings/content/0001628280-26-016005/ex992q4fy26shareholderlett.htm
- Q1 FY27 shareholder letter: https://d1io3yog0oux5.cloudfront.net/_7e65140cfbc389e7c5b667ded2c17af6/yext/db/3478/32304/shareholder_letter/Q1FY27+Shareholder+Letter.pdf
- Q1 FY26 shareholder letter: https://investors.yext.com/sec-filings/all-sec-filings/content/0001614178-25-000065/q1fy26shareholderletter.htm
- Corvo AI and Action Center launch: https://www.yext.com/about/news-media/yext-expands-agentic-capabilities-to-grow-ai-visibility
- Localogy on Corvo: https://www.localogy.com/?p=44741
- Places Scout acquisition: https://www.businesswire.com/news/home/20250210615540/en
- Hearsay acquisition: https://www.businesswire.com/news/home/20240610921409/en
- CEO withdraws buyout bid: https://www.nasdaq.com/articles/yext-ceo-withdraws-9-shr-buyout-proposal-plans-150-mln-tender
- Company history: https://yext.com/about/
- Release notes: https://www.yext.com/release (Oct 2025: https://www.yext.com/release/2025-october ; May 2025: https://www.yext.com/release/2025-may)
- Reviews: G2 https://www.g2.com/products/Yext/reviews ; Capterra https://www.capterra.com/p/140176/Yext/reviews ; Trustpilot https://ca.trustpilot.com/review/yext.com ; AWS Marketplace https://aws.amazon.com/marketplace/reviews/reviews-list/prodview-535osm3dw7pvg?page=1
- Cancelling and listings: https://hackceleration.com/labs/switch/yext

**Birdeye**
- $100M ARR press release: https://prnewswire.com/news-releases/birdeye-passes-100m-arr-milestone-on-accelerating-growth-and-expanded-ai-offering-301863899.html
- Enterprise growth (Jan 2026): https://birdeye.com/uk/press/birdeye-accelerates-enterprise-business/
- AI Coworkers launch (Sep 2026): https://birdeye.com/press/birdeye-launches-ai-coworkers-for-multi-location-brands/
- Myna launch: https://birdeye.com/press/birdeye-unveils-myna-the-ai-coworker-that-books-more-patients-into-care/
- Agentic Marketing Platform launch: https://birdeye.com/press/birdeye-unveils-the-industry-first-agentic-marketing-platform/
- Search AI launch: https://birdeye.com/uk/press/birdeye-launches-search-ai-to-put-multi-location-brands-at-the-top-of-ai-answers/
- Platform and agents: https://birdeye.com/platform/ ; https://birdeye.com/sg/ai/ ; https://birdeye.com/ai-act/ ; https://birdeye.com/sg/multi-agent-orchestration/
- Coworkers webinar: https://birdeye.com/resources/webinars/your-ai-coworkers-in-action/
- Cube Online acquisition: https://www.citybiz.co/article/377848/birdeye-acquires-australia-based-cube-online/
- Series C coverage: https://www.localogy.com/?p=38802
- Timeline: https://birdeye.com/uk/aboutus/
- Dentrix integration: https://birdeye.com/integration/dentrix
- Integrations blog: https://birdeye.com/blog/?p=64856
- Pricing estimates: https://www.truereview.co/post/birdeye-pricing-explained-and-cheaper-alternatives ; https://contractortoolstack.com/software/birdeye/pricing/ ; https://pabau.com/blog/birdeye-pricing/
- G2: https://www.g2.com/products/birdeye/reviews
- Cancellation policy: https://birdeye.com/au/cancellation-policy/
- BBB complaints: https://prod.bbb.org/us/ca/palo-alto/profile/internet-marketing-services/birdeye-inc-1216-416252/complaints
- TrustRadius cancellation review: https://www.trustradius.com/reviews/birdeye-2024-03-13-20-18-55
