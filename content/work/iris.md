<!-- Case study content for /work/iris. Not rendered yet (UI pass pending). Source: Rodelo's IRIS agent, 2026-12-06. The Dec 2026 credential-attack story is intentionally excluded (Rodelo, 2026-12-06). -->

# IRIS: the operating platform for a Philippine ISP

**An ISP's operating system, with AI agents its staff use every day.**

| | |
|---|---|
| **Role** | Principal Software Architect, Imperial Network. Architect and technical lead of IRIS. |
| **Team (by role)** | Me, a full-stack developer reporting to me, a second developer (fiber and device management), a NOC developer, a systems maintainer who runs QA passes, and the network engineering team. |
| **Timeline** | February 2026 to now (December 2026). |
| **Status** | Live in production. Used daily by billing, support, NOC, finance, sales and warehouse staff. |

---

## At a glance

| | |
|---|---|
| **9** | branches running on IRIS |
| **30k+** | subscribers across all branches, with the last branches onboarding by January 2027 |
| **160k+** | invoices issued from IRIS |
| **42k+** | support tickets, almost all from Facebook Messenger |
| **850+** | merged pull requests (6,500+ commits) |
| **198** | data models, **280** database migrations |
| **6** | role-based AI agents, about **20** staff talking to them in team chat |

---

## The problem

Before IRIS, Imperial Network ran on UISP/UCRM, Ubiquiti's network and billing suite, plus side tools: a separate payment portal, a kanban board for B2B sales, and spreadsheets.

What hurt:

- **Locked to one vendor.** UISP manages Ubiquiti gear well. Imperial's network runs on MikroTik routers, which UISP cannot manage.
- **Hard to change.** Billing rules, the customer portal and reports could not be shaped to how a Philippine ISP actually bills and collects.
- **Work lived in too many places.** Billing, support, sales, finance and network checks each had their own tool, so nothing was connected to the customer.
- **Off-the-shelf options did not fit.** Commercial ISP suites were priced per subscriber at a level that did not make sense at 10k+ customers. Open-source options were either too small, too narrow (network only), or poorly documented.

Why build in-house: full control of the data, no per-subscriber license, and a platform shaped around the company's own operations. The company also wanted AI help that could read real customer and network data, which none of the boxed products offered.

---

## What I built

Live in production:

- **Billing and collections.** Recurring invoices on each customer's own billing date, statements, online payments, payment-by-account-number pay page, reminders, and automatic suspend and reconnect.
- **Branch-by-branch migration off UISP.** A sync and cutover path that moved branches one at a time, with dry runs and parity checks before each switch.
- **Support desk with Messenger built in.** Customer Messenger chats become tickets. Staff reply from IRIS, and each ticket shows the customer's line status, billing and any known outage.
- **Network actions on MikroTik.** Suspend, reconnect and live PPPoE session checks through each router's REST API, plus User Manager for the largest branch.
- **B2B sales pipeline.** Accounts, deals, stages and a board view that replaced the old kanban board.
- **Finance, procurement and inventory.** Expense filing with an approval matrix, purchase orders, supplier invoices, and warehouse stock.
- **Role-based access and multi-branch data isolation.** Every page and action checks the role's permission and the active branch.

In progress or limited:

- **HR and payroll:** live for HR staff; payroll cut-off runs not switched on yet.
- **Fiber and device management (OLT, TR-069):** partly live, built mainly by a teammate.

---

## The AI layer

### Role-based agents in team chat
- Six AI agents run in the company's Mattermost: technical help desk, NOC, field operations, sales, marketing, and a developer agent.
- **Credit:** I designed the agent setup. The agent gateway and its tools are built and run by the full-stack developer on my team. I built the IRIS side the agents read from (below), and I integrate the two.
- **Usage:** about 20 staff have had a conversation with an agent; 17 in the last 30 days. The help desk agent posted about 490 replies in the last 30 days, the NOC agent about 220.

### The IRIS agent API (built by me)
- 18 read-only endpoints: customers, tickets, billing, network, live sessions, outages, deals, accounts, plans.
- **Scoped keys.** Each key carries a role, a list of scopes (10 exist), a branch limit or "all branches", and an expiry date. Keys are stored only as a hash.
- **Two gates on every call.** The key must hold the scope, and the key's role must be allowed to view that section. A missing scope returns 403, even when the role could see the data.
- **Read-only, no shell.** The API has no write endpoints. Agents never touch the database directly.
- **Tested:** in-scope calls return 200, out-of-scope calls 403, revoked or expired keys 401.

### Agent HQ (built by me)
- An "AI Chat" page inside IRIS: a 3D office where each agent sits at a desk, shows its status, and can be chatted with. There is also an "Ask Cicero" panel on each customer page.
- IRIS talks to the agents over a private network. The agent keys stay on the server and never reach the browser.
- Status: switched on for Super Admins only while the company reviews it. 4 people have used it so far.

### Messenger AI auto-reply
- An AI assistant that answers customers on Messenger, using their account and line status, and hands off to staff when it should. Built by the full-stack developer on my team.
- **Status:** in final testing, releasing to customers in January 2027.

### Evaluation
- A practice screen lets staff test the Messenger AI and save test cases. A formal eval suite built from those cases gates the January release; there is no published score yet.

---

## Architecture

**Stack:** Next.js 16, React 19, TypeScript, Prisma 7, PostgreSQL, Redis, BullMQ, Docker Compose, Tailwind CSS with shadcn/ui. Self-hosted on a company server.

```
                       +-------------------- company server (Docker) --------------------+
 Staff (browser) ----->|  IRIS app (Next.js) ----> PostgreSQL                           |
 Subscribers --------->|      |   ^                                                     |
 Facebook Messenger -->|      v   | read-only agent API      Mattermost (team chat)     |
                       |  Worker (BullMQ) ---> Redis              |                     |
                       |      |   |                               v                     |
                       |      |   +--- private network ---- Agents container ----------+--> LLM provider
                       +------|-------------------------------------------------------+
                              +--> MikroTik routers (REST)
                              +--> UISP / UCRM (sync during migration)
                              +--> Payment gateway (checkout + webhooks)
```

See `/iris/08-architecture.png` for the drawn version.

---

## Engineering practice

- **Releases:** small pull requests, a CI gate (type check and production build), and a written deploy runbook. Every release takes a database backup first, and runs outside the billing and sync windows.
- **Health checks that mean something:** a deploy is only "up" when an endpoint that needs the database answers, not just the login page.
- **No staging server, so test like one:** local runs on seed data, risky changes ship behind feature flags that default to off, and data migrations are rehearsed on a restored copy of the production backup first.
- **Backups:** nightly verified database backups kept for two weeks, plus copies pulled off the server.
- **Monitoring:** server and container resource monitoring, and an hourly watch job that posts anything unusual to a private team channel.
- **Security, by principle:** two-factor login required for privileged roles, permissions per section and action, branch data isolation, least-privilege keys for machines, secrets never in the repo, database and internal services never exposed to the internet, a default-deny firewall, and automatic OS security updates.
- **AI-assisted engineering:** I build with AI coding agents running in parallel work lanes. I write the specs, review each change before it merges, and run every production deploy.

---

## Hard problems

### 1. The first branch off UISP created duplicate invoices
- **Problem:** the first branch moved to IRIS (about 760 customers) still had its old invoices imported from UISP.
- **What broke:** IRIS billed months that UISP had already billed, with slightly different dates. About 600 duplicate invoices appeared.
- **Fix:** I stopped the planned re-import and diagnosed it on production data first. There were three causes, not one: the duplicate check could not see imported invoices, a branch switch silently overrode the global "automation off" switch, and only then the bad data. Re-importing would have brought the duplicates straight back. The team then anchored migrated subscriptions on the old system's billing cycle, and the duplicates were cleaned up until no extra balance was left open.

### 2. Connecting AI agents to IRIS without opening a hole
- **Problem:** the agent gateway ran in its own container and network. IRIS could not reach it, and the obvious fix was to expose it publicly.
- **What broke:** the help desk agent's default toolset on a new channel would have included file and terminal tools, plus a tool that sends staff messages. Later, joining the app to a second network made it listen on the wrong address, and the site was down for about 4 minutes during a release.
- **Fix:** a private Docker network that only the IRIS app and the agents join, with no route to the internet and no access to the database. Agent keys stay server-side. The agents' toolset was pinned and messaging tools are refused on IRIS chats. The app now listens on every interface, and the reason is written next to that setting.

### 3. Agents told staff that online customers were offline
- **Problem:** staff asked the agents why two customers were down.
- **What broke:** the agents read a "last seen" field, which only updates when staff run a check, as live status. They reported the customers offline for 5 days. A live router check showed both online.
- **Fix:** a separate `network:live` scope that reads the real PPPoE session from the router, with clear "unknown" answers when a router cannot be reached. Only the help desk and NOC keys hold it.

### 4. Switching the largest branch's billing off UISP
- **Problem:** the biggest branch had over 10k customer records, billed in UISP while IRIS ran alongside it.
- **What broke:** the first parity check between the two systems failed 7 of 8 checks.
- **Fix:** a cleanup plan agreed with finance, repeat dry runs on restored backups, a go/no-go checklist, and a weekend switch. The first IRIS bill run for the branch matched the simulation exactly.

---

## Results

- **9 branches** now run on IRIS. The largest switched its billing off UISP on 22 November 2026.
- **The old UISP customer portal is closed.** Customers are sent to the IRIS pay page.
- **Support moved into one place:** 175k+ customer Messenger messages and 113k+ staff replies handled inside IRIS since June 2026.
- **AI is in daily use** by about 17 staff in the last 30 days.
- **Time saved, collection rate change, uptime:** [UNVERIFIED]. Not measured yet.

---

## What's next

- Release the Messenger AI to customers in January 2027, gated by an eval set built from anonymised real conversations.
- Give the agents live network data for every branch, and add actions behind human approval.

---

## Screenshots

All screenshots come from a local development copy with made-up seed data. Names, contact details, account numbers and amounts tied to a customer are masked.

1. `/iris/01-dashboard.png`: operations dashboard
2. `/iris/02-client-detail.png`: customer profile
3. `/iris/03-invoice.png`: invoice
4. `/iris/04-deal-pipeline.png`: B2B deal pipeline board (fictional demo deals)
5. `/iris/05-tickets.png`: support ticket queue
6. `/iris/06-ticket-detail.png`: ticket with line check, outage notice and billing
7. `/iris/07-agent-hq.png`: Agent HQ
8. `/iris/08-architecture.png`: architecture diagram
