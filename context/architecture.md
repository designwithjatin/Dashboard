# Architecture

> **Mostly TBD.** No code exists in this project folder yet, and the PM hasn't described the stack. The first agent that has access to the codebase should fill this in and log it in changelog.md. Don't guess.

## Known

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
