<!-- BEGIN:nextjs-agent-rules -->

# AGENTS.md

## Project

SelfStart is a SaaS platform for solo entrepreneurs in Ireland starting and running a compliant business.

## Target user

Irish freelancers, sole traders, first-time founders, and people unsure whether to register as a sole trader or limited company.

## Product principle

SelfStart must reduce confusion. The UI should feel calm, simple, and step-by-step.

## Design direction

Use a high-converting SaaS landing page style:

- clean
- minimal
- spacious
- trustworthy
- modern
- inspired by Linear, Stripe, Notion

## Tech stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- React components
- Mobile-first responsive design

## Coding rules

- Feature-Sliced Design (FSD)
- Use reusable components.
- Keep components small and readable.
- Prefer simple layouts over clever abstractions.
- Do not add backend, auth, database, payments, or AI integration in Stage 1.
- Do not add fake metrics.
- Do not use stock-photo testimonials.
- Do not use generic SaaS copy.

Follow:

- Separation of concerns
- SRP for components
- Separate API logic from UI (use services/hooks)
- modern patterns.

Avoid:
large components (over 200–300 lines)
mixing business logic and UI
duplicated logic

## CTA rule

Primary CTA must always be:
“Get my setup plan”

Final CTA may be:
“Get my Irish setup plan”

Do not use:

- Start setup check
- Start my setup check
- Submit
- Learn more

## Accessibility

- One h1 only.
- Use semantic HTML.
- Buttons must be keyboard accessible.
- Text must have strong contrast.
- Minimum body font size: 16px.
- Minimum small text size: 13px.

## Verification

Before finishing:

- run lint
- run typecheck if available
- run build
- fix all errors
- summarize changed files
<!-- END:nextjs-agent-rules -->
