# Architecture

> **2026-12-30 (PM):** older versions moved out of this repo to `~/Downloads/Dashboard-iterations/`. Paths below starting `prototypes/`, `prototype/` or `research/`, and `V2Walkthrough/ai-rec-options.html` (now `card-options/`), are found there.

> **Mostly TBD.** No code exists in this project folder yet, and the PM hasn't described the stack. The first agent that has access to the codebase should fill this in and log it in changelog.md. Don't guess.

## Known

- Design prototypes (not product code): all earlier iterations are in `prototypes/versions/` (static HTML with inline CSS and JS, no build) + `prototypes/assets/`; the current work is in `V2Walkthrough/` (PM, 2026-12-30). Older research pages are in `prototypes/research/`. The assets folder holds the sidebar and top nav icons from Figma "Reviews Sidebar" and `quick-request.svg`. Serve with `npm run dev` (root `package.json`, added at the PM's request only to start this server; no dependencies), which runs `python3 -m http.server 3000 --bind 127.0.0.1` from the project folder. The desktop app's preview server can't read the Downloads folder, so start it from a shell.
- Design tokens come from the Figma libraries "Design System - Web" (colour variables and the `Border-AI` / `Icon-AI` styles).

- Product: SocialPilot **Reviews + Listings**, a module inside the SocialPilot app (top tabs: "SocialPilot" | "Reviews + Listings").
- UAT environment: `https://app-uat-review-main.socialpilot.co/`
- Layout: icon sidebar on the left; breadcrumb workspace → location → page.
- Sources users can connect: Google Business Profile, Facebook, TripAdvisor (others TBD).
- Analytics: Mixpanel (project "SocialPilot V3") and PostHog.
- A SocialPilot UAT MCP connector exists (posts, drafts, analytics, brand context), so agents may be able to use it.

- Dashboard routes: `/` and `/launchpad` both show the dashboard. Before onboarding is done, both redirect to `/onboarding`. (Seen in PostHog recordings, 2026-12-14.)

## TBD

- Frontend framework, design system and component library
- Repository location and folder structure
- APIs for the dashboard data (reviews, listings, campaigns, feedback)
- How analytics events are fired (Mixpanel / PostHog SDK)
- Feature flags / A/B testing tool for trial experiments
- Build, test and deploy steps

## Hosting (2026-12-30)

Live address (changed 2026-12-31, the old `designwithjatin-dashboard.vercel.app` no longer works): https://reviewsdashboard.vercel.app/

The `main` branch deploys to Vercel (project `designwithjatin-dashboard`). `vercel.json` at the root makes the site serve only `V2Walkthrough/`, with no build step.
