# Barry for MSPs: simulated interviews, round C (technical and compliance leaders)

Material reviewed: the four site pages (text plus screenshots site-index-1, site-packages-3, others), the dashboard text in all four states, and screenshots including 1-new__home, 3-complete__partner, __home, __billing, __report, __security, __security_install, __agents, __blueprint, __environments, and 4-client-view__home.

**Mismatches (site vs dashboard, and dashboard vs itself), as the panel found them:**
- **Billing unit.** On the site, Shield is billed per "device with Shield installed" and Monitor per "seat with Monitor installed". The Acme billing page charges 430 seats for both, although the same screens say Shield is on 418 and Monitor on 412. The billing page also says "Prices are per seat, with no size steps", but Shield is per device.
- **Who pays for credits.** The site says credits are "Billed to you, not the client". The dashboard says "usage is billed to that client" (partner page) and "its usage is billed to Acme Corp" (billing page).
- **Included credits.** The site rule is "3,000 credits a month for clients under 50 seats, and 10,000 for every 250 seats above that". That rule gives 13,000 or 23,000 for 430 seats. The dashboard shows "20,000 credits included each month".
- **Blueprint timing.** The site says "After 30 days the Blueprint shows…". The finished dashboard says "Built from 18 days of real work", and the new state shows "18 / 30 days".
- **Who can reveal names.** The site says "Only the client's DPO can approve showing a name". In the dashboard, the Teams page says "unless an admin reveals them" and the Shield footer says "unless an admin reveals names". The Shield toggle says "needs DPO approval", and the Privacy page says "Admin plus data protection officer".
- **Which product comes first.** The site says "Lead with Shield" and numbers Shield, then Monitor (STEP 2), then RL (STEP 3). The dashboard numbers Monitor as steps 1–2 and RL as steps 3–4. Shield comes last in the sidebar, and the hero line is "Find the work AI can take."
- **Test lab count.** The Test lab page shows 4 test labs. The Process page says "11 / 12 with a test lab, linked into 4 team test labs", and the Forecast says "11 process test labs". Pass rates also differ: Service desk shows 91% on Agents but 88% verified in Test lab, and Finance shows 88% against 83%.
- **Small counts.** Service desk has "2 agents: Reply, Refunds", but its tab reads "Service desk 3".
- **RMM lists.** The site lists 5 RMMs. The install page also offers ConnectWise Automate, Kaseya VSA and Jamf. The site undersells it, but the lists are still out of step.
- **Client view.** The client view still shows the "Partner view / Client view" switch.

---

## 1. Marco, CTO, 150-person MSP (NinjaOne + HaloPSA, ~20,000 endpoints, 200 tenants)

**First take:** "Barry is a per-device AI-leak detector we push from Ninja, with a process-mining and AI-agent upsell stacked on top."

**Walkthrough.** I'd show a client three pages: Shield "Alerts and AI tools", the Quarterly review and the Home number chain (12,360 → 4,200 → 308 → 149 → 110). I'd hide Test lab, Knowledge Base ("Send v5 to every test lab"), the Forecast and the Blueprint's nine KPI tiles. "Objective alignment 71%" against what objective? The install page is the best screen they have: Ninja "Script and policy, ready to import", rings and pinning. But the toggle "Include Barry Monitor in the same package" is on by default. I don't want a second agent landing on 20k endpoints because a tech didn't scroll. The partner console looks clean at 7 clients. I have 200 tenants, and I saw no search, no filter, no bulk actions, no API.

**My pitch:** "In two weeks we'll show you which AI tools your people use, what company data goes into them, and which apps can read your files. It's a line on your existing agreement, it lands in our helpdesk like any other alert, and you get a report from us every quarter."

**Client objections.**
- SMB under 50 seats: "€4 a device for a report I read once?"
- Mid-market with E5: "Defender for Cloud Apps already does shadow AI."
- Manufacturing: "Another agent on our shop-floor PCs?"

**Missing for me:**
- HaloPSA *recurring billing* sync. "Seat counts sync" is not a contract line.
- NinjaOne custom-field and org mapping at scale.
- Bulk onboarding of 200 tenants.
- Public API and SSO with Entra.
- macOS parity, and the agent's footprint published.
- Pax8 listing, so it lands on my existing distributor invoice.

**Land and expand.** I'd lead with Shield as a fixed-fee 14-day assessment at €750, then monthly. Monitor goes to the top 10% of tenants by size, and RL only where a client asks.

**Commercials.** Per user, not per device. My M365 stack is billed per user. €4 a device is high next to DNS filtering or awareness training at €1–3. At €2.50 a user with 30% I'd attach it to 6,000 users in year one. That's 6,000 × €2.50 × 30% = €4,500 a month in margin, with almost no labour. Credits: tolerable because Shield never uses them. But "billed to you, not the client" on the site against "billed to Acme Corp" in the app is a contract question, not a typo.

**Scores:** coherence 6, resale-ability 6 (Shield alone 7). **Intent: Maybe.** HaloPSA recurring-invoice sync plus a Pax8 SKU would flip me to Yes.

**Top 3 fixes:**
1. Bill on installed count (418, not 430), per user option.
2. Monitor toggle off by default on the Shield package.
3. Partner console with search, bulk import from Ninja and an API.

---

## 2. Priya, Head of SOC, MSSP selling MDR

**First take:** "Barry is a browser-and-endpoint shadow-AI sensor with a Sentinel feed. Detection only, no response."

**Walkthrough.** I'd show the Shield overview and "Apps with access". Lovable reading the whole Google Drive is the kind of finding that sells. I'd hide everything under Barry RL. My analysts will not be "first response, pause the agent" for an AI posting invoices into SAP. That's not MDR, that's liability. What confused me:
- The critical alert "Python script emails a customer export to a personal Gmail" is tagged "EMP-B19 · ChatGPT (personal)". Which is it, a script exfil or a ChatGPT session? My analyst needs the process, host, destination and hash, not a pseudonym and a product name.
- "Reveal names (needs DPO approval, logged)". At 02:00 during an incident, I can't wait for the client's DPO.

**My pitch:** "Your staff are already putting customer data into personal AI accounts. We add AI-leak detection to your MDR. It's the same SOC, the same tickets and the same Sentinel workspace, and you get a monthly view of which AI tools are safe."

**Client objections.**
- Finance/insurance: "Can you *block* it, or only tell us afterwards?"
- Legal (Brightwell-type): "Personal Claude on a client matter is already a breach. Detection is too late."
- E5 shops: "Purview DLP and Defender already cover this."

**Missing for me:**
- Enforcement: block, warn or coach in the browser extension.
- A documented Sentinel and Splunk schema with severity mapping.
- Alert tuning and suppression per client.
- A break-glass identity reveal for incident response, with after-the-fact DPO notice.
- Detection content release notes ("Barry tunes detection rules". Show me which ones).
- Raw event retention I control for investigations.

**Land and expand.** Shield bundled into the MDR tier as "AI exposure". Monitor and RL are not my business. I'd refer them to our AI practice.

**Commercials.** Per protected user, folded into my MDR price. €4 list is fine if I can bundle it at €2.80 Gold cost into a €12–18 per user MDR SKU. Credits don't touch Shield, which is good, and I'd keep it that way.

**Scores:** coherence 5, resale-ability 4 (Shield alone 6). **Intent: Maybe.** Browser enforcement plus break-glass reveal makes it a Yes. Without them it's a nice-to-have dashboard.

**Top 3 fixes:**
1. Add block/warn actions to Shield.
2. Fix alert fields: process, host, destination, the real source app.
3. A break-glass name reveal for incidents, logged and notified, not pre-approved.

---

## 3. Dave, Service Delivery / NOC Manager

**First take:** "Barry is another alert source for my board, plus some AI consulting product the sales team will promise and I'll have to run."

**Walkthrough.** I'd show the client the Quarterly review. It's genuinely good: three questions and editable recommendations. I'd also show the Shield alert list. I'd hide the Forecast ("LIFT FROM COMPANY CONTEXT +34 pts", what am I supposed to say about that?), the Knowledge Base versions and the Test lab table with "acme-hr-onboarding · Draft". What confused me:
- "Health: Update due" on Mapleton. Due how? Can I push it?
- "12 laptops still to install". Which twelve? Give me the list to hand to a tech.
- In the "Who runs it" table, "A live agent makes a mistake → Your team: First response, pause the agent". My L1 desk doesn't know what the Entry agent posted in SAP.

**My pitch:** "We'll add AI safety to your managed service. If someone pastes customer data into a personal ChatGPT, we get a ticket and deal with it like any other alert. Every quarter you get a one-page report on AI use in your company."

I can't pitch the agents part honestly yet. I don't know what my team's runbook is.

**Client objections.**
- Small offices (dental, accountants): "Who reads these alerts, and what will it cost me in tickets?"
- Mid-market: "Will you be calling my staff about their ChatGPT use?"
- Anyone: "What happens when the agent gets it wrong on a Friday night?"

**Missing for me:**
- Alert noise controls: per-client thresholds, auto-close of low severity, dedupe.
- Ticket templates with a remediation runbook per alert type.
- A device-level install status list.
- Tech certification that actually covers RL incidents.
- An SLA split with Barry for agent failures, written down.
- A per-client "what is Barry costing me in tickets" stat.

**Land and expand.** Shield on everyone, the quarterly review as the retention tool. RL only after Barry takes first response on agents.

**Commercials.** Fixed per user per month so my team's effort is predictable. Credits worry me. "When a client reaches it, Barry pauses building work and tells you" means a ticket for my desk that isn't an IT problem. Keep credits out of my desk's queue entirely.

**Scores:** coherence 6, resale-ability 5 (Shield alone 7). **Intent: Maybe.** Alert tuning plus Barry taking first response on live agents would make it a Yes.

**Top 3 fixes:**
1. Per-client alert tuning and runbooks in the ticket.
2. Rewrite the "Who runs it" row so Barry owns first response for agents.
3. A clickable "not installed / update due" device list.

---

## 4. Ingrid, Compliance and Privacy Lead, Dutch MSP (DPO-as-a-service, NIS2 readiness)

**First take:** "Barry is employee-activity analytics with a privacy pack, sold behind an AI-safety front door. The pack is better than most, but the rules contradict each other."

**Walkthrough.** I'd show the client the Privacy page, "My data", the 10-person team minimum and the compliance pack (DPIA in EN/DE/NL). I'd hide the agents' "ACTIVITY · LIVE" feed and the "People list · Admin only" from client admins until the works council has signed. What concerns me, quoted:
- "Only the client's DPO can approve showing a name" (site), against "Names stay hidden unless an admin reveals them" (Teams). These are three different rules. A works council agreement must name exactly one.
- "Shield can be sold on its own while that approval is pending." Under WOR art. 27(1)(l), Shield is itself a system that can monitor staff: it tracks pseudonymous people, personal-account logins and data types. I would not tell a Dutch ondernemingsraad that Shield needs no consent.
- "Include Barry Monitor in the same package", switched on by default. One click and Monitor is on laptops before the OR has agreed.
- "Window titles… scrambled". Scrambled is pseudonymised, not anonymised. It's still personal data.
- The data processing agreement comes in "EN · DE" only, with no NL.

**My pitch:** "Your staff use AI tools you don't control, and NIS2 asks you to manage that risk. We'll show you where data goes, with a DPIA and works council paperwork ready, without reading anyone's messages."

**Client objections.**
- Any Dutch company with an OR: "This is a personeelsvolgsysteem."
- Healthcare/public sector: "US hosting option? Which AI model provider, which transfer basis?"
- NIS2 entities: "Show me which Article 21 measure this evidences."

**Missing for me:**
- One name-reveal rule.
- Monitor locked until a "works council approved" flag is set per client.
- An NL DPA.
- A named sub-processor list for the AI models, with the transfer mechanism.
- An EU AI Act position for RL agents: who is the deployer, and logging duties.
- NIS2 and ISO 27001 control mapping for Shield reports.
- Retention I can shorten below 90 days.

**Land and expand.** Shield as part of a NIS2 readiness assessment. Monitor only with a signed OR agreement. RL not in my portfolio this year.

**Commercials.** Per user, with the assessment as a fixed fee of €1,500–2,500 including the DPIA work. Credits: I don't mind the unit, but the contracting party matters. If credits are "billed to Acme Corp", who is Barry's customer under the DPA, me or the client?

**Scores:** coherence 5, resale-ability 4 (Shield alone 5). **Intent: Maybe.** One consistent name-reveal rule, a works council lock on Monitor and an NL DPA would make it a Yes for Shield.

**Top 3 fixes:**
1. One name-reveal rule on every page and in the template.
2. Monitor toggle off and locked behind a works council flag.
3. Rename "Monitor": the word alone fails an OR meeting.

---

## 5. Tom, Head of AI Practice, 400-person MSP (Copilot rollouts, custom agents)

**First take:** "Barry is the evidence layer for AI business cases: it measures where the hours go and then sells you managed agents to take them."

**Walkthrough.** I'd show the client the Blueprint "Where each hour should go" table. "Update ticket status · Agent runs it · 37.8 h back · €83k" is exactly what a CFO wants. I'd also show the Home chain and the Agents page with "WAITING FOR YOU · Entry wants to post 3 invoices". I'd hide the nine KPI tiles, the McKinsey/TheAgentCompany benchmark and the Knowledge Base versioning. What confused me:
- The site sells "Copilot and AI readiness", but the dashboard never says Copilot. There are no "which teams should get Copilot seats" and no "Copilot adoption" views.
- Three money figures for one client: "€432k a year" (recommended), "€330k" (forecast), "€243k" (back today). The client will quote the biggest.
- "Barry builds, tests and maintains them." So where is my practice's work?

**My pitch:** "Before you buy 400 Copilot licences, let us measure for 30 days where your teams' time actually goes. You'll get a board-ready plan showing which work AI can take and what it's worth. Then we put tested agents on the top processes, each one approved by your people, and we report the hours back every quarter."

**Client objections.**
- Copilot buyers: "Microsoft gives us Copilot Analytics already."
- Mid-market COO: "86% confidence from 18 days? Show me it holds in month three."
- Regulated: "Who's liable when Entry posts the wrong invoice?"

**Missing for me:**
- A Copilot licence-targeting view.
- A "build your own agent" path, so my team can build in the test lab with Barry's grading.
- Copilot Studio and Power Automate as agent runtimes, not only Barry's cloud.
- A partner services line in the commercials.
- A demo tenant I can re-skin per industry.

**Land and expand.** Monitor as a paid 30-day "AI readiness sprint" at €6–10k, with Shield bundled for the safety story. Then RL at 1–2 agents per client, with my team doing process selection and change management.

**Commercials.** €450 per live agent is fair against a €4k-a-month FTE. I'd sell it at €750 with services wrapped in. Credits are cheap for building (agent €100, test lab €200), and I'm happy to mark them up. But I need a partner-side markup setting, not just a cap.

**Scores:** coherence 7, resale-ability 7. **Intent: Yes**, for a Monitor pilot on two clients. A Copilot-specific view plus a partner build path would make it a practice-wide Yes.

**Top 3 fixes:**
1. Add a "Copilot readiness" tab: which teams, how many seats, expected hours.
2. Show one money number per client, with the other two as drill-downs.
3. Let partners build and grade their own agents in the test lab.

---

## Group synthesis

**"Barry is…" readings that recurred.** Four of the five described it as **an AI-leak detector pushed from the RMM, with an AI-readiness and agents upsell on top**. Only Tom led with the Monitor and Blueprint story ("the evidence layer for AI business cases"). Ingrid's reading was the warning: "employee-activity analytics… behind an AI-safety front door."

**Resale pitch that worked best.** Marco's version, because it ties Barry to the MSP's existing agreement and helpdesk: *"In two weeks we'll show you which AI tools your people use, what company data goes into them, and which apps can read your files. It's a line on your existing agreement, it lands in our helpdesk like any other alert, and you get a report from us every quarter."* Tom's Copilot-first pitch was the strongest *upsell*. Dave could not honestly pitch agents.

**Top 5 fixes for the MSP channel, ranked:**
1. **Tell one story in one order.** The site leads with Shield, but the dashboard numbers Monitor as step 1, opens on "Find the work AI can take" and puts Shield last. Make Shield step 1 everywhere: hero, sidebar and step numbers. (Marco, Priya, Dave, Ingrid)
2. **Make billing match the price list.** Bill installed devices and seats (418 and 412, not 430), offer a per-user option, state one rule on who pays for credits, and make the included-credit formula match the dashboard. Add HaloPSA/ConnectWise/Autotask recurring-billing sync and a Pax8 listing. (Marco, Dave, Ingrid, Tom)
3. **Fix privacy defaults.** Set one name-reveal rule (DPO approval, logged) with a logged break-glass for incident response. Switch "Include Barry Monitor in the same package" off by default and lock it until a works council approval is recorded. Add an NL DPA. (Ingrid, Priya, Marco)
4. **Make Shield operable at scale.** Add per-client alert tuning and suppression, runbooks in tickets, accurate alert fields, browser block/warn, and a device-level install list. Add console search, bulk import and an API for 200 tenants. (Priya, Dave, Marco)
5. **Cut the analytic sprawl.** Replace the nine Blueprint KPI tiles with the five-number chain. Show one money figure per client instead of €432k/€330k/€243k. Reconcile the test lab counts (4 vs 11) and pass rates. Add a Copilot readiness view. (Tom, Dave, Marco)

**Rename, cut or make partner-only:**
- **Rename "Barry RL"** to something like "Barry Agents" (RL is lab jargon).
- **Rename "Monitor"**: the word fails a works council meeting.
- **Make partner-only:** Knowledge Base versioning, Test lab internals, the Forecast, "Connect AI tools" and the agents' live activity feed. Hide the "Partner view / Client view" switch in real client logins.
- **Cut:** "Objective alignment", "Capacity balance" and the external benchmarks from client screens.
- **Rewrite** the "Who runs it" row so Barry, not the MSP desk, gives first response on live agent mistakes.

| Persona | Coherence | Resale-ability | Intent | "Barry is…" |
|---|---|---|---|---|
| Marco, CTO | 6 | 6 (Shield alone 7) | Maybe | A per-device AI-leak detector we push from Ninja, with a process-mining and AI-agent upsell stacked on top |
| Priya, Head of SOC | 5 | 4 (Shield alone 6) | Maybe | A shadow-AI sensor with a Sentinel feed: detection only, no response |
| Dave, Service Delivery / NOC | 6 | 5 (Shield alone 7) | Maybe | Another alert source for my board, plus an AI consulting product I'll have to run |
| Ingrid, Compliance / Privacy (NL) | 5 | 4 (Shield alone 5) | Maybe | Employee-activity analytics with a good privacy pack, sold behind an AI-safety front door, with contradictory rules |
| Tom, Head of AI Practice | 7 | 7 | Yes (pilot) | The evidence layer for AI business cases, which then sells you managed agents to take the hours |
