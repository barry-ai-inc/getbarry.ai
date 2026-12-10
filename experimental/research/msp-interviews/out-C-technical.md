# Barry through the MSP channel: technical and security personas

Simulated interviews. Material reviewed: the four marketing pages, the full dashboard text in all three states (new, halfway, complete), and 11 screenshots (1-new home; 3-complete home, security, security tools, employees, billing, crew, forecast, svc-desk-v4 agent; 2-halfway blueprint graph and the employee data tab for a process).

---

## 1. Marco, CTO, 150-person MSP (NinjaOne + HaloPSA, ~20,000 endpoints, 200 tenants)

**First take.** "Barry is a process-mining agent we'd push to every laptop so the client gets told what to automate. After that it builds the agents too, if they pay five grand a month."

**Walkthrough.** I'd show a client **Home** (the four steps make sense), **Process Intelligence** and **AI security**. I'd hide the **Blueprint semantic graph** ("Orchestrator", "Guardian", "11 entities") and the **Data Feed**, which is just a stream of `EMP-C07 matched invoice to PO`. Three things confused me. First, the org switcher: "Acme Corp ⌄" has a chevron, so there are other tenants somewhere, but I never saw a partner view. Second, the credit counter went from 16,815 to 16,795 while I clicked around, with a "−1" flashing on page loads. Am I paying 10 cents every time a tech opens a page? Third, Monitor health lives on **Employees**, as "9 / 12 on v2.4.1 · 3 update due · 1 paused", right next to a productivity score. That's the wrong page and the wrong scale. I need it for 20,000 devices, not 12.

**Resale pitch.** I can't write one yet. I'd be pitching an agent I can't deploy, version or remove at scale.

**Objections.** *SMB (20–80 seats):* "Another agent on my laptop? What does it slow down?" *Clients running SentinelOne or Defender:* "Our EDR flagged an unsigned process reading window titles." *Mid-market IT:* "Who owns the uninstall when we leave you?"

**Missing for us.** A signed MSI/PKG with a tenant key and silent switches, plus a NinjaOne script template and an Intune package. Published CPU, RAM and network footprint. Fleet health across tenants (versions, last check-in, paused) with an alert when a sensor stops reporting. A real multi-tenant partner console with per-tenant isolation and SSO for my techs. HaloPSA recurring-invoice sync by tenant and seat count.

**Land and expand.** Lead with Security on our top 30 tenants. Add Intelligence where a QBR shows real process pain.

**Commercials.** The tier cliffs kill it. A 50-seat client pays $500 and a 51-seat client pays $1,250. My average tenant has 100 seats, so that's $12.50 a seat for Intelligence and $21.50 with Security, against an all-in managed seat price of about €110. I need a per-seat wholesale price: around $4 for Monitor plus Security, which I'd sell at €8–9, with 25% margin on anything at list. Credits: I can't put "about 91 days at your pace" on a fixed monthly HaloPSA invoice. Pool them at partner level or bury them in the seat price.

**Scores.** Coherence 4 · Resale-ability 3 · **Maybe.** I flip to yes with a per-seat SKU, an RMM-deployable signed agent and a partner console.

**Top 3 fixes.**
1. A partner console with tenant provisioning and Monitor fleet health across all tenants.
2. Per-seat wholesale pricing with no 50/250 cliffs, plus HaloPSA sync.
3. Stop showing credits ticking down on navigation, and say plainly what burns them.

---

## 2. Priya, Head of SOC, MSSP selling MDR

**First take.** "Barry is a shadow-AI and DLP sensor bolted onto a process-mining consultancy. Only one of those halves is mine."

**Walkthrough.** I'd show **AI security** and nothing else. "Unapproved sessions grew 4× in eight weeks, from 210 to 792" is a slide I'd put in front of a CFO tomorrow. The **AI tools** table (ChatGPT personal, 37 people, 520 sessions/wk) and the "Lovable app can read the whole company Google Drive" alert are genuinely good. I'd hide **Employees**, **Crew** and the **Forecast**, because none of them are my problem. What confused me: the sidebar badge says **3**, the overview says "OPEN ALERTS 6" and the activity tab says "All 7". In a SOC that is a defect, not a rounding error. I also want to know where detection actually happens. The page says "Never stores: prompt text", but it also says it caught "card last-4, addresses" pasted into ChatGPT and "A Datadog API key appeared in a Cursor chat prompt". So something is inspecting content on the endpoint. Tell me exactly what.

**Resale pitch.** "In 30 days we'll show you every AI tool your people use, which accounts they use it from, which apps hold access to your Drive, and every script that sends company data out. Then we'll alert on it 24/7 as part of your MDR."

**Objections.** *Microsoft E5 shops:* "Defender for Cloud Apps and Purview already do this." *Netskope or Zscaler clients:* "Our SSE sees this traffic." *SMB:* "We're not paying for two agents."

**Missing for us.** SIEM export (Sentinel connector, syslog/CEF, webhook), an alert API, MITRE or CIS mapping, and response actions such as revoking an OAuth grant or blocking a tool. "Start investigation" and "Share with manager" are HR workflows, not SOC workflows. I'd also need tenant-level alert routing to my analysts.

**Land and expand.** Security on its own, sold as a 30-day "AI exposure assessment", then folded into MDR. I'll never upsell RL environments.

**Commercials.** Security only comes on top of Intelligence, so 50 seats cost $850 a month, or $17 a seat. That is more than my whole MDR seat. Shadow-AI visibility is worth $3–5 a seat wholesale to me. Credits are irrelevant to security, so keep them out of my SKU.

**Scores.** Coherence 3 · Resale-ability 5 (Security alone: 7) · **Maybe.** I flip with a standalone Security SKU, a Sentinel connector and consistent alert counts.

**Top 3 fixes.**
1. Sell Security without Intelligence, priced per seat.
2. SIEM/webhook export and response actions.
3. One alert count everywhere, and a precise statement of what content is inspected and kept.

---

## 3. Dave, Service Delivery / NOC Manager

**First take.** "Barry watches laptops for a month, then puts AI agents with write access into the client's Zendesk and SAP. My question is who gets the call when one of them goes wrong."

**Walkthrough.** I'd show the **Crew** page. "Entry wants to post 3 invoices · Variance above 2% · Approve / Send back" is the clearest screen in the product. I'd hide the **Blueprint**, which has ten KPIs and "Confidence 87%" that I can't explain at a QBR. What confused me: **Crew** says "5 crew agents live in Acme Corp", **Agents** says "2 agents live", and the Agents tab counts 3. Billing shows AI Automation *not* switched on, yet agents are live. In the brand-new state, the Data Feed already shows "Agent · svc-desk-v4 refund held for human checkpoint" before any agent exists. Then there's "Auto top-up off: Turn it on so Barry never stops when credits run out." **Stops what?** If an agent halts mid-invoice-run at 3am because the balance hit zero, that's a P1 on my desk.

**Resale pitch.** I'd sell the outcome but not the operation: "We'll find the 3 processes eating your team's week and show you what an agent would save before you spend anything." Past that point I don't know who runs it.

**Objections.** *Employees (via tickets):* "Is IT spying on me?" Budget 1–2 tickets per 10 seats in week one. *Client ops leads:* "Who approves when the AP specialist is on holiday?" *Finance:* "Why did the bill jump?" (credits).

**Missing for us.** A RACI saying what Barry supports, what the MSP supports and what the client owns. Agent and sensor alerts sent into HaloPSA as tickets. Status page, support SLA and an escalation path to Barry tier 2. A kill switch per agent. An onboarding checklist with realistic effort hours. Uploading SLA handbooks and marking "EMP-A41's way" is client business work, not tech work. Approval queues should be routable to a named client role, not to "You".

**Land and expand.** Intelligence pilot only. I'd only take agents on once there's a support contract with Barry behind me.

**Commercials.** A fixed per-seat price I can put in a contract. Credits make my service desk the complaints desk for a meter I don't control. I'd want a monthly cap per tenant that I set and the client can't override.

**Scores.** Coherence 4 · Resale-ability 3 · **No (for now).** It flips with a RACI, PSA alerting, a Barry support SLA and a guarantee that running agents never stop on zero credits.

**Top 3 fixes.**
1. Agent and Monitor alerts as PSA tickets, plus a per-agent kill switch.
2. Merge Crew into Agents and reconcile every count (2/3/5 agents, 3/6/7 alerts).
3. Replace "Barry never stops" with an explicit rule for what happens at zero credits.

---

## 4. Ingrid, Compliance and Privacy Lead, Dutch MSP (DPO-as-a-service, NIS2 readiness)

**First take.** "Barry is employee monitoring software that says it isn't. Every client of ours would need a DPIA and works-council consent before the first install."

**Walkthrough.** I read the claims literally. The site says "Metadata only. No screenshots, keystrokes or message content" and "Measure the work, never the worker." The dashboard then shows:
- an **Employees** page with "PRODUCTIVITY SCORE 399 / 1000", automation potential per named role, "last event 1 min ago" and a **Show names** toggle;
- Home promising "Productivity and focus by team **and person**", while Packages says "never individual surveillance";
- Security alerts that detect "card last-4, addresses" and API keys inside prompts, keep "a redacted excerpt for 30 days" and offer a **Share with manager** button;
- window titles "hashed where configured" (Trust) versus "hashed on the device" (process page);
- "Teams under 5 people are grouped to protect privacy", while the Employees filter shows "HR 1";
- a forecast in "≈ 4.0 FTE".

Pseudonymised is not anonymous. "EMP-A08 · Agent · Customer Service" plus a timestamp is identifiable. I'd show a client **Process Intelligence** with names off and **AI security** in aggregate. I'd hide Employees completely.

**Resale pitch.** Only a narrow one: "An AI-governance baseline for NIS2 article 21 and AI Act article 4: which AI tools are in use, which third-party apps hold your data, measured against your policy, with no person-level reporting." The rest I can't pitch in the Netherlands.

**Objections.** *Any NL client with an OR:* this needs consent under WOR art. 27(1)(l), and "4.0 FTE" will trigger advice rights too. *Healthcare and public sector:* "US data residency is an option?" *All of them:* "Who are the sub-processors?" The agents run on `claude-sonnet-5-5`, so where is that model hosted?

**Missing for us.** A DPA, a sub-processor list and retention periods per data type. A DPIA template and a works-council information pack in Dutch. A controller/processor/sub-processor diagram that includes the MSP. EU-only residency enforced by default. An audit log of who toggled Show names or shared an alert. ISO 27001 is fine. ISO 20000 says nothing about privacy.

**Land and expand.** Security in aggregate mode as a NIS2 evidence module. Never Analytics.

**Commercials.** Price matters less than liability. I'd want indemnity for Barry's own claims. Credits are irrelevant to me.

**Scores.** Coherence 3 · Resale-ability 2 · **No.** It flips if there's an EU mode that removes person-level views, the "no content" claim is rewritten to match what Security actually inspects, and a DPIA/DPA pack ships.

**Top 3 fixes.**
1. Remove the productivity score. Make Show names and Share with manager off by default, audited and dual-approved.
2. Rewrite "no message content" to state precisely what Security classifies and stores.
3. Ship the DPA, sub-processors, retention table and a Dutch works-council pack.

---

## 5. Tom, Head of AI Practice, 400-person MSP (Copilot rollouts, custom agents)

**First take.** "Barry is the discovery engine our AI practice is missing. It tells us which processes deserve an agent, proves the ROI with real data, and gives us a test bench before anything goes live."

**Walkthrough.** I'd show clients **Process Intelligence** (the common path vs. variants and "6 super users set the best path"), the **Forecast** ("51% without Barry → 85% with it", "SIM TO REAL ACCURACY ±1.4 pts") and an agent page with "Approvals, guardrails and system access. No code." That is my Copilot governance story on one screen. I'd keep the **Blueprint semantic graph** for my architects only, since "Orchestrator / Guardian / Memory" loses a COO in ten seconds. What confused me: is Barry my tool or my competitor? It builds agents itself ("Build an agent · 1,000 credits"), and they run on `claude-sonnet-5-5`, while 80% of my clients are Microsoft shops. I also don't need both **Crew** and **Agents & Simulations**. Pick one.

**Resale pitch.** "Before you spend €200k on Copilot and agents, give us 30 days. We'll measure where your team's hours really go, rank the work AI can take today, and test the agents on a copy of your processes. You get a forecast per process, and you only roll out what's proven."

**Objections.** *Mid-market CFO:* "€9.27M a year at €48 an hour? Nobody believes that." Cap the headline. *Microsoft-first IT:* "Does it work with Copilot Studio?" *SMB:* "$5,000 a month for AI Automation is more than our IT budget."

**Missing for us.** Deploy targets for Copilot Studio and Azure AI Foundry, or at least an MCP path to Copilot (only Claude, ChatGPT, Cursor and VS Code are listed). Partner-delivered rights: my engineers building agents inside Barry environments under my SOW. A co-branded QBR export of the forecast. Partner certification and an NFR tenant.

**Land and expand.** Lead with an Intelligence pilot sold as a fixed-fee "AI Readiness Assessment" at €7,500. Expand to AI Automation for mid-market clients above 250 seats, plus my services at €1,400 a day. The Security tools page (Copilot used by 180 people vs. ChatGPT personal by 37) feeds my Copilot adoption upsell.

**Commercials.** Credits suit me, because environment builds at $200 and simulations at $12 fit inside a project budget. I'd want 30% margin on platform and a partner credit pool I can allocate to projects. $5,000 flat for AI Automation needs a 100–250-seat tier at around $1,500.

**Scores.** Coherence 6 · Resale-ability 7 · **Yes**, for mid-market. It becomes a firm yes with a Copilot Studio/Foundry path and partner-delivered agent rights.

**Top 3 fixes.**
1. Let partners build and own agents in Barry environments, and deploy them to Microsoft targets.
2. Merge Crew into Agents. Rename "RL Environments" to something a COO understands, such as "Test lab".
3. Add a mid-tier AI Automation price, and cap or explain the headline € figures.

---

## Group synthesis

**Recurring "Barry is…" readings.** Two came up repeatedly. The first is a laptop sensor that watches how work flows and tells you what to automate (Marco, Dave, Tom). The second is employee monitoring or a shadow-AI/DLP tool under a different name (Priya, Ingrid). Nobody described it as one product. Each persona latched onto one module and wrote off the rest.

**Best resale pitch.** Tom's: "Before you spend €200k on Copilot and agents, give us 30 days. We'll measure where your team's hours really go, rank the work AI can take today, and test the agents on a copy of your processes. You get a forecast per process, and you only roll out what's proven." Priya's 30-day "AI exposure assessment" came a close second and is the easiest to land.

**Five most important fixes for the MSP channel, ranked**

1. **Partner console.** Multi-tenant view, tenant provisioning, roll-up of alerts and Monitor fleet health, and SSO for MSP techs. (Marco, Dave, Priya, Tom)
2. **Channel pricing.** Per-seat wholesale with no 50/250-seat cliffs, 20–30% margin, Security sold standalone, a mid-tier for AI Automation, and credits pooled at partner level or bundled so they never appear as a live meter. (Marco, Priya, Dave, Tom)
3. **Make the privacy claims true on screen.** Remove the productivity score and person-level views in EU mode, put audit and approval on Show names and Share with manager, reconcile "no message content" with what Security inspects, and ship the DPA/DPIA/works-council pack. (Ingrid, Priya, Dave, Marco)
4. **Operability.** A signed agent deployable from RMM/Intune, alerts into PSA and SIEM, a per-agent kill switch, a RACI and a support SLA, and a defined behaviour at zero credits. (Marco, Dave, Priya)
5. **One story with consistent numbers.** Merge Crew into Agents & Simulations. Fix the contradictions: 3/6/7 alerts, 2/3/5 live agents, AI Automation off while agents run, and agent events in a brand-new tenant. (Dave, Priya, Tom, Ingrid)

**Rename, cut or make partner-only**
- **Rename:** "RL Environments" to "Test lab"; "Employees" to "Sources" (aggregate only); "Crew" merged into Agents.
- **Cut:** "Productivity score 399/1000"; the "≈ FTE" framing for EU tenants.
- **Partner-only:** the Blueprint semantic graph and Method tab, Data Feed, Monitor fleet health and the credit ledger.

---

## Scores

| Persona | Coherence | Resale-ability | Intent | "Barry is…" |
|---|---|---|---|---|
| Marco, CTO (NinjaOne/HaloPSA) | 4 | 3 | Maybe | A process-mining agent on every laptop that tells clients what to automate, then builds agents if they pay $5k a month |
| Priya, Head of SOC | 3 | 5 (Security alone: 7) | Maybe | A shadow-AI/DLP sensor bolted onto a process-mining consultancy |
| Dave, Service Delivery / NOC | 4 | 3 | No (for now) | A month of laptop watching, then AI agents with write access in the client's systems, with no clear owner at 3am |
| Ingrid, Compliance and Privacy (NL) | 3 | 2 | No | Employee monitoring software that says it isn't |
| Tom, Head of AI Practice | 6 | 7 | Yes (mid-market) | The discovery and proof engine our AI practice is missing |
