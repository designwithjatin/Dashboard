# Components

> Historical explorations. Use [the current brief](trial-dashboard.md) for new work.

Status labels: **[PM]** decided by the PM, **[Proposed]** not yet confirmed. Nothing here is final until it is logged in decisions.md.

## Since-last-visit summary [Proposed]
- One sentence describing what changed since the user's last visit, across all locations.
- Mentions locations by name when one is driving the change.
- Each part links to the filtered view behind it.

## To-do list (replaces the current "Actions" panel) [Proposed]
- Never shows "No actions" while the product has something the user could do. [Proposed, based on PM feedback]
- Each item has: what to do, why it matters (impact), the location, how old it is, and a main button that opens the right feature.
- Kinds of to-dos:
  - Reviews: unanswered reviews, with negative ones first and older ones first; a one-click AI-drafted reply.
  - Listings: incomplete location details (for example "58% complete").
  - Growth: no live review-request campaigns.
  - Setup: connect another source, set up auto-reply.
- Ranked by business impact, not by date.
- Completed to-dos give feedback that shows progress.

## Pending replies [Proposed]
- Sort by priority (rating, how long it has waited, location) rather than only by newest.
- Merge into the to-do list, or keep as a separate panel. **Undecided**.

## Location health [Proposed]
- One row or card per location: rating and its trend, new reviews, unanswered count, listing completeness.
- Ranked so the locations that need attention come first.

## Metric tiles (current) [Proposed]
- If kept: every number shows the change over the period and a comparison. No bare lifetime totals.

## Client reporting [PM: secondary]
- Not a dashboard component. Belongs in Reports / Analytics.
- Example need: "how many 5-star reviews I replied to last week".
- Options to explore later: saved filters (rating × replied × date range), a weekly recap to share with clients, questions asked in plain language.

## Prototype components (2026-12-23)

Seen in `prototype/`. **[PM]** rules: blue only for actions; no drop shadow on cards; link actions, no secondary buttons; regular weight; no gradients except the input border and AI icon.

| Component | Spec |
|---|---|
| Action card | White, 1px `#f2f2f2`, 8px radius. 36px icon container with subtle surface (danger / success / warning, **[Proposed]** colour choice), 20px icon in `icon/secondary` `#5f6166`, title, one grey line, link |
| AI icon | Filled, PM-supplied SVG, `Icon-AI` gradient: `#0f67ea` → `#ffcb00` (32%) → `#d97f02` |
| Chat input | Floating (soft shadow), `Border-AI` `#ffcb00` → `#0f67ea` at 45%, "+" attach, round send |
| Suggestion chip | Pill below the input, tinted icon circle, short label, chevron |
| Metric card | Label, value, one context line, link. No graph |
| Mentions table | Topic, mention count with trend %, sentiment face, summary phrases; 4–5 rows; no review text |

Surface values: `danger-subtle #feefed`, `success-subtle #edffee`, `warning-subtle #fff8ed` (Figma "Design System - Web").
Text and icon warning: `color/text/warning` and `color/icon/warning`, both `#d97f02` (same library, read 2026-12-24).

**Suggestion pills [PM]:** follow the Figma AI-Pills component (file "AI - Location Report", node 4555:239843): white, no border (PM, differs from the Figma component), 16px radius, 4px 16px padding, 14/18 primary text, 16px AI icon, content width. Pills use the grey outline AI icon from that component (`prototype/assets/ai-outline.svg`) and sit centred under the input; the filled gradient icon stays on the greeting and chat replies.

**Borders [PM]:** metric cards and the mentions table have no outer border (white on the page background); table row dividers stay.

**Icons [PM]:** trends use the Material Design trending icons; the rating uses the Material star.

**Task cards [PM, reverses earlier]:** no border (was 1px #f2f2f2); icon tile is surface primary `#f8f9f8` for all three (was danger / success / warning subtle).

**Task list [PM, reverses earlier]:** the tasks are rows in one white card with dividers, not separate cards. On the first visit page the heading "Here’s what you can do next" **[PM wording]** sits inside the card.

**Task copy [PM]:** one sentence saying what happened and what we did, The reply task reads "Drafted replies to 4 reviews mentioning weekend wait." **[PM wording]**. Only this task is rewritten so far.

**Reply task link [PM]:** "View Inbox". In the prototype it still opens the drafts in the chat, not an inbox.

**Listings task [PM]:** "Opt in to more platforms like Waze, Gemini and Google Assistant."

**Task rows [PM]:** one line each, no subtitle (first-visit.html).

**Invite task [PM]:** "Ask your recent customers for a review".

**Invite task link [PM]:** "Quick Request", the product's feature name (PM also floated "Send Review Request"). It opens the request in the chat for a recipient; nothing sends until confirmed.

**Content width [PM asked, value proposed]:** 960px column (was 720px). **[PM]** the chat input stays at 720px.

**Icon source [PM, 2026-12-25]:** Material Design only (Material Symbols Rounded). Exceptions for existing product and design system icons are listed in AGENTS.md §5.

**Design system mapping [PM rule, 2026-12-25; the mapping choices are Proposed]:** greeting 18/22, lead 16/20, big numbers 24/28, body and links 14/18, labels and helper text 12/16. Trend and "+23" use Success `#5CB85C`; "105 waiting", the keyword dot and tooltip bar use Warning `#D97F02`. The token list has no star colour; `#ffcb00` (from the AI gradient) is kept for stars and the tab underline.

## Modals (decided by the PM, 2026-12-31)

Guideline: Figma "Modals design", node 123:156236 (file `WsFlJfUl1qbzAF5aaDdQp1`). Grey `#f8f9fa` panel, 8px radius; title styled as a tab with a 4px yellow underline; 24px close icon; content in white 4px-radius cards with 16px padding and gaps. The dashboard popups keep their own width and height.

## In-page section list (decided by the PM, 2026-12-31)

Location Details uses Figma "Reviews Sidebar" node 5140:29226: 36px rows, 1.5px left line (`#d8d8d8`), active row has a blue line and blue semibold text, no background.

## AI Pilot panel (decided by the PM, 2026-12-31)

**Removed (decided by the PM, 2026-12-31):** the chatbot is no longer on Location Details. The notes below are history.

48px floating button (Figma "AI - Location Report" 4498:66925) with the gradient AI icon; panel 480 x 620px (smaller than Figma's 543 x 660, PM) with the yellow-to-blue AI border, title "AI Pilot", numbered follow-up options and a typing box. Location Details only.

AI Pilot footer (PM's CSS): 16px padding, top line `#F2F2F2`; 40px field `#F2F5F5`, 4px radius, 24px send button (`#C5DBFA` when empty).

## Missing business conversation (2026-12-31)

**[PM]** Opened by "I don't see my business" at the end of the search results (wording from Reviews V2 onboarding). The dashboard shows no metrics; AI shows its reasoning, creates the business profile, says it is almost ready and asks for the mobile number. **[Proposed]** It also asks for street address and PIN/ZIP (and city if unknown), each skippable; "Review profile" opens Location Details.
- Questions (PM, 2026-12-31: ask meaningful questions as onboarding does): city if unknown, what people come to you for, mobile number, street address, PIN. Each says why it matters; the reply and next question are one message. Wording is Proposed.
- **Decided by the PM** (2026-12-31): the new-business chat shows no business details card; one message ends with a tertiary "View profile" button. This replaces the card and "Review profile".

## Add Location modal (decided by the PM, 2026-12-31)

- 640px wide. Tab-style title, close icon button. White body, 16px gaps.
- Design system search input (32px; search, or filled cancel once typed). Results open as a dropdown over the modal after 3 characters, ending with "I don’t see my business".
- "OR" divider, then three 56px rows with dividers, no outline: Google Business Profile, Facebook, Add new location.

- **Decided by the PM** (2026-12-31): the Add Location title is regular weight; close is the design system icon button (Flat Secondary, 32px, 20px Material close); chevrons are Material icons. Icons use weight 300.
