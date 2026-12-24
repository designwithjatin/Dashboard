# Dashboard: design direction

Status labels: **[PM]** = decided or stated by the PM. **[Proposed]** = suggested in brainstorming, not yet confirmed.

## Main job [PM]

The dashboard must help the user understand what is happening with their locations and what to do next. Today it is only a set of metrics, and it doesn't do that.

Working statement [Proposed]: *"When I open the product, show me in about 10 seconds what is happening across my locations and what I should do next."*

## Current state (UAT, observed 2026-12-14)

- Breadcrumb: workspace → location → Dashboard. A "Hey <name>" greeting.
- Four count tiles: Active Listings (5), Reviews and Ratings (1,312), Feedback Received (1), Live Campaigns (0). These are lifetime totals with no trend, comparison or meaning attached.
- Rating cards for each source (for example TripAdvisor 4.6 from 7,817 reviews; Google 4.4 from 12 reviews).
- **Pending Replies**: the latest 5, sorted by newest. At the time all were 4–5 stars. There's no priority (a 1-star review would not stand out).
- **Actions** panel: shows "No actions — You have no quick actions available" even though there are pending replies, location details are 58% complete, and there are 0 live campaigns. This is the clearest single example of the problem.
- No navigation guide and no next steps after connecting GBP and Facebook.

## Principles

1. **Actions before metrics** [PM: "What are my action items? What's my to-do?"]
2. **The user must understand what's happening across locations** [PM]
3. **The dashboard helps the user move around the product** [PM]. Approach [Proposed]: to-dos are the navigation. Each one takes the user straight to the feature that does it. A separate product tour is a backup at most, not the main fix.
4. **Specific client reporting (e.g. "5-star reviews I replied to last week") is a small job for the dashboard, not its main one** [PM]. It belongs in Reports / Analytics.
5. **Every number has context**: change over the period, trend, and which location drives it [Proposed]
6. **No dead-end empty states** [Proposed]
7. **Value from day 1** using data that has already been imported [Proposed]

## Proposed page order [Proposed]

1. **"Since your last visit" summary**, one line: for example "+23 reviews · Jaipur rating 4.4 → 4.3 · 2 negative reviews unanswered".
2. **To-do list**: to-dos ranked by business impact, each with a one-click way to act.
3. **Location health**: locations ranked by how much attention they need.
4. **Count tiles**: moved to the bottom or removed. Test whether anyone misses them.

## Open design problem

What is the minimum set of to-dos we can always produce on day 1, for any account? An account with few reviews and none negative could end up with an empty list again. Setup to-dos (finish the listing, connect another source, set up auto-reply) are always available but feel like chores. We need at least one to-do that feels like an **insight**. See open-questions.md.

## Three directions from competitor research [Proposed]

Drawn lo-fi on the canvas "Trial dashboard: three directions" (https://claude.ai/artifact/Dhc8n23sdoty7Uquq54uDg). Background: Market Research.md.

- **A · Podium-style:** one goal; the AI prepares the work; the user approves in batches ("Waiting for your OK"); results and a short "done" log.
- **B · Birdeye-style:** features grouped into three helpers (Reviews, Listings, Feedback), each owning one job; users turn on only the ones they need.
- **C · Yext-style:** show where you lose customers first (listings, reviews, rivals, AI answers), one-tap fixes, then "Did it work?".

All three follow the decision that nothing changes without the user's approval (decisions.md, 2026-12-15).

## Trial journey beyond the dashboard [Proposed]

1. Free scan before signup (later).
2. One question at signup: what do you want most?
3. First win, prepared: drafted replies and listing fixes, one "Approve all". Strongest bet: replying to a review is linked to upgrading (9.4% vs 1.8%), but only 5.6% of trials reply today.
4. Turn on one review-request engine in days 1–3.
5. Brief by email/WhatsApp with approve-by-reply.
6. Trial-end receipt, then a right-sized plan.

Leading signals to watch: % of trials approving a first action on day 1, replying to at least one review, getting a new review within 7 days.

## Guided AI without agents [Proposed, 2026-12-22]

PM's concern: we don't have an agentic experience (a user can't set up an agent that does the work automatically), so we might not match platforms like SOCi. PM's idea: AI personalises the dashboard, helps with navigation, creates campaigns, reports and review replies when the user asks, and gives a morning brief of what happened while they were away.

Proposal: don't try to match them. It fits the 2026-12-15 decision (AI acts only on the user's intent). The useful loop doesn't need agents:

| Step | Dashboard |
|---|---|
| Spot the problem | Rank locations by what needs attention |
| Name the task | To-do list |
| Do the work | AI drafts it, the user approves |
| Show the result | Morning brief: what got done, what changed |

- **Bulk approval:** the user can say "draft replies for all of these", review them in one list and approve them together. This removes much of the effort gap without an agent.
- **The morning brief ends in an action** ("6 new reviews, 2 are unhappy, replies are drafted"), not just a count.
- **Quiet days:** show what's still pending (incomplete listing, no campaign yet).
- **Risk:** buyers may come to expect automation. We have no data on whether trial users leave for lack of it.
- **Context, not verified:** third parties estimate SOCi at about $15,000-23,000 a year (it publishes no price), so it serves a different buyer.

## Users with no location yet [Proposed, 2026-12-22]

This brief-and-to-do approach works for users who finished onboarding. Users who skip it, or connect nothing, land in the product with no location, and the dashboard can only show an empty "Add location" state [stated by PM].

Proposal: instead of that banner, ask **"What do you want to do first?"** and ask for the business only when the job needs it. Don't guess the business (decisions.md, 2026-12-22).

| User picks | What happens next |
|---|---|
| Get more reviews | Find the business, then a review link and QR code |
| Reply to reviews | Find the business, show recent reviews, connect to send replies |
| Fix my Google listing | Find the business, show what's missing |
| Just looking | A sample location, clearly marked as sample |

- The answer also sets what comes first on their dashboard (users come for different jobs, 2026-12-15).
- A user may ignore the question too. Then only the sample location and a follow-up email are left.
- **Already in the onboarding prototype** (Reviews V2, its own context/ folder): business search, and for users who pick a business but don't connect: drafted profile fixes, 5 recent reviews read-only, 2 social posts, a rating goal. For them the dashboard can carry these forward as to-dos. **As of 2026-12-23 the onboarding has no listings / publishers step on any path** (PM, Reviews V2 decisions), so listings is not introduced before the dashboard.


## Which metrics to show

**[PM, 2026-12-23]** Show a metric only with a very good reason, and make it interactive.

**[Proposed]** A metric qualifies if it answers a question the user has, can change what they do next, shows change or comparison, and opens the list or action behind it. If there is nothing to act on or learn, hide it.

| Metric | Why it earns a place | What a click does |
|---|---|---|
| Unreplied reviews (unhappy first) | Work waiting now | Opens them with drafted replies |
| Rating against a goal, per location | Shows which location is slipping | Splits by location, offers a review request |
| Listing problems | Customers may see wrong details | Opens the fields or publishers to fix |
| New reviews since last visit | What changed | Opens those reviews |

Not as top tiles: active listings, total reviews, feedback received, live campaigns (lifetime counts with no next step).


## PM thoughts for the next round (2026-12-23, not designed yet)

Raised by the PM after reviewing `first-visit.html`. These are needs, not finished designs.

1. **Choose your metrics.** **[PM]** A user should be able to remove a metric from the dashboard, and add a particular metric so they can keep an eye on it.
2. **The story for trial users needs work.** **[PM]** What we are telling them is not there yet.
3. **Stats must invite interaction.** **[PM]** They look like traditional dashboard cards. There should be enough intuition for users to hover or click, which can trigger a mini prompt.
4. **Suggestion pills must follow the story.** **[PM]** The pills below the input don't match what the page is saying.

5. **Show what campaigns and automation are giving them.** **[PM]** If the user has run a campaign or automated replies, tell them the benefit: automation cuts reply time and raises reply rate; a campaign brings in new reviews.
   - **[Proposed]** Show it with their own numbers as before and after (for example reply time and reply rate since automation was turned on, new reviews that came from a campaign), not as a general claim. Only say a benefit happened when the data shows it.
   - **[Proposed]** This needs a "returning user" state of the page. The PM's Codex `Welcome-back.html` sketches one (campaign results and progress since connecting); it has not been built in our prototype.

**[Proposed]** Settle the story (2) first, because the choice of default metrics, what a mini prompt asks and the pill wording all follow from it.

## Prototypes (current state, 2026-12-23)

All in `prototype/`, sample data only, one location (TWC Jaipur), for a trial user who finished onboarding and connected. Which page goes forward is **not decided**.

| Page | What it is for | Order, top to bottom |
|---|---|---|
| `index.html` | Morning brief | Greeting → 3 action cards → chat |
| `first-look.html` | Day 1, first visit after onboarding | Greeting → 3 action cards → "Where you're starting from" (rating, reply rate, themes) → chat |
| `performance.html` | Tasks, then overview (Square approach) | Greeting → 3 action cards → "Locations overview" → themes → chat |
| `first-visit.html` | The PM's Codex "First visit" page rebuilt with our components (their copy and numbers) | Greeting → "Locations overview" (Google rating, review replies, last 30 days, each with a comparison) → mentions table → "Here’s what you can do next" (3 tasks) → chat **[PM: tasks at the bottom]** |
| `v1.html` | Draft 1, set aside | Large chat box, task cards, one "AI Suggestions" container |

### Shared parts

- **Greeting [PM]:** AI icon + "Hey Sarah," and one sentence: "People love your coffee, but your weekend wait is pulling your rating down."
- **Action cards [PM look]:** reply to reviews about the weekend wait, get found on Waze / Gemini / Google Assistant, ask for reviews. Each has an icon, title, one line of context and a link. A link opens the drafts or details in the chat; nothing changes until the user approves.
- **Chat [PM]:** LLM-style thread, floating input, chips "Top complaints", "Reach 4.0★", "Write a post". Answers are canned.

### Locations overview (performance.html)

**[PM]** "New reviews this week", "Replies this week", "Overall rating": value, one line of comparison or basis, one link. No graphs, no period switch. The heading is plural but the page shows one location; a multi-location view is not designed.

### Metric cards (first-visit.html, performance.html)

**[PM]** Three separate cards with an icon tile on the left, label above the number (PM reference image, replaces the one-strip layout). **[Proposed]** the trend sits close beside the number. **[PM]** no background on the trend. No heading ("Locations overview" removed), no description line and no CTA "for now". The rating uses the Material Design star. Comparison periods are in the chip tooltips only; trend values are sample data.

### Mentions (first-visit.html, first-look.html, performance.html)

**[PM]** A table under "What customers keep mentioning": Topic, Mentions (count, trend arrow and %; no avatars), Sentiment (face icon), What customers say (short summary phrases, not review text). No location dropdown, no description, 4 to 5 rows. **[Proposed]** complaints first; green means good news and red needs a look; trend measured over 3 months (in the tooltip only). A row opens those reviews in the chat.

### Day 1, first look [Proposed]

**Aim:** show the user we have already studied their business before asking them to do anything.
- Actions come before the summary (actions before metrics).
- Left out of the PM's shared thinking: listing-status chips (repeat the opt-in action), best-review quote, review-count tile, "Pin a stat" (no preference yet on day 1).
- Idea to keep: after the first visit, the same starting numbers can show progress.

### Known mismatch

`first-visit.html` uses 72% replied, 23 reviews in 30 days and rating up from 3.6; the other pages use 42%, 14 a month and a steady rating. All are sample numbers.

`index.html` says about 75 more 5★ reviews to reach 4.0; the other two pages use a first step of 16 reviews to 3.85★.

## Insight-card version (2026-12-24, Proposed, PM asked for a second version)
- File: `prototype/insights.html`. `first-visit.html` is kept as the other option.
- Greeting and story sentence, then four cards (Google actions, search terms, places, rating goal). Each has a label, one sentence, one small visual and one question for the AI. No pills, borders or shadows. A card can be removed and restored.
- All numbers are sample data. Not checked: whether search terms, directions/calls/website counts and listing coverage are available to the product.
- PM decided (2026-12-24): the card questions are black underlined CTAs with a grey outlined AI icon, not blue.
- PM feedback (2026-12-24): keep cards simple and visual. Now Proposed: places is a 2-of-7 ring with "Add the other 5" (asks for approval); rating is the score with stars. A 7-row list and a 3-step track were tried and rejected as too detailed.
- PM decided (2026-12-24): the listings card shows the platforms not yet opted into, to push opt-in, and says "Google Business Profile", not "Google Search". This replaces the 2-of-7 ring.
- PM decided (2026-12-24): the listings card shows only the platforms left to opt into, not the connected ones.
- PM decided (2026-12-24): the rating card action is "Get more reviews" (opens the review request), not a question about 4.0.
- From the PM (2026-12-24): the platforms trial users can opt into are Google Business Profile, Google Maps, Google Assistant, Waze, Gemini and Facebook. Apple Maps is not one.
- PM decided (2026-12-24): the dashboard card is only for opting in. Listings that already exist are shown in the Listings feature, not here. No design change.
- PM decided (2026-12-24): a card's action has to follow from the data on that card. Proposed: the search card says 3 reviews about "cold brew" have no reply and offers to reply (sample data; not checked that reviews can be matched to search terms).
- PM decided (2026-12-24): platforms show as overlapping icons (-1px) from the Design System (Facebook icon copied from Reviews V2 assets). Cards are compact and use the full width.
