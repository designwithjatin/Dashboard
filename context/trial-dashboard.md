# Trial dashboard after onboarding

> **2026-12-30 (PM):** older versions moved out of this repo to `~/Downloads/Dashboard-iterations/`. Paths below starting `prototypes/`, `prototype/` or `research/`, and `V2Walkthrough/ai-rec-options.html` (now `card-options/`), are found there.

**Current direction · 29 December 2026**
[Onboarding map in FigJam, Section 1](https://www.figma.com/board/2wnm28g0qIiBYFYFwa783A/Onboarding?node-id=8-199)

## What should I do next?

A trial user arrives with a different amount of work already done. Pick up from the last meaningful step. Use what SocialPilot knows about their business and their goal to help them make one decision.

**PM feedback.** The previous design gave equal weight to ratings, search terms, review topics and recommendations. Even with a personalised greeting, the owner still had to work out what mattered. The test for this direction is whether the owner can explain why this particular action is worth taking now.

**Scope.** Start from the three journeys below. Earlier prototypes, the metrics-first redesign and the separate AI Overview rollout are historical. Retain SocialPilot’s design system and icon rules. AI can help interpret evidence and prepare work. The interface is still open.

## 30 December walkthrough · From business search to profile recommendations

**Working copy:** `V2Walkthrough/` in this project (`index.html` → `dashboard.html` → `location.html`), copied on 2026-12-30 from the Codex prototype. Make changes here, not in the Codex original.

**Goal screen (PM, 2026-12-30):** this is what a user who skips the rest of onboarding sees. Only this last screen is included, with the six cards settled around it as after the Reviews V2 animation. The full onboarding is not part of the walkthrough. Cards are built by `V2Walkthrough/cards.js` (copied from Reviews V2, commit ed62ebe). Open it at http://localhost:3000/V2Walkthrough/index.html.

**PM feedback, reported by Jatin.** The PM liked the overall direction. The steps below describe the standalone V2Walkthrough prototype. Individual interactions and production scope remain proposed. The team responsible for the no-location experience still owns the checklist.

**Hypothesis.** Someone who skipped onboarding missed the profile review. After they select a business, showing specific improvements they can inspect before connecting Google may give them a reason to continue. Test whether they can explain one useful change and choose to review it.

1. **Enter from Reviews V2.** Show the existing “Get your first 100 five-star reviews” goal directly. This is a default, not a goal the user chose. On the dashboard, Add location opens a fixed-height business search. Dismissing the checklist leaves search available. No chat or sample profile appears before selection.
2. **Recognise the business.** Selecting Third Wave Coffee in Navrangpura, Ahmedabad creates the location without Google sign-in. The profile shows completeness, listings opted in, total reviews and average rating. The full checklist collapses into a corner control for this path. A floating chat input appears on the dashboard only and is visual in this prototype.
3. **See what to improve.** AI Recommendations explains why the description and primary category deserve attention. “+ 3 more” reveals additional categories, short description and amenities. “Review recommendations” opens Location Details.
4. **Review before connecting.** Reuse Reviews V2 fields and inline AI explanations. Keep the full eight-item navigation and yellow section underlines. Only Basic Information, Category and About are built. “Connect Google & Continue” sits beside Help. The walkthrough ends before authentication or publishing.

**Boundary.** The example profile and scores are simulated. Selecting a location does not establish a listing opt-in. Users who already reviewed suggestions in onboarding should continue from their last action.

### Changes on 30 December (PM asked; details Proposed)
- **Search:** smaller welcome heading, design system search field, icon button to close.
- **Public data (PM):** after search, show the public Google data, not only listing details: average rating, review count and 5 reviews (`public-data.js`). Photos and business details were removed later that day (PM). Order: profile card, reviews, AI Recommendations. Reviews follow onboarding's skipped-Google screen: a connect line above the cards and a connect note on card hover.
- **Location Details (PM):** match production's layout with AI reasoning as in onboarding; every section open.
- **Check before building:** Google returns at most 5 reviews, ordered by relevance, not date; it requires author credit and restricts storing this content (developers.google.com/maps/documentation/places/web-service/policies).

## Three ways to arrive

### 1. Skipped onboarding · No location

> **Out of our scope (PM, 2026-12-29).** Someone else will work this out. We assume some experience will be there for these users. The notes below are kept as input only.

**PM direction.** Show the getting-started checklist upfront. Its first step uses the same business search as onboarding. Selecting the correct business and address creates a location without connecting Google. Do not show sample business data.

**Proposed experience.** Let the user dismiss the checklist and explore. Keep a single search field on the dashboard with a clear payoff.

> Find your business to see your public Google rating and recent reviews. No Google sign-in needed.

A feature that needs a location can offer the same search in context. Once the user picks a location, collapse the checklist and continue with the second experience. Do not restart onboarding.

### 2. Selected a business · Google account not connected

**PM direction.** The location already exists. Skip search and the checklist. Identify Google as the source of the public rating, review count and up to five available reviews. Carry forward any goal set during onboarding. Avoid drawing conclusions about the entire review history from this limited view.

**Proposed experience.** For an owner who wants more reviews, offer one useful way to collect them. A café could download a counter QR code. A service business could copy a review link. Verify that the correct destination is available for the selected location first.

The current FigJam row ends with a connection prompt. The alternative under consideration is to ask for access when the user chooses an action that requires it, such as publishing a Google reply. Explain what access enables and resume the task after connection. Keep Quick Request in its existing modal. Do not duplicate it in chat.

### 3. Completed onboarding · Google account connected

**PM direction.** Use the available business history and remember what the user already completed. Skip the setup checklist. The first interaction should demonstrate what SocialPilot learned and give the user a clear next step.

**Proposed experience.** Honour an explicit action the user chose during onboarding. For example, a choice to send a review request should open the existing Quick Request modal. When the user arrives without a pending action, select one opportunity related to the saved goal. Show the evidence and prepare the work for approval.

## Example for discussion · Sarah’s coffee shop

This fictional walkthrough is for the team only. Customers should see their own data.

Sarah wants to move from 3.8 to 4.0. She has already replied to reviews and configured automation. Her first visit could show this finding.

> Eight of the 12 reviews mentioning weekend waits this month describe delays after ordering. We drafted two questions to find out when pickup is slowest.

**Primary action — Preview feedback form.** Sarah can inspect the eight reviews, edit the questions and decide whether to share the form. The reviews suggest a problem worth investigating. They do not establish what caused the rating or guarantee that a survey will improve it.

**Next visit.** Show what happened to the form. If responses point to Saturday morning, let Sarah inspect those responses. If none have arrived, show the collection status. Avoid recommending the same survey again. Keep reputation and listing details available for direct lookup without making them compete with the next step.

## What to test [Proposed]

- Can someone who skips setup tell how to see their own business data?
- Can a connected owner explain the recommendation, inspect the evidence and act without repeating work?
- On return, can the owner see what changed since their last action?

The detailed checklist, priority rules, limited-data cases and ongoing experience for paying customers remain open. See [open questions](open-questions.md).

### Publisher list on the walkthrough dashboard (2026-12-30)

- **Decided by the PM:** top card shows average rating, total reviews and profile completeness (no "details found" count, no publisher count).
- **Decided by the PM:** a short list of 5 or 6 publishers with status, Google Business Profile first as opted in, the rest not, and "View more publishers" leading to the product's Listing Publishers page. Modelled on a Semrush listing scan.
- **Proposed** (Claude): title "Get found in more places", the row wording, and the six publishers chosen. No visit numbers, because we have no source for them.
- **Decided by the PM:** the list sits under the top card, above Reviews.
- **Decided by the PM (later the same day):** profile completeness comes before average rating; the third column is "Details", reading "Missed opportunity" with the directory’s monthly visits, as Semrush does. This replaces the "What it means" wording and the "no visit numbers" note above. The figures are **samples** (Bing and Facebook copied from the Semrush screenshot, the rest made up); the product needs a real, permitted source before showing them.
- **Decided by the PM:** overlapping publisher logos with a "+N" circle as the last one, then "View all publishers" (replaces the number in the link), like the Data Aggregators row; rebuild Listing Publishers in the walkthrough.
- **Built (Claude, sample data):** `V2Walkthrough/publishers.html`, opened by the link or the sidebar. It follows the UAT Listing Publishers page (read on 2026-12-30): search, filter, four counts (133 publishers, United States), Connections, Direct Opt-in, and closed Thryv and Data Aggregators sections. Missing logos were copied from the UAT page as `assets/pub-uat-*.svg` (approved by the PM, 2026-12-30); these are other companies’ marks, and the GitHub repository is public. Foursquare, on the dashboard list, is not in the two open groups on UAT (it may sit inside a closed section; not checked).
- **Proposed** (Claude, 2026-12-30, PM disliked the earlier card): AI Recommendations shows a preview of the updated profile (draft description, "Coffee Shop" replacing "Café", amenities) with the changes highlighted, beside a one-line explanation and one button. Informed by a Mobbin search (preview-before-approve patterns). Sample content.
- **Decided by the PM** (2026-12-30, on a voice call): the publisher stack shows logos only, no "+N" count, followed by "View all publishers".
- **PM direction** (2026-12-30, voice call): the AI recommendation "should be very simple"; the preview design was rejected. **Proposed** (Claude), now on the dashboard: one line, "3 profile updates are ready", and a "Review" button. Alternatives in `V2Walkthrough/ai-rec-options.html`.
- **Decided by the PM** (2026-12-30, voice call): order is top numbers, publishers, AI Recommendations, then Reviews last. The design of the recommendation card is still open (three versions shown in chat).
- **Decided by the PM, for now** (2026-12-30, voice call): the recommendation card is version A (rows for description, category, amenities) with a single button at the bottom. Sample content.
- **Decided by the PM** (2026-12-30): the card is titled "AI profile suggestions", and the Description row shows "Added" followed by the new description itself (sample text).
- **Decided by the PM** (2026-12-30): Location Details explains each AI change the way the Reviews V2 onboarding profile does (competitor and review facts). The figures are invented sample text and need a real data source.
- **Decided by the PM** (2026-12-30): the card title is "Profile suggestions" (replaces "AI profile suggestions"), with the AI icon the PM supplied.
- **Decided by the PM** (2026-12-30): the welcome screen (no location yet) runs edge to edge with 24px side margins, replacing the centred column on that screen.
- **Decided by the PM** (2026-12-30): the dashboard after a location is added stays a centred column; only the welcome screen is full width.
- **Decided by the PM** (2026-12-30): the "Find your business on Google" screen follows the onboarding's last screen (illustration on top), with a search bar and results in place of the button. Results show no website column and no "I don't see my business" row. The illustration content and text are **Proposed**.
- **Decided by the PM** (2026-12-30): before "Dismiss", the welcome screen keeps the "Getting started" checklist with "Add location"; the illustration and search design is only for the dismissed state.
- **Decided by the PM** (2026-12-30): the find-business screen must not reuse the onboarding's illustration. A map with a pinned business is **Proposed** in its place.
- **Decided by the PM** (2026-12-30): the find-business screen must say clearly that the user only needs to search for their business to get started, ending with no sign-in required. The exact wording ("Search for your business to get started") is **Proposed**.
- **Decided by the PM** (2026-12-30): search results follow Figma "AI Onboarding - Reviews", node 6256:5004, without the website column and the "I don't see my business" row. Addresses are sample data.
- **Decided by the PM** (2026-12-30): in the dashboard publisher table, the status reads "Missed opportunity" instead of "Not opted in", and the last column is "Directory’s monthly visits" with numbers only. Visit figures are sample data; the Google Business Profile row shows a dash (no figure yet).
- **Decided by the PM** (2026-12-30): the overview has four metrics, adding "Publishers listed: 1" (not "1 of 6"), each with a second line of context. The "Nearby cafés" figures are sample data; a real source and the definition of "nearby" are **open**.
- **Decided by the PM** (2026-12-30): publisher statuses in the dashboard table are subtle badges (design system, Md), with the opted-in row reading "Opted in" ("You’re here" was tried and dropped the same day).
- **Decided by the PM** (2026-12-30): the overview cards show no second line (no "Nearby cafés", update count or publisher name). This replaces the second-line part of the four-metric decision above.
- **Decided by the PM** (2026-12-31): the Publishers page has no "Active Listings" section. Google Business Profile is the first row of "Connections", with the status "Listing found" and the sidebar's Listing Publishers icon. This reverses the 2026-12-30 Active Listings decision.
- **Decided by the PM** (2026-12-31): the business search generates results and a profile for any business typed, the way the Reviews V2 onboarding does.
- **Proposed** (2026-12-31): the sample content behind it — category-based suggestions, reviews and AI notes, ratings 3.9–4.6, 40–239 reviews (`V2Walkthrough/biz.js`).
- **Decided by the PM** (2026-12-31): "Listing found" is a small pill (info subtle background, tertiary text and icon, 12px semibold small caps), using design system colours.
- **Decided by the PM** (2026-12-31): the dashboard publisher table uses the same "Listing found" pill for Google, replacing the "Opted in" badge.
- **Decided by the PM** (2026-12-31): the "Listing found" pill uses 14px text (24px tall), replacing the 12px size.
- **Decided by the PM** (2026-12-31): the "Missed opportunity" badge is fully rounded (48px), matching the "Listing found" pill.
- **Decided by the PM** (2026-12-31): "Review updates" on the Profile suggestions card is a tertiary (design system Flat) button.
- **Decided by the PM** (2026-12-31): the "Listing found" pill text and icon are black (text primary), replacing tertiary.
- **Decided by the PM** (2026-12-31): "Missed opportunity" uses the same text style as "Listing found" (small caps, 14px semibold), keeping its warm background.
- **Decided by the PM** (2026-12-31): both status badges use text secondary for text and icon (black drew too much attention).
- **Decided by the PM** (2026-12-31): the "Missed opportunity" badge has an inverted exclamation in a circle (Material "error", turned 180°); a bare version with no circle was rejected.
- **Decided by the PM** (2026-12-31): the "Missed opportunity" badge uses the PM’s own SVG (upright exclamation in a circle), replacing the inverted one.
- **Decided by the PM** (2026-12-31): no Instagram in the dashboard publisher table (Yelp is not a SocialPilot publisher); logos on "Missed opportunity" rows are black and white.
- **Proposed** (2026-12-31): MapQuest takes Instagram’s row. Monthly visits from Semrush’s free listing scan (2026-12-31, searched "Brewgold Cafe & Artisan Roastery"): Facebook 3.1B, Bing 650.8M, MapQuest 30.7M, Foursquare 9.0M. Apple Maps 500M is unverified: Semrush showed no figure.
- **Decided by the PM** (2026-12-31): the fourth overview card reads "Listings found" with 1/n, n being all publishers. **Proposed:** n = 133, the total on the Listing Publishers page.
- **Decided by the PM** (2026-12-31): no "Restart prototype" bottom bar; refreshing any dashboard page starts again at onboarding.
- **Decided by the PM** (2026-12-31): Location Details has a floating AI button that opens "AI Pilot". It starts with one message (profile is ready) and follow-ups (Connect Google and continue, I don't want the AI changes, Help me understand), and should answer questions about anything on the page (sample answers in the prototype). **Proposed:** exact wording, the panel starting closed, and "remove" being reversible.
- **Decided by the PM** (2026-12-31): "Connect Google and continue" (top button and AI Pilot option) is a dead click for now; the sign-in flow comes after PM feedback.
- **Decided by the PM** (2026-12-31): AI Pilot follow-ups are one line each, with no descriptions; the AI's question is up front and users can type any answer. The panel does **not** open by itself; only the AI button opens it (PM).
- **Decided by the PM** (2026-12-31): AI Pilot opening message: "Business profile is ready for review. You can make changes, or publish right away!"
- **Decided by the PM** (2026-12-31): AI Pilot question is "Do all AI corrections align with your business details?" with "Yes they do, Connect Google" (dead click), "I have a few changes" and "Help me understand what's happening". This replaces the earlier follow-ups, including removing the AI changes.
- **Decided by the PM** (2026-12-31): if the user says they don't want AI changes, Location Details reloads with a skeleton, without the AI reasons and with smaller edits (prototype behaviour).
- **Decided by the PM** (2026-12-31): search results end with "I don't see my business" (wording from Reviews V2 onboarding). For that case the dashboard shows no metrics and becomes a conversation: AI shows its reasoning, creates the business profile, says it is almost ready and asks for the mobile number. **Proposed:** it also asks for street address and PIN/ZIP (and city if unknown), each skippable, and "Review profile" opens Location Details.
- **Decided by the PM** (2026-12-31): the new-business chat shows no business details card; one message ends with a tertiary "View profile" button. This replaces the card and "Review profile".
- **Decided by the PM** (2026-12-31): the prototype follows the design file for the first step: headline "From first search to final choice" (line under it: "Give customers the confidence to find, trust and choose you easily.", taken from socialpilot.co/reviews at the PM’s request), a wide "Add location" button with a plus icon, no "No Google sign-in needed", and an "Add Location" modal (search with results as a dropdown, OR, Google Business Profile, Facebook, Add new location). This replaces the illustration empty state in the old search modal. Google and Facebook stay unwired until the sign-in flow is designed. **Proposed**: "Add new location" opens the new-business conversation for the typed name, and asks for the name first if the field is empty.
- **Decided by the PM** (2026-12-31): remove the publisher card from the trial dashboard "for now", and the "Listings found" metric. The overview has three metrics: profile completeness, average rating, total reviews. This replaces the earlier publisher table, "Missed opportunity", monthly visits and "Listings found" decisions. Reason: LDE gives no listing presence or traffic data. The Listing Publishers page (publishers.html) is unchanged.
- **Decided by the PM** (2026-12-31): remove the AI chatbot (AI Pilot floating button and panel) from Location Details. This replaces the earlier AI Pilot decisions. The AI notes on fields, Profile suggestions and the dashboard's ask bar stay.
- **Decided by the PM** (2026-12-31): localhost matches the design file. Headline "Drive Growth With Reviews and Listings"; greeting "Hi John!" without the AI icon; after adding a location the Getting started card stays above the dashboard with step 1 ticked and "Connect review platforms" active (buttons not wired). **Proposed:** once dismissed, the steps stay reachable from the floating Getting started pill.
- **Decided by the PM** (2026-12-31): on Location Details, AI changes are suggestions the user accepts or rejects; both buttons are tertiary. **Proposed:** fields keep what the profile has until accepted; each decision can be undone; completeness rises 5% per accepted description, short description, additional category or amenities; the dashboard card says "Add/Change" instead of "Added/Changed" and shows Accepted or Rejected.
- **Decided by the PM** (2026-12-31): a business found in search keeps its existing category, description and other details. A business not in search has no Google profile, so we generate the whole profile and there is nothing to accept or reject. **Proposed:** Accept/Reject applies only to changes offered on a found business.
- **Decided by the PM** (2026-12-31): suggestions sit under their fields without a container; a pill before the help icon shows how many there are and opens a side panel listing them by section (About first, then Category). **Proposed:** the pill shows only on Location Details, counts pending ones and reads "All reviewed" when none are left.
- **Decided by the PM** (2026-12-31): the dashboard suggestions card must show a trial user (who skipped onboarding and only searched) why the product is useful, without seeming that anything was changed without permission. **Proposed:** title "Get more from your Google profile", one row per item with why it matters, what is on the profile now and what we suggest, and a "Review suggestions" button.
- **Decided by the PM** (2026-12-31): the suggestions side panel should be neutral, with each suggestion clearly belonging to its section.
- **Decided by the PM** (2026-12-31): each section in the suggestions panel is its own container (About, Category, and Services or Hours when they have suggestions) with a simple, regular-weight header.
- **Decided by the PM** (2026-12-31): the suggestions side panel contains only suggestions, no reasoning (reasons stay under the fields on Location Details). **Proposed:** one section open at a time, each header showing how many are left to review.
- **Open** (2026-12-31): the PM does not like the dashboard suggestions card yet. **Proposed** options to choose from (https://claude.ai/artifact/JMXdK1kVYHNRfzavKG1ikd): A short task list, B how you look on Google, C profile progress, D one suggestion at a time. Recommended: B.
- **Decided by the PM** (2026-12-31): the suggestions card must be very simple and must not feel like something was done without permission, as the user isn't authenticated. **Proposed:** options E (ideas, not changes), F (ask first), G (confirm the business first), H (a draft to use or ignore) in the same design file; recommended E.
- **Proposed** (2026-12-31): option I, a profile check (Good / needs work per item), which reads as an assessment rather than a change. Recommended over E. Web research, not yet run through the insight check in AGENTS.md 2a, so no findings are recorded here.
- **Decided by the PM** (2026-12-31): the suggestions side panel follows the Figma frame (AI-Onboarding - Reviews, node 9189:103914): "AI Suggestions" header, all section cards open with a 4px divider between them, one sentence per suggestion and a tertiary "Apply" only. This replaces the earlier accordion and the Accept/Reject pair in the panel (the fields on Location Details still have both). **Open:** the line "commonly adopted by many of your competitors" has no data behind it in the prototype.
- **Decided by the PM** (2026-12-31): the dashboard uses a 50/50 layout for reviews and AI suggestions, to use the space. **Proposed:** suggestions on the left (actions first), stacked below 1100px.
- **Decided by the PM** (2026-12-31): the side panel shows only the suggestion (not what is on the profile now); description and category show first, with the others behind "View more suggestions". This replaces the one-sentence form (and its competitors line).
- **Decided by the PM** (2026-12-31): the side panel lists all suggestions with no "View more". The dashboard card takes the same design: Description and Category first with Apply, the rest behind "View more suggestions". This replaces the card's earlier "On your profile now / We suggest" rows.
- **Decided by the PM** (2026-12-31): the dashboard suggestions card has no section containers, About/Category labels, intro line or Apply; a divider sits under the title and between items. Apply stays in the side panel. This replaces the card design above.
- **Decided by the PM** (2026-12-31): the dashboard card is titled "Profile suggestions" and lists all suggestions, description and primary category first, with no "View more". **Open:** the card has no way to act on a suggestion since Apply was removed.
- **Decided by the PM** (2026-12-31): the dashboard card has a "View all suggestions" link. **Proposed:** it opens Location Details with the suggestions panel showing, which answers the open point about applying from the card.
- **Decided by the PM** (2026-12-31): remove the AI chat box from the dashboard for now. No clear idea of what users would ask, not enough data to answer, and answers would mostly repeat "connect Google". `V2Walkthrough/ask-bar.js` is kept but no longer loaded.
- **Decided by the PM** (2026-12-31): the side panel has Apply and Not now on each suggestion and in bulk. **Proposed:** the bulk pair sits in a footer ("Apply all", "Not now"). Note: "Apply all" also applies Amenities (Free Wi-Fi), which the owner should confirm they offer.
- **Proposed** (2026-12-31, from a recommendation the PM shared): both dashboard cards have the same maximum height, scrollable content and a persistent footer ("View all suggestions", "Connect Google to access N more reviews").
- **Decided by the PM** (2026-12-31): each card shows only up to its third item (so Amenities is not visible at first), with the rest scrollable above the fixed footer.
- **Decided by the PM** (2026-12-31): the reviews card footer is the earlier prompt with the Google icon, "Connect Google Account to see and reply to N more reviews", with no background.
- **Decided by the PM** (2027-01-01): each side panel suggestion is its own card (label and Apply / Not now on top, divider, suggestion), with the actions shown on hover or focus; the footer has Not now next to a primary Apply all, both on the right.
- **Decided by the PM** (2027-01-01): the three overview metrics stay in one card with dividers (separate cards were tried and reverted).
- **Open** (2027-01-01): whether the side panel needs bulk buttons at all, and whether to show a "Listings found 1" metric again.
- **Decided by the PM** (2027-01-01): the suggestions pill (not the suggestion cards) carries a very subtle version of the AI gradient border. The exact strength is Proposed.
- **Decided by the PM** (2027-01-01): no divider between the About and Category groups in the side panel; the cards and headings separate them.
- **Decided by the PM** (2027-01-01): a thin divider under the AI Suggestions title, so the title sits in its own area.
- **Decided by the PM** (2027-01-01): side panel suggestion cards have a hover effect. The effect itself (the design system's small surface shadow) is Proposed.
- **Decided by the PM** (2027-01-01): suggestion cards hover with a blue border (#89B9FF, as on the review cards) plus the small surface shadow. Note: the design system text says surface hover is shadow only.
- **Decided by the PM** (2027-01-01): View all suggestions on the dashboard opens Location Details with the side panel closed; the suggestions pill opens it.
- **Decided by the PM** (2027-01-01, from a reference image): side panel cards have a regular-weight label with Not now then Apply on the right, no divider inside the card, and the subtle #F2F2F2 border; the actions (with icons) show on hover. This replaces the divider layout of design screen 8.
- **Decided by the PM** (2027-01-01): the dashboard's Profile suggestions card uses the same suggestion cards as the side panel, including Not now / Apply on hover. This replaces the earlier flat list without actions.
- **Decided by the PM** (2027-01-01): no divider above the footer link in either dashboard card.
- **Decided by the PM** (2027-01-01): for now, "I don't see my business" does nothing when clicked. The add-a-new-business flow (manual-flow.js) is kept in the code.
- **Decided by the PM** (2027-01-01): connecting Google does not remove any dashboard metric. It is the same dashboard, made better. Current scope is the moment the user authenticates; the later scenario (user already using the product, e.g. Feedback received, Live campaigns) comes later.
- **Open**: how Google performance numbers appear without bloating the dashboard.
- **Decided by the PM** (2027-01-01): Feedback received and Live campaigns get the same hierarchy as the Reviews and Profile suggestions cards (full cards, not count tiles). Empty states with an action are **Proposed**.
- **Decided by the PM** (2027-01-01): connected dashboard order is overview cards, then Listing health below them. **Proposed**: Listing health holds the Google performance numbers (no separate card), followed by the four equal cards.
- **Decided by the PM** (2027-01-01): on localhost, Connect Google opens a fake Google account screen (John Doe) and then the business profile picker, both copied from the AI Onboarding Reviews prototype; it ends on the connected dashboard. Connect Facebook is not built.
- **Built, details Proposed** (`connected.js`, `connect-google.js`): connected dashboard = Getting started (next: Import contacts), overview strip with "12 unanswered" on the reviews tile, Listing health, then Profile suggestions, Reviews (Reply), Feedback received and Live campaigns (empty states). Listing numbers and the unanswered count are sample data.
- **Open**: the profile picker is single-select as in onboarding; the PM mentioned selecting all business profiles.
- **Decided by the PM** (2027-01-01): every dashboard card title uses the Profile suggestions title style (16/20, regular).
- **Decided by the PM** (2027-01-01): the overview card is titled "Locations overview"; once connected, Unanswered reviews is its own metric; Listing health has no description line and has dividers between its metrics.
- **Decided by the PM** (2027-01-01): the "Locations overview" and "Listing health" titles sit outside their cards.
- **Decided by the PM** (2027-01-01): "Listing health" is renamed "Listings overview".
- **Decided by the PM** (2027-01-01): the metric is labelled "Unreplied reviews" (not "Unanswered").
- **Decided by the PM** (2027-01-01): the Listings overview section is removed for now (replaces the earlier order with it below the overview).
