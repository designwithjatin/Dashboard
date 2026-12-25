# Architecture

> **Mostly TBD.** No code exists in this project folder yet, and the PM hasn't described the stack. The first agent that has access to the codebase should fill this in and log it in changelog.md. Don't guess.

## Known

- Design prototype (not product code): `prototype/index.html`, `first-look.html`, `performance.html`, `v1.html`, `first-visit.html` (static HTML with inline CSS and JS, no build) + `prototype/assets/` (sidebar and top nav icons from Figma "Reviews Sidebar"; `quick-request.svg`). Serve with `npm run dev` (root `package.json`, added at the PM's request only to start this server; no dependencies), which runs `python3 -m http.server 4321 --bind 127.0.0.1 --directory prototype` from the project folder. The desktop app's preview server can't read the Downloads folder, so start it from a shell.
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
