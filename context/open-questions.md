# Open questions

When a question is answered, move it to **Answered** with the answer and date, and log any decision that follows in decisions.md.

## Open
- **2026-12-30** Does profile review feel relevant after a default goal about getting reviews? What should take priority when the user explicitly chose review collection?
- **2026-12-30** Which profile fields and opt-in statuses can we verify before Google connection, and how should we calculate completeness?
- **2026-12-29** Can users dismiss the checklist, and where does search remain available?
- **2026-12-29** Which actions require a Google connection? Can an unconnected location provide a valid review link or QR code? Should connection lead the second path or appear at the point of need?
- **2026-12-29** How should we choose the next action when evidence is limited, the business has no reviews, or several issues compete? What should returning and paid users see?

## Earlier questions · historical only
1. What exactly fires `Rv Trial Activated`: clicking the "Reviews + Listings" tab, or starting the trial on purpose? Are many of the 3,221 trials existing SocialPilot customers who were just curious?
2. Are trial users mostly agencies or businesses managing their own locations? This decides what gets built first.
3. What share of trials connect GBP / Facebook, and what do they do next?
4. What did the 73 converters do in their first 3 days that the others didn't?
5. What is the minimum set of to-dos we can produce on day 1 for any account, including at least one that feels like an insight rather than a chore?
6. Should Pending Replies merge into the to-do list or stay a separate panel?
7. Navigation: are to-dos enough to guide users, or is some kind of guide still needed? (PM asked "where's the navigation guide?". Proposed: to-dos are the navigation and a tour is a backup at most. Not decided.)
8. Would anyone miss the current count tiles if they were removed?
9. Do users go to locations after the dashboard to set them up or to understand how they are doing? (Insight 2.) Next step: watch the remaining 16 recordings, or ask PostHog what users do on location pages.
10. Do users use "View all" on Pending Replies (which opens the reviews inbox filtered to unreplied)? The PM has seen it; it did not appear in the 4 recordings watched.
11. Will trial users approve AI-drafted review replies, or edit/ignore them? Cheapest test: drafted replies for half of new trials (feature flag), compare reply rate and upgrades.
12. Will one goal question at signup put people off, and does the goal chosen predict the plan bought?
13. Does a brief outside the app (email, later WhatsApp) bring trial users back and lead to approvals?
14. How many locations does a typical trial user have? With 2-3, approving by hand is fine; with 30 or more, bulk approval is essential and the case for automation is much stronger.
15. How many trials end with no location, and do they return or convert? This decides how much to design for them.
16. Do the four first-job choices (get reviews, reply, fix listing, just looking) match why people sign up?
17. In the live product, is a location created when a user picks their business but skips connecting Google?

18. Which prototype page goes forward: morning brief, day 1 first look, or tasks + Locations overview? Or are they stages of one dashboard?
19. Can the product read the full review history at connect time, group it into themes with counts, pick a quote per theme, and give weekly new-review and reply counts?
20. Can AI drafts really be written "in your voice"? The copy promises it.
21. Do we know listing accuracy on day 1 (for example wrong hours on Bing), and can a trial user fix it? Are the three publisher opt-ins free in the trial?
22. Which review goal do we show: 4.0 (about 75 more 5★) or a first step of 3.85★ (16)?
23. What should "Locations overview" show for more than one location?
24. What is the one story a trial user should get from this page?
25. Which metrics can a user add, which show by default, and is there a limit? Does the choice apply per location or across all?
26. What does hovering or clicking a stat do: a mini prompt with suggested questions, an explanation, or an action? (Hover doesn't exist on touch screens.)
27. Should the suggestion pills follow the story of the page, change with what the user clicks, or both?
28. Can the product measure reply time and reply rate before and after automation, and tell which new reviews came from a campaign? What do we show when a campaign brought none?
29. Is there enough time inside a trial for these benefits to be visible?
- (2026-12-26) Search terms: does our listing analytics already fetch Google's monthly search term data? Should the card say "views", "people" or "searches", and name the months compared? What do low-volume terms show?
- (2026-12-26) "Your next steps": are these three the right steps, and can the product do each one (survey, platform opt-in, website widget)? How are they chosen for other accounts?

## Answered

- **2026-12-29 — What survives the reset?** Design system and icon rules carry forward. Use [the new brief](trial-dashboard.md) independently of earlier dashboard approaches.
_None yet._

- (2026-12-24) Recommended action: what counts as "many recent low reviews" (mock uses 6 of the last 10), and is the proposed priority order right?
- (2026-12-24) Feedback forms: the flow must not send only happy customers to public reviews (Google treats that as review gating). How does the current feedback form route customers?
- (2026-12-25) Can the product calculate an average star rating for reviews that mention a theme? The "Needs your attention" card depends on it. And when does a theme qualify for that card?

- (2026-12-25) The survey recommended action on the trial dashboard: can Reviews + Listings send a survey today, and if so who receives it? Not checked.
- (2026-12-26) Chat: should follow-up questions skip the reasoning steps? Reviews V2 shows steps only before the first response.
- (2026-12-26) On touch screens there is no hover: "Ask AI" is always shown, but how should the mention quotes be reached?
- (2026-12-28) Auth Skipped: without connecting, how many public reviews can we read, and do we get the total count? Can Quick Request be sent? Are listing opt-ins possible? (Google's public Places API returns at most 5 reviews; not checked against what the product uses.)
- (2026-12-28) Reputation Only plan: are search terms and Location Details part of it? (Upsell: answered, none.)
- (2026-12-28) Average reply time: do we store review and reply dates well enough to calculate it, including replies posted outside SocialPilot?
- (2026-12-28) Paid Listings and Bundle: which 4-5 publishers show on the dashboard, and how does the list differ by country (for example India)?
- (2026-12-28) Listings dashboard: does the product have a profile completeness score, a per-publisher activity log and duplicate detection?
- (2026-12-29) Phase 1: what are today's baselines for trial conversion, feature discovery and repeat users, and which events define the last two?
- (2026-12-29) Listing analytics: which Google metrics will we fetch and show, how much history does Google give and with what delay, and what (if anything) comes from publishers other than Google?
- (2026-12-31) **From the PM:** we are not getting listing presence or directory traffic data from LDE today, and it may not be in the SocialPilot–LDE deal. To confirm: does the contract allow a presence check for a business that has not opted in? Until then, can the dashboard show "Missed opportunity", "Listings found" or monthly visits at all? (**Proposed** by Claude: no.)
- (2026-12-31) **From the PM, their understanding of LDE:** it is only a middleman that lets customers opt into publishers through an API; we don't think we get anything else from it. So plan the trial dashboard without presence or traffic data.
