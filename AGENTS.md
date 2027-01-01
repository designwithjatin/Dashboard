# AGENTS.md: SocialPilot Reviews + Listings (Trial Dashboard)

Instructions for any coding agent (Claude, Codex, Cursor and others) working on this project.

## 1. Before you do anything

1. Read `context/onboarding.md`. It tells you what to read and in which order.
2. Read `context/tasks.md` to see what is in progress, on hold and rejected.
3. Read `context/decisions.md` before proposing a direction. Don't reopen a settled decision without saying so.

## 2. Keep the context folder updated (required)

The `context/` folder is the project's shared memory. **Every session that changes the project must update it before the session ends.**

- New, started, finished, paused or dropped work → update `context/tasks.md`.
- A direction was decided or reversed → add an entry to `context/decisions.md` (date, decision, who decided, why).
- A new open question, or one answered → update `context/open-questions.md`.
- Architecture, stack or folder structure changed → update `context/architecture.md`.
- Dashboard or component design changed → update `context/dashboard.md` / `context/components.md`.
- New data or metrics learned → update `context/data-and-metrics.md`.
- Always add one line to `context/changelog.md` saying what you changed and which context files you touched.

If a change does not fit any file, create a new `context/<topic>.md` and list it in `context/onboarding.md`.
Never leave the context stale: an out-of-date context file is worse than none.

**Mark the status of what you write.** Say whether a design point was *decided by the PM* or is only *proposed*. Don't present a proposal as a decision.

## 2a. Checking an insight before it goes into context (required)

Data findings (PostHog, Mixpanel, research) go into `context/` **only after they pass this check**, done with the **product-brainstorming** skill in *assumption-testing* mode. A finding that fails the check doesn't go in anywhere in `context/`: re-ask the question instead.

Run each finding through these questions:

1. **Does it answer the question we asked?** State the question, then the answer. If the tool answered a different question, it fails.
2. **Are the definitions right?** Do the events and pages measure what we meant? (For example, the dashboard is the default landing page, and onboarding / subscriptions lead *into* it, so they are not actions taken on it.)
3. **What is it based on?** Is the base number (n) known and big enough? Are the percentages taken out of the right total?
4. **Which assumption does it support or weaken?** Name it (see `product.md` / `dashboard.md`).
5. **Which dashboard decision does it change?** If none, it isn't worth storing.

The PM confirms before it is written. Then label it with its source, date, the question asked, the result of each check, and caveats.

## 3. The problem we are solving

Trial users of Reviews + Listings rarely convert (about 2.27% trial → paid over the last 12 months). The dashboard is the trial user's first point of contact, and right now it gives them no value:

- It shows a set of metrics but doesn't explain what is happening across the user's locations.
- After connecting GBP and Facebook, the user has no to-do list and nothing to act on.
- Nothing guides the user through the product.

Details: `context/product.md`, `context/data-and-metrics.md`.

## 4. Design direction (summary; full version in `context/dashboard.md`)

**Main job of the dashboard:** when a user opens the product, show them in about 10 seconds *what is happening across their locations* and *what they should do next*.

Rules:

1. **Actions before metrics.** The dashboard leads with what needs attention, not with lifetime totals.
2. **Every metric needs context.** No bare numbers: show the change over the period, trend or comparison, and which location is behind it.
3. **Think in locations.** Help the user understand each location, ranked by what needs attention, not only totals added up across all of them.
4. **The to-do list is the onboarding.** After connecting GBP and Facebook, the dashboard tells the user what to do next. Each to-do takes them straight to the part of the product that does it, so moving through the product follows from the to-dos.
5. **Never a dead-end empty state.** "No actions available" must not appear while the product has things the user could do (pending replies, an incomplete listing, no campaigns).
6. **Value from day 1.** The first session shows insight from data that already exists (imported reviews), without waiting for new reviews to arrive.
7. **Custom client reporting is not the dashboard's main job.** It is a secondary feature for Reports / Analytics.

Order of the page (proposed, not yet final): one-line summary of changes since the last visit → to-do list → location health, ranked → current count tiles at the bottom or removed.

Component guidance: `context/components.md`.

## 5. Working rules

- Work from what the PM has said. If something is missing, record it in `context/open-questions.md` rather than guessing.
- Don't invent the stack or architecture. If `context/architecture.md` says TBD, check the codebase and fill it in.
- Analytics: Mixpanel and PostHog are both used. Name the events you rely on (for example `Rv Trial Activated`, `Rv User Upgraded`) and list new events in `context/data-and-metrics.md`.
- **Agents (decided by the PM, 2027-01-01):** use more agents in parallel to get work done faster, wherever the pieces can run independently (for example building one part while others check it). Keep agents off the same file at the same time.
- UAT environment: `https://app-uat-review-main.socialpilot.co/`
- **Icons (decided by the PM, 2026-12-25):** always use Material Design icons (Material Symbols Rounded, outlined; the rating star is filled). Never hand-draw an icon. Exceptions are the product's own icons already in use: sidebar and top nav from Figma "Reviews Sidebar", Quick Request, and the design system's AI icon.
- **Colours and type (decided by the PM, 2026-12-25):** use only the SocialPilot design system's colours and font sizes; don't introduce your own. Token list: the `socialpilot-design` skill at `~/Downloads/Skills/Design System.md` (from Figma "Design System - Web"). Type sizes: 12/16, 14/18, 16/20, 18/22, 24/28, 32/36, 64/68. If a needed value isn't there, ask.
