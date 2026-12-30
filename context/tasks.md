# Tasks

> **2026-12-30 (PM):** older versions moved out of this repo to `~/Downloads/Dashboard-iterations/`. Paths below starting `prototypes/`, `prototype/` or `research/`, and `V2Walkthrough/ai-rec-options.html` (now `card-options/`), are found there.

Update this file whenever work starts, changes status or finishes. Format: `- [ ] Task (owner, date) — note`.

## In progress

- [ ] Refine the UI of `V2Walkthrough/` (PM, 2026-12-30). Copied into the project; refinement not started.

- [ ] Define the first useful action for each [trial dashboard journey](trial-dashboard.md) and the return experience (PM, 2026-12-29).
- [x] Document the new direction and distinguish proposals from decisions (Codex, 2026-12-29).

- [x] Prototype the skipped-onboarding handoff through profile review in V2Walkthrough (Jatin + Codex, 2026-12-30). PM liked the direction. See [walkthrough](trial-dashboard.md).
- [ ] Test whether trial users see profile review as a useful next step toward their goal (proposed, 2026-12-30).

## Earlier work · historical only

All entries below predate the reset. Do not resume them without a new PM decision.

- [ ] Experiment copy `indexv2.html`: "Your next steps" list, one-line growing chat input, search term trends (PM + Claude, 2026-12-26). PM to decide what moves into `index.html`. See dashboard.md, "Experiment copy".
- [ ] Connected trial user's dashboard prototypes in `prototype/` (morning brief, day 1 first look, tasks + Locations overview). PM to pick a direction (Claude, 2026-12-23).
- [ ] Brainstorm a trial dashboard that gives value on day 1 (PM + Claude, 2026-12-14). Main job and principles are set out in dashboard.md.
- [ ] Set up agent context for the project (Claude, 2026-12-14): CLAUDE.md, AGENTS.md, context/.

## Previous backlog
- [ ] Scenario to work on: a business with several review platforms (for example Google, Facebook, TripAdvisor, Trustpilot) (PM, 2026-12-26). See dashboard.md, "Scenario: several review platforms".
- [ ] Rework the story told to trial users on the dashboard (PM, 2026-12-23). See dashboard.md, "PM thoughts for the next round".
- [ ] Let users remove a metric and add one they want to watch (PM, 2026-12-23).
- [ ] Redesign the stat cards so they invite hover or click and can open a mini prompt (PM, 2026-12-23).
- [ ] Align the suggestion pills with the story (PM, 2026-12-23).
- [ ] Show users what their campaigns and automated replies are giving them (PM, 2026-12-23). See dashboard.md, point 5.
- [ ] [Proposed] Multi-location view for "Locations overview".
- [ ] [Proposed] Keep the chat input to one line until focused, so it covers less of the page.
- [ ] [Proposed] "What do you want to do first?" screen for users with no location, replacing the empty "Add location" state (PM + Claude, 2026-12-22). See dashboard.md.
- [ ] [Proposed] Morning brief that ends in actions, plus bulk drafting and approval of review replies (PM + Claude, 2026-12-22). See dashboard.md.
- [ ] [Proposed] Test a "prepared first win": after connecting Google, show drafted replies to unreplied reviews and found listing fixes, with one "Approve all" (PM + Claude, 2026-12-16). Feature flag, half of new trials. See dashboard.md, "Trial journey".
- [ ] [Proposed] Trial-end receipt (what happened in the trial) plus a suggested plan that fits what the user used ($10 / $20 / $30).
- [ ] [Proposed] One question at signup: "What do you want most?" (more reviews / reply to reviews / correct listings) to set the user's path.
- [ ] [Proposed] Weekly brief by email, later WhatsApp, with approve-by-reply.
- [ ] [Proposed] Push one review-request engine on during the trial (QR code, text after a visit, or a connected app) so the first new review arrives within the trial.
- [ ] [Proposed, later] Free scan before signup (listings, unreplied reviews, rivals, AI answers).
- [ ] Pull deeper trial data from Mixpanel / PostHog (see the list in data-and-metrics.md, "Data still to pull").
- [ ] Find out exactly what fires `Rv Trial Activated`.
- [ ] Add the middle funnel steps to the trial funnel in Mixpanel.
- [ ] Define the minimum set of to-dos that every new account gets on day 1.
- [ ] Fill in architecture.md from the codebase.

## On hold
- [ ] Client reporting (for example "5-star reviews replied to last week"). The PM says this is a small job, not the dashboard's main one. Revisit in Reports / Analytics.
- [ ] Connect PostHog as a connector (the plugin is installed; the connector is missing). Until then, use the browser.

## Rejected
_None yet. When something is rejected, add it here with the reason and date._

## Done
- [x] Research page on the agentic story, patterns and references, private: https://claude.ai/artifact/XR645r4Nrj6iPQriMQpKwY (source in `prototypes/research/agentic-dashboard.html`) (Claude, 2026-12-23).
- [x] Draft 1 and draft 2 of the brief built as HTML on localhost (Claude, 2026-12-23).
- [x] Mobbin references for the daily brief and review goal ideas, private: https://claude.ai/artifact/G5ELWVjFeMBGkctV4AH4oD (Claude, 2026-12-23).
- [x] Dashboard reference gallery (AI-native and review/listing products, plus search keywords), private: https://claude.ai/artifact/NFR1WBpP2LNiX4PpnZboR3 (Claude, 2026-12-23).
- [x] Competitor research on Podium, Yext and Birdeye written up in Market Research.md (2026-12-16).
- [x] Three lo-fi dashboard directions drawn (Podium-, Birdeye- and Yext-style) on the canvas "Trial dashboard: three directions": https://claude.ai/artifact/Dhc8n23sdoty7Uquq54uDg (2026-12-16).
- [x] Baseline trial funnel reviewed: 2.27% trial → paid over 12 months, median time to convert 3.2 days (2026-12-14).
- [x] Current UAT dashboard reviewed and its problems written down in dashboard.md (2026-12-14).

- (2026-12-28) Scenario dropdown added to the profile icon. Next: design Auth Skipped, Onboarding Skipped, Reputation Only and Listings Only with the PM.

- [x] Reputation and listings dashboard references for phase 1 (Claude, 2026-12-29): prototypes/research/dashboard-references.html.
- [ ] Phase 1 dashboard draft without AI (cafe owner, GBP opted in): first version built 2026-12-29, waiting for PM feedback.
