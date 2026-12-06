<!-- Case study content for /work/limitless-os. Not rendered yet (UI pass pending). No client names by rule. -->

# Limitless OS

### Header

- **Title:** Limitless OS
- **One-liner:** The operating system for a creator-led media agency. Humans create, AI coordinates.
- **Role:** Lead engineer
- **Team:** 2 engineers, a PM, and the founder as product owner
- **Timeline:** May 2026 to present
- **Status:** Live in production, used by the agency team and its clients every day

### At a glance (stat row)

- **150** production releases since first deploy (2026-05-25)
- **1,672** merged pull requests
- **16,077** automated tests
- **107** data models, **239** migrations
- **34** tools exposed to AI apps over MCP
- **19** team members and **10** client brands on the platform

### The problem

A content agency producing video and social content for creators ran on a pile of disconnected tools: a task tracker for status, Google Docs for scripts, Slack for approvals, a separate video review tool, and per-client AI notes scattered across chats. Every handoff lost context. A scriptwriter could not see the researcher's notes, an editor could not see why the client asked for a change, and nobody had one screen that answered "what do I need to do right now, across all my clients?"

### What we built

One app where content moves through a single pipeline and every piece carries its full history.

- **Content pipeline:** idea to published post across four stages (Development, Production, Finalization, Scheduling), on List, Kanban, Table, Calendar and Timeline views.
- **Client portal (web + mobile PWA):** clients approve scripts and edits round by round, watch videos, and chat with the team. Each client only sees their own world.
- **Video review:** built on Mux, with review inside the app.
- **Social scheduling and publishing:** posts scheduled and published from the app, with analytics coming back in.
- **Client Playbooks:** a per-client "brain" holding voice, rules and learnings, so the AI and the team write in the client's voice.
- **Per-person permissions:** owners decide exactly what each person can do, replacing fixed roles.

### My role

- Turned the founder's clickable prototype into a real product: Postgres, Prisma, Google sign-in, role-based access and multi-tenancy, keeping his design intact.
- Own the infrastructure: first production deploy on a VPS (2026-05-25), then a cutover to Vercel + Supabase (2026-07-11), plus a separate QA environment.
- Built and run the release pipeline (see below) and ship production releases.
- Built the AI Intelligence Layer and the MCP connector.
- Led the per-person permissions rebuild.
- Run the team's AI-assisted engineering workflow: an orchestrator agent that plans and splits work, and worker agents that build each ticket in its own branch, with me reviewing and releasing.

### The AI layer

**Intelligence Layer (in-app AI)**
- **Ask assistant:** team members ask questions about a client's content and get answers grounded in that client's data, with sources shown.
- **Editorial insight, content briefs and handoff summaries:** AI drafts the context the next person in the pipeline needs.
- **Studio writing panel:** co-write scripts and posts in the client's voice.
- Models go through OpenRouter, from an allowlist with a default per feature and optional per-workspace overrides, so we can swap models without code changes.
- Every AI call has a **budget** and an **audit log**.
- An eval gate runs in the nightly CI.

**MCP connector: the AI app works inside the product**
- Team members add Limitless OS to Claude (and other MCP-capable AI apps) with one address.
- Sign-in uses the app's own **OAuth 2.1 server**: you log in with your Limitless account and click Allow. No passwords or API keys get copied anywhere.
- The AI only sees what that person can see. Permissions are enforced on every call.
- **34 tools:** read a client's cards (stage, people, dates, platforms, script and post text), and read and update the client Playbooks.
- Live in production: 10 connections from 4 people, and every AI-made change so far came through Claude.

Why it matters: the team does not have to come to a new AI feature. The AI they already use comes to the data, safely.

### Engineering practice

- **Every pull request:** schema validation, lint and typecheck.
- **Every night:** the full test suite, a migration and drift check, the AI eval gate, a production build and an end-to-end smoke test. A failed night posts to Slack.
- **Every release:** a dry run first, then gates: a green nightly must cover the release, the production migration ledger must match, then a fast-forward from dev to prod, a version tag, and a health check confirming the new version is live.
- At most one release a day, a separate QA environment with its own database, Sentry for errors, uptime monitoring.

### Hard problems

1. **The migration that lied.** A release ran migrations from a stale checkout. The tool reported "all applied" while skipping the new ones, and production broke. Fix: before every release, a gate compares production's migration ledger against the release by name.
2. **Permissions that silently said no.** The database stored role names with underscores, the app used hyphens, so permission checks quietly denied people. Fix: one mapper at every point where data is read, so the two forms can never meet.
3. **One hand query took down writes.** A read-only setting from a manual query on the shared connection pooler leaked into the app's pool, and app writes failed for an hour. Twice. Fix: a separate read-only database role, so a hand query can never change the app's connection again.
4. **Replacing roles without anyone gaining or losing access.** Moving the whole app from fixed roles to per-person permissions, a parity test pins every single action, so the switch could not quietly change what anyone could do.

### What's next

- Fill the eval set and publish a quality score for the Ask assistant.
- Verify the connector in more AI apps beyond Claude.
