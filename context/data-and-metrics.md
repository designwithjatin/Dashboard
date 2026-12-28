# Data and metrics

## Analytics tools

- **Mixpanel**: project "SocialPilot V3". Pinned boards include Churn Monitoring, Product Usage, Conversion – Trial to Upgrade, Marketing, Paid Customers Details, Know Your Customer, Add-on and Upgrades, Product Heartbeat.
- **PostHog**: also in use. The plugin is installed, but no connector exists yet, so agents can only reach it through the browser.

## Baseline funnel (Mixpanel, last 12 months, 14-day conversion window)

| Step | Event | Users |
|---|---|---|
| 1 | `Rv Trial Activated` | 3,221 |
| 2 | `Rv User Upgraded` | 73 |

- Conversion: **2.27%**
- Median time to convert: **3.2 days**. Converters decide early; the rest of the trial produces few conversions.

## Known events

- `Rv Trial Activated`: exactly what triggers it is **unknown** (tab click vs. an explicit trial start; see open-questions.md).
- `Rv User Upgraded`

## Data still to pull

1. Day-1 behavior: % of trials that connect GBP / Facebook, reply to a review, send a review request, or open Analytics.
2. Converters vs. non-converters: what the 73 did in their first 3 days.
3. Imported data per new account: how many reviews and how many unanswered reviews.
4. PostHog session replays of trial users on the dashboard.
5. Agency vs. owner split (number of locations / workspaces), if a property exists.

## Proposed middle funnel steps (to add)

`Trial Activated → Source connected → Reviews imported → First reply / first review request → Upgraded`

## Insight 1: dashboard engagement and retention (PostHog AI, 2026-12-14)

Source: PostHog AI chat "Measuring weekly Reviews dashboard engagement by plan" (project: Reviews - Production). Not independently verified yet.

- **Weekly unique dashboard users: ~60–80 in total.** By the `trial_used` property: P (paid, previously trial) ~26–44/week · Y (active trial) ~17–41/week · N (direct paid, no trial) ≤1/week.
- **Median opens per user per week: 1.** It never went above 2 in any week.
- **Week-1 retention of first-time dashboard visitors: 1.5%–11%**, depending on the cohort week.
- The total each week stays steady because a small core of regular users comes back. New visitors almost never return.

Interpretation (Claude, proposed, not confirmed):
- The dashboard is the default landing page, so dashboard retention ≈ retention of Reviews + Listings as a whole. This is a product problem, not only a dashboard problem.
- In practice a trial user gets **one session**. Together with Mixpanel's 3.2-day median time to convert, this means value has to appear in the first session.
- Even paid users visit once a week, so returning users treat it as a **weekly check-in**. That supports a "this week / since your last visit" summary and to-dos that build up over the week.
- PostHog AI's reading that "trial ≈ paid means the dashboard doesn't differentiate value" is weak. Equal visit volume says nothing about the value each group gets.
- Weekly cohorts are small, so the 1.5–11% range is noisy.

Follow-ups to ask PostHog AI:
1. Is retention measured as a return to the dashboard, or to any Reviews page?
2. What absolute cohort sizes are behind the 1.5–11%?
3. What did one-and-done trial visitors do in their single session, compared with the few who came back?
4. What does the regular core do during its weekly visit?

## Insight 2: after the dashboard, users go to their locations (session replays, 2026-12-14)

Source: PostHog session recordings of trial users (filter: `trial_used = Y`, internal users excluded, last 90 days). 4 of the 20 loaded recordings watched. Confirmed by the PM for context.

**Finding:** after the dashboard, users' next step is **location management**. The dashboard works as a short stop on the way, not a place people stay.
- Recording 2: dashboard (~7s) → Manage Locations → add a location → hit the 3/3 location limit → clicked Upgrade.
- Recording 4: dashboard (~40s, 11s of it with the tab hidden) → sidebar Locations → one location's details page → Brands.
- Recording 3 (likely an agency or support user, not typical): switched locations in the dropdown, later clicked the Reviews tile.
- Recording 1 never reached the dashboard: redirected to `/onboarding`, idle, left.
- Supporting PostHog data: clicking a location name is the top product action from the dashboard (~6.5% of sessions), and 19% of dashboard sessions visit a location.
- Also seen: nobody clicked the "Explore Reviews" checklist (0/9 or 2/9); the Actions panel always showed "No actions"; Pending Replies got no clicks in these 4 sessions.

**Open question (decides the design):** do users go to locations to **set them up** (add, connect, edit, as in Recording 2) or to **understand** them (check how a location is doing, possibly Recording 4)?
- Setup → the dashboard should make adding and managing locations quick, right from the dashboard.
- Understand → the dashboard should show each location's health (rating, new reviews, unreplied) so users don't have to leave.

Check results: answers the question ✅ · definitions ✅ (behaviour seen in the recordings) · sample ⚠️ (2 typical users plus supporting data, a strong hint, not proof) · assumption: supports [PM] "understand what's happening with my locations", but whether users set up or understand is still open · decision: shapes the location section of the dashboard ✅

**Data-quality note:** the dashboard loads at both `/` and `/launchpad`, and before onboarding is done both redirect to `/onboarding`. PostHog queries that count dashboard views as `pathname = /` undercount them and may count redirects as visits. Earlier PostHog dashboard numbers should be read with this in mind.

## Search term data for trends (Google documentation, 2026-12-26)

Source: [Business Profile Performance API, searchkeywords.impressions.monthly.list](https://developers.google.com/my-business/reference/performance/rest/v1/locations.searchkeywords.impressions.monthly/list). PM asked for the context update.

**Question:** can the dashboard show a trend for each search term?
**Finding:** yes. Google returns, per month, the number of unique users who used each search term. Terms with low volume return only "below a threshold", with no exact number. Google gives no percentage; we would compute month against month.

Check results: answers the question ✅ · definitions ⚠️ (it counts people per month, not "views") · basis: official documentation, not our data (no sample size) · assumption: supports "value from day 1", as past months are available once Google is connected · decision: trend beside each term, period label, what low-volume rows show ✅

Caveat: not checked whether our listing analytics already fetches this.
