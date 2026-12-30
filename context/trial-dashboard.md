# Trial dashboard after onboarding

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
