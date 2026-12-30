# Dashboard: design direction

> **2026-12-30 (PM):** older versions moved out of this repo to `~/Downloads/Dashboard-iterations/`. Paths below starting `prototypes/`, `prototype/` or `research/`, and `V2Walkthrough/ai-rec-options.html` (now `card-options/`), are found there.

> **2026-12-29 (PM): fresh start.** Everything below describes earlier iterations, now in `prototypes/`. Paths below such as `prototype/…`, `index.html` or `AI Native.html` are old. Use [the current brief](trial-dashboard.md) for new work.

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

**[PM, 2026-12-25]** `index.html` in the project root (renamed from `wow-icons.html`; older notes use that name) is the main version for now; every other version, including the pages in the table below, is in `prototype/versions/`.

Sample data only, one location (TWC Jaipur), for a trial user who finished onboarding and connected. Which page goes forward is **not decided**.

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
- PM feedback (2026-12-24): the search card must not show search traffic and then ask for review replies. Proposed: it shows the searches with views and offers to add the words to the business description (approval first). Not checked that the product can edit the description.

## Story version (2026-12-24)
- File: `prototype/story.html`. `insights.html` is kept as it was.
- PM decided: the rating is the primary thing; then listing actions and search keywords; then listings. The page must say which one action is recommended next.
- Proposed: rating + story sentence + one recommendation ("Send review request", the only blue CTA in the page body) in one card; then "How people find you, and what they do"; then "Where else you can be found". Reason for the pick: new 5-star reviews move the rating directly. Card remove menus are not in this version.
- PM decided (2026-12-24): in the story version the recommended action is a separate card below the rating.
- PM decided (2026-12-24): the story sentence is the description under "Hey Sarah", not inside the rating card.

## Three-beat mockup (2026-12-24)
- File: `prototype/wow.html`. `insights.html` and `story.html` are kept.
- PM asked for this mockup. The framework itself is still Proposed, not decided.
- Proposed: wow ("4,800 people saw your 3.8 rating this month") → why (coffee praise vs weekend wait) → one move (4 drafted replies). Website, directions, calls and searches open from "4,800 people". Opt-in to listings becomes the next move after the replies are posted.
- To confirm: the product can get profile views and group review themes with counts. Numbers are sample data.
- PM feedback on the mockup (2026-12-24): separate cards; no "X people saw your rating" line; keyword searches as the second card; website/directions/calls removed; next step labelled "Recommended action". Praise vs weekend wait is now two side-by-side cards with a star average for each (Proposed; needs per-theme ratings from the product).
- PM rejected the three-column keyword card (2026-12-24). Proposed: ranked list, one row per search with a bar and views (reference: Profound and Etsy search-term lists on Mobbin).
- PM rejected the two side-by-side theme cards (2026-12-24). Proposed: one card, "What’s moving your rating", with bars right or left of the 3.8 average (topic ratings like GetYourGuide, Klook, Tripadvisor on Mobbin). Needs a rating per theme.
- PM decided (2026-12-24): "Recommended action" is a badge, with no AI icon.
- PM rejected the diverging graph and alarming copy such as "costing you" (2026-12-24). Proposed: "What customers say" as three calm tiles (theme, plain verdict, review count), each opening sample reviews in chat (topic tiles like Tripadvisor on Mobbin).
- PM decided (2026-12-24): the theme card is just keyword mentions, kept simple. No scores, verdicts or graph.
- PM decided (2026-12-24): the "Recommended action" badge uses `warning-subtle #fff8ed`, and its link CTA sits on the same line as the sentence.
- PM asked about using the empty half of the rating card (2026-12-24). Proposed: listings opt-in there (six platforms, one link); after replies are posted the recommended action becomes a review request.
- PM decided (2026-12-24): no listings beside the rating for now. Proposed: reply rate there (72%, 105 waiting, sample data); listings opt-in returns as the step after replies are posted.
- PM asked to try (2026-12-24): keyword mentions without backgrounds, dotted underline, and a Mixpanel-style tooltip explaining each. Clicking still shows sample reviews.
- PM decided (2026-12-24): suggestion pills are back, below the input, tied to what the page says. Proposed wording: "When is the wait worst?", "How do I get to 4.0?", "What do customers love?".
- PM asked to try (2026-12-24): total reviews as a third metric beside rating and reply rate (375, 23 new in 30 days; sample data).
- PM asked (2026-12-24): the underlined "Add them to my description" link sits under the search list.
- Proposed copy (2026-12-24): "Reply to customers who mentioned the weekend wait." with the link "Review 4 drafts".
- PM feedback (2026-12-24): the recommended action needs enough context to earn a click. Proposed: "4 customers haven’t heard back from you." + "They left 2–3★ about the weekend wait. Their replies are written, you just approve." + "Check the replies".
- Another angle (2026-12-24, Proposed): show the work instead of describing it. "Priya waited 25 minutes. Here’s your reply." with a preview of the draft and "See all 4 replies".

## Recommended action across scenarios (2026-12-24)
- PM decided: the card must fit any context, for example all reviews replied (then listings), already listed everywhere (then get more reviews), many recent negative reviews (then feedback forms).
- Proposed shape: badge, one fact as the headline, one link CTA, one grey strip showing what is ready. File: `prototype/action-states.html`.
- Proposed order when several apply: unreplied reviews, many recent low reviews, not listed everywhere, get more reviews. Only one shows at a time.
- PM rejected the grey-strip version (2026-12-24). Proposed: a small picture on the left, then badge, title with link, and one line (reference: ManyChat "Best things to do next" on Mobbin).
- PM rejected the picture cards too (2026-12-24). Proposed instead (prototype/action-approaches.html): (a) the action finishes the greeting sentence, (b) a strip attached to the chat input, (c) an assistant message with the draft and "Post reply". None chosen yet.
- PM decided (2026-12-24): the recommended action says what the user needs to do, not the review and reply. Example case: get more reviews to reach a goal. Proposed design: "Get 75 more 5-star reviews to reach 4.0." with a track 3.6, 3.8, 4.0 and "Send review request". The 4.0 goal is assumed.
- PM decided (2026-12-24): no progress bar on the recommended action card.
- PM asked (2026-12-24): more keywords on the mentions card, then a horizontal divider and a link that fits it. Proposed link: "Turn what they love into a post".
- PM decided (2026-12-24): no link on the mentions card.
- PM decided (2026-12-24): the "Recommended action" badge has black text and icon on warning-subtle, not the warning colour.
- PM decided (2026-12-24): tooltip terms use a dashed underline, grey and slightly below the text (PM reference image), not a fine dotted one.
- PM decided (2026-12-24): in this scenario the recommended action is to update the business description with "Our weekend morning hours are busy, consider reaching out via call before visiting." (replaces the 75 five-star reviews goal). Proposed card copy: "Tell visitors to call ahead on weekend mornings." + "Update description".
- PM: "Tell visitors to call ahead..." was not clear (2026-12-24). Proposed: "Let customers know your weekend mornings are busy."
- Decided by the PM (2026-12-25): the "Update description" CTA has no icon (replaces the north-east arrow).
- PM asked (2026-12-25): a second version, `prototype/wow-icons.html`, with an icon before each card title (reference: Spark mail section headers). `wow.html` is kept unchanged. Proposed: outline icons, one colour per title, no blue. Which version goes forward is not decided.
- PM asked to try (2026-12-25): the title icons in `wow-icons.html` in grey instead of one colour each.
- PM (2026-12-25), `wow-icons.html`: the top metrics card needs no title icons; try the numbers on top and the titles below. Other cards keep their grey icons.
- PM asked to try (2026-12-25), `wow-icons.html` only: section titles in 12px semibold grey. This is a trial exception to the all-regular-weight rule.
- PM asked to try (2026-12-25), `wow-icons.html`: short coloured notes beside the numbers, "+23 this month" (green) and "105 waiting" (amber), from a PM reference image. Sample data. "This month" replaces "in 30 days" in the wording; which period the product can report is not checked.
- PM (2026-12-25), `wow-icons.html`: the "How people find you" title uses a magnifier instead of the eye, and the keyword rows have no icons.
- PM (2026-12-25), `wow-icons.html`: section-title icons are Material Design (Material Symbols Rounded, outlined: search, forum), replacing hand-drawn ones.
- PM (2026-12-25), `wow-icons.html`: the recommendation CTA sits below the sentence (replaces "same line") and there is a "Not now" option. Proposed: "Not now" is a grey link that hides the card and offers Undo; what shows next, and when it returns, is not decided.
- PM asked to try (2026-12-25), `wow-icons.html`: a simple card or metric that asks the user to pay attention to the weekend wait, separate from the recommended action (which stays). Proposed: "Needs your attention", 2.6★ average for reviews mentioning the wait against 3.8★ overall, link "See the 38 reviews". Sample data.
- PM rejected the 2.6★ "Needs your attention" card (2026-12-25). Proposed instead: three person icons with one highlighted, "1 in 3 unhappy customers mention your weekend wait.", link "See what they said". Sample data; needs the product to know which low reviews mention a theme.
- PM (2026-12-25): don't state that something needs attention; mark it so the user feels it is also worth considering. Proposed: no separate card; an amber dot on "Weekend wait" (PM: the underline stays grey, only the dot is orange), with "1 in 3 unhappy customers bring it up" in its tooltip (sample data).
- PM (2026-12-25): `wow-icons.html` looked crowded. Proposed: 16px by 24px card padding, 16px between cards, more room between rows, all from the design system spacing scale.
- PM (2026-12-25), `wow-icons.html`: "Update description" is a primary button and "Not now" is black text.
- PM (2026-12-25): the roomier `wow-icons.html` spacing was too much. Proposed: 8px between cards, 16px by 24px card padding, 4px rows.
- PM (2026-12-25): the search card felt off. Proposed fix in `wow-icons.html`: icons sit in a left gutter and all text (title, search terms, link, mention words) starts on one edge.
- PM (2026-12-25), `wow-icons.html`: "Update description" is a pill instead of a primary button. PM confirmed the look (2026-12-25): the grey suggestion-pill style (32px, AI icon, black text) on `#f2f2f2`, not blue.
- PM (2026-12-25): left alignment still slightly off. Proposed, replacing the previous fix: all card text starts 48px from the card edge, and title and link icons hang in that margin.
- PM (2026-12-25): everything in a card, icons included, starts on the same 24px edge. No indented text column or icons in the margin.
- PM (2026-12-25), `wow-icons.html`: a `#f2f2f2` divider sits under each section title.
- PM (2026-12-25), `wow-icons.html`: section titles are 14px regular (replaces 12px semibold).
- Proposed (2026-12-25): four redesigns of the recommended action card (A one row, B says why, C shows the suggested description line first, D matches the other section cards), in `prototype/action-options.html` and https://claude.ai/artifact/Y6rATpDyJK7Fd2LSv3i22C. None chosen yet. The "38 reviews" figure is sample data.
- PM (2026-12-25): the recommended action on `wow-icons.html` is option A: one row, one sentence saying exactly what to add to the description, white outlined pill, "Not now" beside it. Replaces the badge and three-line layout.
- PM (2026-12-25): "for now" the reply rate on `wow-icons.html` is 100% (sample data). Proposed: "105 waiting" becomes "All replied" in green.
- Proposed (2026-12-25): option E added to the card options: D's title and divider, with the buttons at the bottom. A is still the one on the dashboard.
- Proposed (2026-12-25): option F added to the card options: like E, with "Recommended action" as a badge with 4px corners instead of a title and divider.
- PM (2026-12-25): trying option E on `wow-icons.html` ("just want to check"), replacing A for now: title and divider like the other cards, one sentence, buttons at the bottom. Not yet a final choice.
- PM (2026-12-25): "All replied" on `wow-icons.html` is grey (`#777a80`), not green.
- PM (2026-12-25): "Weekend wait" (the marked mention) comes first in "What customers keep mentioning".
- PM (2026-12-25): the outlined pill on `wow-icons.html` uses border secondary `#F2F2F2`, not `#D8D8D8`.
- PM (2026-12-25): "Not now" on `wow-icons.html` is an underlined black link, like "Add them to my description". Kept at 14px to sit with the pill.
- PM (2026-12-25): keep the current card (option E with the `#F2F2F2` pill and underlined "Not now") in the options artifact; "we'll come back to it".
- PM (2026-12-25), trying: the big numbers on `wow-icons.html` are 18/22 instead of 24/28.
- PM (2026-12-25): section titles and their icons on `wow-icons.html` use text icon primary `#18181A`, not grey.
- PM (2026-12-25): less space between the big numbers and their labels on `wow-icons.html`.
- PM (2026-12-25): "How people find you" uses the Material globe icon (`language`), not search.
- PM (2026-12-25): section title icons on `wow-icons.html` are grey (text icon secondary `#5F6166`); title text stays `#18181A`.
- PM (2026-12-25), kept: the recommended action on `index.html` is "Measure weekend pickup waits with a two-question survey." with "Preview survey". The earlier description version is option E in the card options artifact. Proposed (sample only): the two questions are how long the pickup wait was, and which day and time they visited.
- PM (2026-12-25): keyword bars on `index.html` are grey `#777A80` on a light `#F2F2F2` track, with full view counts (2,100).
- PM (2026-12-25): the survey card line must say what is happening, compactly, and needs no "Not now" (replaces the earlier "Not now" points) since it is a preview. Proposed wording on `index.html`: "38 reviews mention a weekend wait. Find out how long with a 2-question survey."
- PM (2026-12-25): the three metrics on `index.html` have a hover state with an "Ask AI" button that asks about that metric in the chat (sample answers, Proposed). "Preview survey" carries the internal link arrow the PM supplied earlier, in place of the AI icon (placement Proposed).
- PM (2026-12-25): "Find out how long with a 2-question survey." did not work. Proposed replacement: "38 reviews mention a weekend wait. Ask customers how long they waited."
- PM (2026-12-26): asked for another wording. Proposed: "38 reviews mention a weekend wait. Do you know how long people wait?"
- PM (2026-12-26): improve the suggestion chips. Proposed: "Why am I at 3.8★?", "Get me to 4.0★", "Get me found in more searches" (sample answers).
- PM (2026-12-26): the card must plainly tell the user to use the survey. Proposed: "38 reviews mention a weekend wait. Send customers a 2-question survey to learn how long they wait."
- PM (2026-12-26): the suggestion chips say "rating" instead of using a star: "Why is my rating 3.8?", "Get me to a 4.0 rating".
- PM (2026-12-26): use the PM's own chips: "What’s affecting my rating?", "How can more people find me?", "Help me get more reviews". Replaces the number-led set.
- PM (2026-12-26): card wording on `index.html` is "38 reviews mention a weekend wait. Send customers a 2-question survey to learn more." (second sentence written by the PM).
- PM (2026-12-26): keep `index.html` as is and try a version with the suggested action inside a keywords card. Proposed: `prototype/versions/action-in-mentions.html`, with the survey action under "What customers keep mentioning" (the PM confirmed on 2026-12-26 that this is the card they meant; which version becomes main is not decided).
- PM (2026-12-26): the combined card looked too crowded. Proposed: in `action-in-mentions.html`, one row (sentence left, "Preview survey" right), no divider under the keywords, more space above, sentence at 14px.
- PM (2026-12-26): try the suggested action as part of the metric itself, so the story reads "here's what people say, here's what you can do". Proposed: five versions of the mentions card (A opens from the keyword, B on the metric row, C two sides, D one number leads, E popover) in the private artifact "Mentions card with action options" (https://claude.ai/artifact/CEo4FGQt1Ejt6GW8edTTLE); local copy `prototype/versions/mentions-action-options.html`. None chosen.
- PM (2026-12-26): look at Mobbin for inspiration. Proposed: added F (advice inside every metric, after Gorgias), G (one suggested question, after Linktree) and H (wide bars with the action under the flagged one, after Churnkey) to the mentions card options artifact. None chosen.
- PM (2026-12-26): the "Recommended action" title is a badge (PM pasted the design system spec: medium, subtle, rounded, with icon; 24px, #EDF4FF, 12/16). Kept the lightbulb icon rather than the spec's placeholder info icon, and dropped the divider under this title (my calls).
- PM (2026-12-26): the search terms under "How people find you" use text/icon secondary (#5F6166).

## Current state of `index.html` (2026-12-26)

Numbers, quotes and reasoning step wording are sample data. These replace earlier bullets where they differ.

- **Recommended action [PM]:** the sentence reads "38 reviews mention weekend wait. Get the details with a 2-question survey". The second sentence is the CTA: an inline link (primary blue, solid underline, the PM's internal link icon), no separate button. 14/18, 12px below the badge. Tried and dropped: an outlined secondary button, the whole sentence as the link, "click here" wording.
- **Mention tooltips [PM]:** two short customer quotes, nothing else ("Keep two"), each on one line except on narrow screens. Real product must use actual review phrases (Proposed).
- **Card hover [PM]:** "How people find you" and "What customers keep mentioning" show "Ask AI" and the design system hover shadow (ShadowBottomSm; only on hover, cards have no shadow at rest). "Add them to my description" was removed; Ask AI on the search card now gives that draft.
- **Ask AI style [PM]:** black underlined link, 16px outline icon that turns into the coloured AI icon when Ask AI itself is hovered. Same on the three metrics.
- **Search card [PM]:** bars are #C8C8C8 (lighter than before); title icon is the PM's globe-with-search SVG in #5F6166.
- **Chat [PM]:** reasoning follows the AI Native Reports chat (the Reviews V2 onboarding chat was also used as a reference): question in an Info subtle bubble, twinkling spark with shimmering "Looking into it...", two steps with the Reports icons, checks draw, steps fold into a reopenable summary line, answer rises in. The product's spark icon stays for now.
  - Proposed, not confirmed: every question shows the steps (about 6s before the answer).

## Scenario: several review platforms (to work on)

**[PM, 2026-12-26]:** this is a scenario we need to work on. Not designed yet; `index.html` does not handle it.

- The problem: more platforms do not fit as separate metric blocks, and their scales differ (stars; Facebook "recommends / does not recommend").
- Tried, **Proposed**, in the test file `prototype/versions/metrics-merged.html`: a "Your ratings" card with one row per platform (rating on its own scale, trend, review count, most reviews first, orange dot on a falling one, no combined score); listings opted in moved under "How people find you"; reply rate removed (the PM suggested removing it because it would conflict here).
- Open: which platforms Reviews + Listings can actually pull reviews from; TripAdvisor and Trustpilot logos; whether Facebook gives a trend.

## Experiment copy: `indexv2.html` (2026-12-26)

A trial copy of `index.html`, committed on 2026-12-28 (kept out of git before that). Changes here are **not** in the main dashboard. "[PM]" means the PM asked for it in this copy; adopting it in `index.html` is not decided.

**Your next steps** (replaces the "Recommended action" card; layout from version "A · List" in the PM's reference)
- [PM] Three rows, numbered, one open at a time, the first open by default. Semibold title, no location label.
- [PM] Arrow before each number: design system Icon Button (Medium, Flat Neutral), aligned to the card title. No "Hide" / "Details" text.
- [PM] Row button: design system Pill (Figma Design System - Web, 8594:4411), after trying primary and outlined.
- [Proposed, sample content] Rows: weekend wait survey (marked Recommended), more listing platforms, show the cold brew on the website. The last two have not been checked against what the product can do.

**Type** [PM]: card titles 16/20, body lines 14/18.

**Chat input** [PM]: one line with "+" on the left and send on the right (PM, 2026-12-27); grows as text is added, buttons move underneath (like Claude). While the reply is loading, send becomes a 32px grey icon button with the PM's stop icon (PM, 2026-12-27). Suggestion pills unchanged.

**How people find you** [PM]
- Search term, bar (hidden on narrow screens), number, trend beside the number with the same arrow and green as the rating card. A grey dash when there is no change.
- No column titles and no "Change" label (both tried and removed).
- Open: the card no longer says the numbers are views, or which months the trend compares.
- Trend figures (+5%, +50%, none) are sample data.

**Listings opted in** [PM]: Google Business Profile uses the round blue GBP icon the PM supplied.

## Current state of `index.html` metrics (2026-12-26)

Replaces earlier descriptions of the metrics card: three equal columns: rating (3.8, trend, stars, "375 reviews"), reply rate ("100%", "All replied") and listings opted in ("1 of 6" with platform icons). [PM] Month counts such as "+23 this month" are not shown.

## Dashboard scenarios (2026-12-28)

From the PM:
- Trials start on the Reputation + Listings bundle only. A user can then convert to Reputation, Listings, or the bundle.
- In onboarding a user can search for their business and then connect the account, search and skip connecting, or skip without searching.
- The dashboard should cover these scenarios, picked from a dropdown on the profile icon (prototype only): Reputation + Listings opted in, onboarding skipped, onboarding auth skipped, new GBP profile, Reputation only, Listings only.

**Proposed** (Claude): two groups, "Trial · Bundle" (Opted In, New GBP Profile, Auth Skipped, Onboarding Skipped, ordered by how far the user got) and "Converted" (Reputation Only, Listings Only, Bundle; Bundle added by the PM on 2026-12-28, still to design). "Opted In" is read as business found and account connected (not confirmed). The script is `prototype/assets/scenarios.js`; the choice is kept in `?scenario=`. Only Opted In (`indexv2.html`) and New GBP Profile (`prototype/versions/scenario-new-business.html`) have screens; the other four are marked "To design" and show the Opted In page.

### Auth Skipped (first draft, 2026-12-28)

**Proposed** (Claude), in `prototype/versions/scenario-auth-skipped.html`, all sample data. The PM picked this as the first scenario to design; the content below is not yet reviewed.
- Greeting line carries the rating goal from onboarding: "You’re 75 five-star reviews away from a 4.0 rating."
- Goal bar (3.8 to 4.0).
- PM decided (2026-12-28): no recent reviews card on this page.
- Next steps: 1 Connect your Google profile (recommended), 2 Check your 9 profile fixes, 3 Ask recent customers for a review (order of 2 and 3 decided by the PM, 2026-12-28).
- Left out because they need the connected account: reply rate, "How people find you", listing opt-ins. Left out because a few public reviews are too little to count: "What customers keep mentioning".

### Reputation Only (first draft, 2026-12-28)

**Proposed** (Claude), in `prototype/versions/scenario-reputation-only.html`, sample data. For a user who converted to the Reputation plan. It is the Opted In page without listings:
- Removed: "Listings opted in", "How people find you", "Reach more customers" and the Listing Publishers sidebar entry.
- Step 2 is now "Ask this week’s customers for a review" (Quick Request).
- Kept: greeting, rating and reply rate, what customers keep mentioning, survey and widget steps.
- PM decided (2026-12-28): no Listings upsell on this page.
- PM decided (2026-12-28): this page adds average reply time (rating with review count, reply rate, reply time). A separate total reviews metric was tried and reverted the same day. The values (6 hrs, 25% faster) are sample data.
- Location Details stays in the sidebar (not confirmed for this plan).

### Publishers for paid Listings and Bundle users (note, 2026-12-28)

From the PM:
- Paid Listings users and paid Bundle users can opt into the publishers on the product's Listing Publishers screen (screenshot shared by the PM, 2026-12-28): well over 100. It shows Facebook as an active listing; then Google Business Profile, Google Maps, Google Assistant, Waze and Gemini; then direct opt-ins such as Apple Maps, Bing Maps, Uber, HERE, Instagram, Snapchat, Amazon Alexa and TomTom; then long grouped lists. The screen says the publishers shown are those available in the United States, so the list likely varies by country.
- Don't show all of them on screen. Probably show 4-5 as opted in, with a nudge that more platforms can be opted into.
- Not built yet: applies when Listings Only and the converted Bundle are designed. Which 4-5 is open.
- **Proposed** (Claude): Google Business Profile, Facebook, Apple Maps, Bing Maps and Instagram, followed by a "more platforms" link to Listing Publishers.

### Listings Only (first draft, 2026-12-28)

**Proposed** (Claude), in `prototype/versions/scenario-listings-only.html`, sample data. For a paid Listings user. PM asked for a design that shows only a few publishers.
- Greeting line leads with the problem: the Facebook listing needs reconnecting.
- "Where you're listed": Google Business, Facebook, Apple Maps, Bing Maps, Instagram, each with Synced / Requested / Reconnect, then "More than 100 publishers are available. Add more". The statuses are invented.
- Kept "How people find you" (it was removed from Reputation Only).
- PM direction (2026-12-28, "we may use these"): show the four counts from the Listing Publishers screen (Opted-in out of 133, Synced, Requested, Actions) instead of naming platforms. This replaces the publisher tiles and the status count line.
- PM decided (2026-12-28): don't build the Listings page around Google Business Profile numbers (views, calls, directions, clicks). Listings is sold as all publishers, not only Google.
- PM decided (2026-12-28): no links or buttons in the top metrics. Open problem (PM): the four publisher counts don't give enough context, unlike rating and review count on a reviews page.
- PM decided (2026-12-28): "How people find you" sits above next steps, and its title says "on Google", since the search data comes only from Google.
- Trying (2026-12-28, PM "what if"): the top card is "Listings" with Synced 3 (PM named it, plain green check), Syncing 1 (PM named it), Needs attention 1 (PM named it; labels sit to the right of the numbers) (Uberall's pattern), shown side by side. It replaces "Profile completeness" and "Needs attention" below. Not confirmed.
- Current (2026-12-28, PM asked to try it): following Uberall's dashboard, the four counts are replaced by "Profile completeness" and "Needs attention", then "Recent activity" across publishers, then the Google search card, then next steps: 1 Reconnect Facebook, 2 Add photos and weekend hours, 3 Add more publishers, 4 Mention cold brew. All values are sample; not confirmed that the product has a completeness score or an activity log.
- After a review by agents (design, behaviour, how listing products show status): the card shows a status count ("3 synced · 1 requested · 1 to reconnect"), Reconnect in the tile is clickable, and search terms are labelled "Last 30 days" (sample). Other products named in the research (Uberall, Yext, Semrush) lead with a status summary and the fix.
- Removed: rating, reply rate, review mentions, Quick Request, and the Reputation, Automate Replies, Library and Reports sidebar entries (the last two are not in the Listings plan per the pricing below).
- Apple Maps, Bing Maps and Instagram logos were copied from the Reviews V2 assets.

### Plans and pricing (from the PM, 2026-12-28)

From a screenshot of the Subscriptions screen design. Monthly, USD, per 1 location (more can be added); unlimited users; yearly saves 15%.

| Plan | Price | Includes |
|---|---|---|
| Reputation | $10 | 20+ platforms, Reviews & Feedback, AI replies, AI Automation, Review Requests, QR Codes, Widgets, Feedback Form, share reviews on social media, Reports, Library, Integrations, White Label Dashboard, Custom Domain |
| Listings | $20 | 100+ publishers, White Label Dashboard, Custom Domain |
| Bundle | $30 | Everything in both |

For the dashboard: a Listings user has no review features, Reports or Library. "How people find you" is not named in any plan, so whether Listings or Reputation users get it is unconfirmed.

## Phase 1 draft, no AI (2026-12-29, proposed: not approved by the PM)
- File: `prototype/versions/phase1-opted-in.html`. Persona (PM): cafe owner who has just completed onboarding and opted in to the GBP listing.
- Order: next steps checklist (one primary button) → rating, replies, listings → Google listing numbers (views, calls, direction requests, website clicks, with change and a daily chart) → search terms and latest reviews.
- Borrowed from references: setup progress (Substack, Copilot, Mailchimp, Synup); number + change + one line of context (BrightLocal); metric cards that switch one chart (Substack, Nextdoor). Mobbin search, 2026-12-29.
- All numbers are sample data. Whether the product fetches the Google metrics is not checked.
- The main trial page is now `AI Native.html` (renamed from indexv2.html).
- **Manage (PM, 2026-12-29):** users can add and remove metrics. Built in the draft as an "Edit dashboard" pill (PM) with checkboxes; extra Google metrics (messaging clicks, bookings, menu clicks) are off by default (proposed).
- **Next steps card removed (PM, 2026-12-29):** to be considered later. The draft now starts with rating, replies and listings.
- **Summary metrics (PM, 2026-12-29):** reuse the AI dashboard's metric design (number, then label; stars; platform icons), without Ask AI. PM rejected one combined card (2026-12-29): rating, reply rate and listings are separate cards, like the Google tiles.
- **Metrics and graphs stay separate (PM, 2026-12-29):** show both, but a metric card does not drive or contain a graph. The draft has Google metric cards and a separate "Customer actions" chart.
- **Graph colours (PM, 2026-12-29):** use the design system chart colours (Figma `color/chart/*-bold`): violet #6A60DF, purple #CA58D3, green #47BEA2, yellow #FFC35A, red #FF8A74. Draft: website visits violet, direction requests purple, calls green (mapping follows the PM's reference).
- **Latest reviews (PM, 2026-12-29):** use the review card from the onboarding design (Reviews V2), in its replied state. Icons copied to `prototype/assets/review/`.
- **Search terms (PM, 2026-12-29):** use the "How people find you" card design from the AI dashboard (term, bar, count, trend), without Ask AI. Trend per term in the draft is sample data.
- **No card borders (PM, 2026-12-29):** cards in the phase 1 draft are white on the grey page, with no border.
- **Full width (PM, 2026-12-29):** the page uses the whole screen with 24px on each side.
- **Block layout (PM, 2026-12-29):** Google metric cards stay in a horizontal row (not stacked beside the graph). Search terms sit beside the Customer actions graph on wide screens (1100px+); Latest reviews is full width below.
- **Total reviews is its own card (PM, 2026-12-29):** summary row is Google rating, Total reviews, Reply rate, Listings opted in. The 7% trend on it is sample data.
- **Campaigns (PM, 2026-12-29):** a campaigns table (name, status, contacts) sits beside Latest reviews, following the PM's table reference. Rows in the draft are the reference's sample values.
- **Unreplied reviews (PM, 2026-12-29):** follow the PM's Figma review card: full review text, a reply field, "Generate reply" and "Templates" on hover (labels are inferred, the spec gave only layer names). The existing AI reply tools are shown even though phase 1 adds no new AI. Sample reply rate is now 99% with 2 to reply, to match.
- **Small metric cards (PM, 2026-12-29):** the trend (or note, stars, icons) sits to the right of the number, not under it.

## Loading state (2026-12-30)

**Decided by the PM:** the dashboard has a skeleton loader. **Proposed:** shaped like the overview cards and publisher table, shown for 0.8s after the user picks their business.
