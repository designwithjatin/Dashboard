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
