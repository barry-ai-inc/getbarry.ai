# Dashboard coherence review: 20 simulated users

5 December 2026. The dashboard was captured in three states: a brand-new customer, two steps approved, and everything done. That gave 63 page views of text and screenshots. Four independent reviewers then each played five first-time users at Acme Corp, about 2,000 staff. The reviewers saw only the screens: no code, no website, and no explanation of what Barry is. Data Trails had already been taken out of the dashboard navigation when the captures were made.

## Scores

Coherence means "does this feel like one product with one story?", scored out of 10.

| # | Persona | Score | "Barry is…" in their words |
|---|---|---|---|
| 1 | CFO | 5 | Watches staff, estimates what AI could automate, sells agents on top. "That's three products." |
| 2 | COO, shared services | 6 | Watches my teams, builds AI workers for the repetitive steps, people approve exceptions. |
| 3 | CIO | 4 | An endpoint agent plus a SaaS dashboard, plus an AI security product, plus an agent platform that wants into SAP. |
| 4 | Head of People | 4 | Tracks which app every employee is in and ranks them. |
| 5 | AP team manager | 3 | A tool that watched my team and built robots that copy them. |
| 6 | Head of AI CoE | 5 | A process-mining tool that wants to be an agent factory. |
| 7 | ML engineer | 4 | First "RL as a buzzword", later "a simulator of your SaaS apps plus an eval harness". |
| 8 | CISO | 4 | Monitoring on every laptop, with a shadow-AI dashboard. "Different product from the home page." |
| 9 | Customer Service director | 5 | Watches my agents and will replace some of their work. "Nothing tells me what I do on Monday." |
| 10 | DPO | 4 | Employee monitoring software. "I need a DPIA." |
| 11 | CEO | 5 | Watches staff, draws a diagram of the company, "something with AI agents". |
| 12 | Big-4 consultant | 6 | "Four products wearing one logo", but the observe → environment → forecast pipeline is clever. |
| 13 | Procurement | 4 | A subscription plus a usage meter I can't predict. |
| 14 | Ops analyst / admin | 5 | A guided wizard plus side pages that don't connect to it. |
| 15 | Works council | 5 | Individual performance monitoring that trains replacement AI. |
| 16 | AP lead (approver) | 5 | Invoice robots; I approve the odd ones. Crew is the one page written for me. |
| 17 | Service-desk agent | 4 | Watches what I do, copies the best people, gives it to a bot. |
| 18 | Finance-ops lead | 6 | A platform to train and promote finance bots with approvals and guardrails. |
| 19 | Internal auditor | 4 | Process mining plus AI governance; "approvals look real but I can't see the records". |
| 20 | New VP Strategy | 5 | Watches 412 people, maps their work, simulates AI, runs agents. "Three products in one." |

**Average: 4.7 out of 10.** Nobody gave the intended story back, which is:

> Barry learns how work is really done, rebuilds it as safe environments, and trains and tests agents there before they work next to your people.

What users heard instead fell into three readings:
- **Employee monitoring** (8 of 20): HR, the works council, the DPO, frontline staff, the CISO and the AP manager.
- **Several products under one logo** (7): the CFO, CIO, CISO, consultant, VP Strategy, ops analyst and procurement.
- **Process mining that grows into an agent factory** (5).

## What breaks coherence, ranked by how many users hit it

### 1. Numbers that disagree across pages (20 of 20)

| What | Values seen |
|---|---|
| Seats | 430 (plan), 412 (Monitor), "12 shown" on Employees, against a company of about 2,000 |
| Workflows | 131, 133 and 146; apps 21 and 22 |
| AI Security alerts | 3 (sidebar, Home), 6 (overview), 7 (Activity "All") |
| Agents | 2 live (Home, Agents), 3 (Agents tab), 5 crew agents live (Crew), 6 (Crew badge), "6 agents" on the Blueprint graph |
| Processes | "12 analysed" next to an "All 13" filter; "11 / 12 with an environment" |
| Value | €9.27M a year (4,200 h a week) on Blueprint; 1,284 h a month on Home; 308 h a week on Process Intelligence; 149 h a week ≈ 4 FTE on Simulations; 45.6 h on Crew; 54% on Employees |
| Quality | Pass rate 0.91, 88% verified, 88% predicted real, 80% calibrated, 89% automatable |
| Knowledge base | v5 on the Knowledge page, v14 in the Blueprint graph; 10 documents against 48 files |

### 2. Crew and Agents look like two lists of the same thing (14 of 20)

Crew shows Intake, Entry and Chaser, and says each "ships in fin-ops-v3". Agents shows svc-desk-v4, fin-ops-v3 and svc-triage-v1. Crew appears both in the sidebar and as a tab on Agents. Nothing explains how a role relates to an agent. Adding Crew this week made this worse.

### 3. Privacy claims contradict what users see (10 of 20)

The dashboard claims "metadata only" and "pseudonymised at the source". Next to that, users saw:
- a "Show names" toggle on every page;
- "Productivity score 399 / 1000" and "Super user" labels per person;
- "Share with manager" on each security alert;
- alerts quoting "card last-4, addresses";
- a 30-day redacted excerpt.

Blueprint says teams under 5 are grouped, while Employees lists individuals. This one page is why 8 users read Barry as surveillance.

### 4. Two (or three) structures for one product (12 of 20)

- **Steps:** Blueprint → Process Intelligence → RL Environments → Agents & Simulations.
- **Packages:** Intelligence, Analytics, Security, AI Automation, each priced separately.
- **Sidebar sections:** Data & knowledge, Security, AI Automation, Account.

None of the three maps onto the others. Billing shows AI Automation as not bought, yet agents and Crew are live.

### 5. AI Security is a separate product (15 of 20)

It covers people using ChatGPT, Gemini and Lovable, and never mentions Barry's own agents, which have write access to Zendesk and SAP. Home promotes a "company brain over MCP for ChatGPT", while Security flags ChatGPT use as a risk. It's the most polished page, which made the CISO and DPO trust it more than the main story.

### 6. Undefined jargon (17 of 20)

Unexplained terms:
- RL;
- verifiers;
- AOP;
- shadow runs;
- semantic graph (Objective, Intent, Orchestrator, Guardian);
- "entities", used three different ways;
- MCP prompts;
- pass rate as a 0 to 1 ratio, next to percentages;
- the Connect button, with no explanation.

The home headline "rebuilt as a living environment" didn't land with any persona.

### 7. Day one is empty, and the finished state looks unfinished (9 of 20)

For a new customer, three of the four steps and Crew are locked, so the first real content is Security, Knowledge Base and Billing. Several things show up before they should:
- agent events in the feed before any agents exist;
- knowledge base v4 "Live" with no environments;
- process-list environments marked "Live" while the Environments page says "Ready to build".

At the end, "Pilot day 18 of 30 · Ready to roll out" sits next to agents that are already live.

### 8. No action or approval record (6 of 20)

Crew says "every decision is kept with the name of who said yes", but no page shows those decisions. The auditor, DPO, CISO, CIO, finance-ops lead and AP lead all went looking for an approvals or action log, admin roles, an integrations page or a kill switch. Data Trails was the closest thing and is now being removed, so this gap gets bigger.

### 9. Billing does not add up (5 of 20)

- The credit counter goes down as you browse (−1, −3).
- One environment costs 2,000 credits on the price list, but the build button says 8,000.
- "About 92 days at your pace", yet the plan renews in 13 days.
- Building four environments and three agents barely moves the balance.

## Proposed coherence plan

**Phase 1: one story, one set of numbers.** Highest impact, mostly copy and data.

1. **One spine everywhere.** Rebuild the sidebar around the journey: **Observe** (Monitor, live feed, teams) → **Understand** (Blueprint, Process Intelligence, Knowledge) → **Build** (RL environments) → **Run** (agents with their crews, approvals, guardrails). Packages become how you pay for those stages, with the same names and a visible mapping on Billing.
2. **One source for every count.** Compute seats, workflows, apps, alerts, agents and processes from `data.js` rather than typing them into copy. Pick one meaning of "agent". The recommendation is that a crew member (Intake, Entry…) is what people see, and `fin-ops-v3` is the technical bundle it ships in.
3. **One value funnel.** Show the numbers as a chain, labelled on every page, with each stage clearly a smaller number than the one before:
   - observed hours (12,360 a week);
   - AI-ready, from Blueprint (4,200);
   - in analysed processes (308);
   - forecast hours back from agents (149);
   - realised by live crews (45.6 and up).
4. **Merge Crew into Agents.** Make one Agents page that opens on the crew view (roles, approvals, report), with the model and simulation detail one level down. Remove the duplicate tab and the sidebar item.

**Phase 2: trust.**

5. **Rework Employees into Teams.** Show team aggregates by default, remove the productivity score and per-person ranking, and put "Show names" behind an admin role that is logged. Make security alerts team-level, with no "Share with manager".
6. **One privacy panel,** linked from every page. It should cover what Monitor collects and never collects, retention, who can see names, and where the data is hosted. Make the alert text consistent with it.
7. **Approvals and activity.** Add a lightweight approvals log under Run: who approved what, and when. Add Barry's own agents to AI Security as AI actors, so governance covers both people and agents.

**Phase 3: polish.**

8. **Make day one feel useful.** Show a preview, with sample data, of what each locked step will produce. Remove early leaks such as agent events before agents exist.
9. **Plain language.** Use percentages everywhere, one-line tooltips for RL, verifier, AOP and shadow run, and a Home headline that says what Barry does.
10. **Fix billing.** No credits spent on page views, build costs that match the price list, an end date that matches renewal, and pilot status settled one way.
