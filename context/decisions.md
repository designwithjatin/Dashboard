# Decisions log

Add new entries at the top. Format: date, decision, who decided, why. Record reversals here too; don't delete old entries.

## 2026-12-25: the recommended action is the weekend survey
- **Decided by:** PM
- **Decision:** keep the survey action with "Preview survey" on `index.html`. Later the same day the PM asked for clearer wording and removed "Not now".
- **Replaces:** the "add a line to your description" version (still option E in the card options artifact).
- **Not settled:** whether the product can send surveys (open-questions.md). The two questions in the preview are Proposed samples.

## 2026-12-25: wow-icons.html is the main version for now
- **Decided by:** PM
- **Decision:** keep `prototype/wow-icons.html` as the main page; all other versions move to `prototype/versions/`. Later the same day it was renamed to `prototype/index.html`, so there is one file. The PM then moved it to the project root.
- **Changes:** `wow.html` was to be kept as it was; it is still unchanged in content, only moved.

## 2026-12-25: Recommended action card is one row (option A)
- **Decided by:** PM
- **Decision:** on `wow-icons.html`, the card is one row: icon, one clear instruction, "Not now", then a white outlined pill.
- **Why:** two lines were not needed; say plainly what to do.

## 2026-12-25: Recommended action is a pill, not a primary button
- **Decided by:** PM
- **Decision:** on `wow-icons.html`, "Update description" is a pill; "Not now" stays black text.
- **Reverses:** the primary button entry below, same day.

## 2026-12-25: Recommended action uses a primary button
- **Decided by:** PM
- **Decision:** on `wow-icons.html`, "Update description" is the design system's primary (solid) button; "Not now" is black text beside it.
- **Reverses:** "link actions, not filled buttons" for this action only. Other actions are unchanged.

## 2026-12-25: Design system colours and font sizes only
- **Decided by:** PM
- **Decision:** prototypes use the SocialPilot design system's colours and type sizes; nothing invented. Applied to `prototype/wow-icons.html`; other pages not updated.
- **Reverses:** the darker green and amber used for the side notes on wow-icons.html.

## 2026-12-25: Always use Material icons
- **Decided by:** PM
- **Decision:** icons come from Material Design. Recorded as a working rule in AGENTS.md §5.
- **Why:** not stated by the PM.

## 2026-12-23: Tasks move to the bottom (perspective shift)
- **Decided by:** PM
- **Decision:** show what is happening first (locations overview, what customers keep mentioning) and put the tasks below it, above the chat. Applied to `first-visit.html`.
- **Reverses:** "tasks first, overview below" (entry below), and it differs from "Actions before metrics" in AGENTS.md §4, which has not been edited.
- **Not final:** "can be at the bottom"; the other prototype pages are unchanged.

## 2026-12-23: Locations overview below the tasks (prototype direction being tried)
- **Decided by:** PM
- **Decision:** try Square's approach: priority tasks on top, then an overview below, with the AI chat that is already there. The section is headed "Locations overview" and has three cards: new reviews this week, replies this week, overall rating. No graphs in them. Below: "What customers love" and "What needs attention", without progress bars.
- **Reverses:** the 3.8 rating card parked earlier the same day; the rating is back as "Overall rating".
- **Not final:** which of the three prototype pages goes forward is still open.

## 2026-12-23: Look of the brief (draft 2 refinements)
- **Decided by:** PM
- **Decision:**
  - Greet by name ("Hey Sarah,", sample name) with the insight as one sentence in secondary text. No highlight, no "AI Suggestions" label.
  - Actions are stacked vertically as separate white cards with a `#f2f2f2` border. Only the icon container has a subtle background; icons use `icon/secondary`; one consistent icon size; reuse product icons (Quick Request has its own).
  - AI icon is the filled one supplied by the PM, in the `Icon-AI` gradient.
  - The input floats, outlined in the design system's `Border-AI` colour at reduced opacity, with suggestion chips below it.
- **Reverses:** "one container headed AI Suggestions" (now separate cards, no heading), and "no gradients" for two places only: the input border and the AI icon.

## 2026-12-23: Blue is for actions only; no drop shadow on cards
- **Decided by:** PM
- **Decision:** reserve blue for CTAs (links and buttons), and don't use drop shadows on cards.

## 2026-12-23: Draft 2 — minimal brief under the greeting, then an LLM-style chat
- **Decided by:** PM
- **Decision:** start again from scratch and keep draft 1 aside. The brief sits right below the greeting, kept minimal (less descriptive than the reference mockup), followed by a chat experience like any LLM.

## 2026-12-23: Home opens with a greeting and a large chat box; no gradients
- **Decided by:** PM
- **Decision:** show the intro and chat box like Productboard's home (two-line greeting, large input, starting cards below). No gradients.

## 2026-12-23: AI Suggestions sit in one container; rating card parked
- **Decided by:** PM
- **Decision:** all suggestions live in a single container (reference: Yext Action Center review card), headed "AI Suggestions" with no description. The 3.8 rating card is removed for now, to be revisited later.

## 2026-12-23: First dashboard draft is a new design inside the existing shell
- **Decided by:** PM
- **Decision:** draft the "morning brief" first, shown so it feels like AI suggestions. Build it as HTML on localhost. Reuse only the product's sidebar and top nav; use our design language, not the existing page designs.
- **Also decided:** AI chat should work like an LLM product (one conversation in the main area), not a chatbot at the side.

## 2026-12-23: A metric must earn its place and be interactive
- **Decided by:** PM
- **Decision:** no metrics that sit at the top and do nothing. A metric is shown only with a very good reason, and it must be interactive.
- **Why:** generic dashboards open with numbers that lead nowhere.

## 2026-12-22: Don't guess the user's business
- **Decided by:** PM
- **Decision:** for users with no location, don't infer their business from sign-up details and ask "Is this you?".
- **Why:** "guess work is not the right way."

## 2026-12-15: AI acts only on the user's intent; nothing changes without approval
- **Decided by:** PM
- **Decision:** an AI layer may prepare work (draft replies, find listing fixes, set up campaigns) but must not change anything on its own. Changes happen only after the user approves. Automations run only when the user turns them on; no default-on actions.
- **Why:** "we cannot take away user control and freedom." It also sets us apart from competitors whose users complain about lock-in and lack of control.

## 2026-12-15: Features are not a checklist; users come for different jobs
- **Decided by:** PM
- **Decision:** trial users don't need to use every feature. Some come for one job only (for example listings only). The trial should help each user with the job they came for, not push a full checklist.
- **Why:** having features (listing publishers, feedback forms, custom reports, QR codes, Twilio/WhatsApp, campaigns, widget, quick review request, auto-replies) doesn't mean every user needs all of them.

## 2026-12-14: Specific client reporting is not the dashboard's main job
- **Decided by:** PM
- **Decision:** reporting needs like "how many 5-star reviews I replied to last week" are a small job for the dashboard. The dashboard's main job lies elsewhere.
- **Why:** the dashboard has to help a trial user understand what's happening and what to do. Reporting is secondary and belongs in Reports / Analytics.

## 2026-12-14: The dashboard's main job is understanding + action + guidance
- **Decided by:** PM
- **Decision:** the dashboard must help users (1) understand what is happening with their locations, (2) know their to-dos after connecting GBP and Facebook, and (3) find their way around the product.
- **Why:** trial users get no value from a dashboard that is only a set of metrics, and conversion is very low (2.27%).

## 2026-12-26: Keep "mentions" and "Recommended action" as separate cards, for now

- **Decided by:** PM ("for now let's just keep this version", with a screenshot of the current `index.html`).
- **Decision:** the dashboard stays as it is: "What customers keep mentioning" and the "Recommended action" card (survey) remain separate. None of the combined options (A to H, or `action-in-mentions.html`) goes on the dashboard for now.
- **Why:** not stated.

## 2026-12-26: Prototypes keep Source Sans 3

- **Decided by:** PM ("Keep Source Sans 3").
- **Decision:** the dashboard prototypes stay on Source Sans 3, although the design system names Source Sans Pro. Sizes and line heights still follow the design system scale.
- **Why:** not stated. (Source Sans 3 is the newer release of Source Sans Pro.)

## 2026-12-26: The recommended action is a link inside the sentence

- **Decided by:** PM ("that sentence itself can be the cta").
- **Decision:** no separate button on the recommended action card. The action is a blue underlined link within the sentence.
- **Why:** the PM did not want a separate CTA.

## 2026-12-26: "Ask AI" on hover is how cards offer help

- **Decided by:** PM.
- **Decision:** the search and mention cards offer "Ask AI" on hover, like the metrics, styled as a black underlined link. The "Add them to my description" link is gone.
- **Why:** follows from having two different link styles on the page.
