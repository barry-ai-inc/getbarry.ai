# Barry through the MSP channel: five archetype interviews (set D)

Material reviewed: the site pages (index, packages, how it works, trust), the dashboard text in all three states, and 13 screenshots (1-new home and blueprint; 2-halfway blueprint graph; 3-complete home, crew, billing, security, forecast, employees, acme-service-desk environment, svc-desk-v4 agent).

Inconsistencies every persona could see in a demo (used below):
- **Counts that disagree.** Home says "2 AGENTS LIVE". Crew says "5 crew agents live in Acme Corp". The Agents tab says "Agents 3" and the Crew tab says "Crew 6". The AI Security badge in the sidebar shows 3, the Overview says "OPEN ALERTS 6" and the home card says "3 open alerts". The process list says "PROCESSES ANALYSED 12", but its filter says "All 13".
- **Billing that doesn't match what's running.** Plan & credits shows Intelligence + Analytics + Security at "$5,500 a month". AI Automation still shows a "+" (not switched on), yet two agents are live.
- **Savings figures that disagree.** The blueprint says "€9.27M a year". The forecast says "149 h/wk ≈ 4.0 FTE", which is about €370k at €48/h. The site says "€432k a year in savings".
- **Pilot status.** The sidebar shows "pilot day 18 of 30" next to "4 of 4 steps complete · Ready to roll out".
- **Activity before setup.** In the brand-new state, the blueprint's "Incoming" feed already shows "Agent · svc-desk-v4 refund held for human checkpoint".
- **Labels.** An "experimental" label sits under the logo. Prices are in dollars; savings are in euros.

---

## 1. Partner principal, Microsoft Solutions Partner (Modern Work), 60 Copilot rollouts

**First take:** "Barry is the thing that could finally answer 'was Copilot worth it?', but they've buried it under an agent factory."

**Walkthrough.** My whole practice lives on the AI tools tab, and Copilot gets one row there: "Microsoft Copilot · Office assistant · Company SSO · 180 · 1,940 sessions/wk +3%". That's 180 people on Copilot at a 430-seat client, and nobody on screen tells me whether those 180 got hours back. Meanwhile the blueprint says it was "set against a baseline taken before anything changed". That is my renewal conversation, and it isn't on any page. I'd show the client Security Overview (the 792 unapproved sessions a week and the "4× in eight weeks" line will land with any CIO), the Blueprint Overview KPIs ("Context switching 11.4/h", "Cost per ticket €6.10") and Process Intelligence. I'd hide the Semantic graph. "Orchestrator", "Guardian" and "Intent" make me sound like a consultant who hasn't shipped anything. I'd also hide "RL Environments" and the agent pages that print "claude-sonnet-5-5". My clients are Microsoft shops, and the first question would be "why isn't this in Copilot Studio?"

**Pitch:** "You bought Copilot for 180 people. In 30 days we'll show you, team by team, where it saves time, where people still go to personal ChatGPT instead, and which processes are worth an agent next. It's measured on metadata only, against a baseline taken before anything changes."

**Client objections:** SMB on Business Premium: "Doesn't Purview or Defender already do this?" (partly, and only with E5 add-ons). Mid-market: "Another agent on the laptop?" Regulated: "Which model reads our data?"

**What's missing:** a Copilot value report (adoption by team, hours before and after, licences to reassign); Monitor deployment through Intune with a published package; an Azure Marketplace listing so it burns down client MACC commitments; CSP or Pax8 billing; a multi-tenant view across my 60 clients.

**Land and expand:** I'd land with Intelligence + Security sold as a "Copilot value and AI risk review" at about $1,250 a month for 50–250 seats. Then I'd expand into Analytics for the QBR, and much later into AI Automation, but only if agents can be published to Copilot Studio.

**Commercials:** per user per month, ideally $8–12, with 25% margin. Credits confuse my sales team, and MCP prompts are 2,950 of the 3,205 credits used, so the meter is basically "how often someone asked Claude". I can't forecast that for a client.

**Scores:** coherence **4**, resale-ability **6**, intent **Maybe**. A Copilot ROI page plus Intune deployment and a Marketplace listing would flip it to Yes.

**Top 3 fixes:**
1. Add a "Copilot and AI value" page, before and after, by team.
2. Hide model names and RL jargon in the client view.
3. Offer a flat per-seat price through CSP or Pax8.

---

## 2. Business-unit exec, 5,000-person IT services firm (enterprise clients)

**First take:** "Barry is UiPath Task Mining plus an agent build line, with a shadow-AI module bolted on, and no partner programme yet."

**Walkthrough.** The forecast page is the best thing here. "SIMULATION VS REALITY: Updating service tickets 91% / 87% / 412 runs" and "LIFT FROM COMPANY CONTEXT +34 pts" are things a CFO will sign off on. The agent configuration page (system access "read + write / draft only", approvals "Refund above 250 EUR · Approved by Service lead", guardrails "Never post a payment") is exactly what risk committees ask for. I'd show both. I'd hide the Employees page, because "PRODUCTIVITY SCORE 399 / 1000" will get a works council to block the pilot in Germany. I'd also hide the Data Feed and anything priced in credits. And "experimental" under the logo can't appear in a Fortune 500 demo.

My real worry is economics. Celonis gives partners a value-engineering method, an academy and a services motion worth 3–5 times the licence. UiPath has tiers, certifications and Automation Hub. ServiceNow has Build and Consulting tracks. Barry charges "Build an RL environment 2,000 credits · $200". My team bills €80k for that work. If the product does it for $200, where is my business?

**Pitch:** "In 30 days, with no interviews, we'll map how your back office really runs and rehearse agents on a copy of it. You'll see a forecast you can audit before any rollout budget is released."

**Client objections:** CISO: "SOC 2 Type II? Pen test? SCIM?" (the trust page shows ISO 27001 and 20000 only). Enterprise architects: "We're standardised on ServiceNow, SAP and Azure OpenAI. Can we bring our own model?" Procurement: "Usage-based with auto top-up? No."

**What's missing:** a services-led partner tier with certification, a delivery playbook and a paid "Blueprint assessment" SKU; a sandbox and demo tenant we can brand; APIs and audit-log export; connectors for ServiceNow, SAP and Workday as simulated apps; bring-your-own model; enterprise paper (SOC 2, DPA, SLA).

**Land and expand:** I'd land with a fixed-fee 30-day Blueprint plus Process Intelligence at €60–90k with services included. Then I'd expand to environments and agents per business unit, with managed run services on top.

**Commercials:** an annual platform licence plus a pool of committed units. Credits are fine if we can buy them in bulk at 30–40% off and resell under our own terms. Today's 15–20% reseller logic doesn't interest me. Services attach does.

**Scores:** coherence **5**, resale-ability **4** (not next quarter for enterprise), intent **Maybe**. A real partner programme with services economics, plus SOC 2, would flip it.

**Top 3 fixes:**
1. Publish a partner programme with certification and a services SKU.
2. Remove the "experimental" label and the productivity score from enterprise views.
3. Add BYO model and ServiceNow/SAP simulated apps.

---

## 3. COO, MSP that also runs outsourced service desks (BPO-like)

**First take:** "Barry is a way to find which of my 140 service desk techs' work can go to agents, and to prove it before I bet a fixed-price contract on it."

**Walkthrough.** I'd use this on my own people first. "Updating service tickets · 354 runs/wk · 103.8 h/wk · 89% automatable" is my business, and so is the Crew page. Intake, Entry, Chaser and "You · Decides" is the clearest screen in the product. But I got lost straight away. The Crew page says "5 crew agents live", home says 2, and each crew member says "Ships in fin-ops-v3". So is a crew member an agent or a skill? Pick one noun. The simulated apps are Zendesk, Salesforce and Outlook. My techs live in ConnectWise PSA, HaloPSA, IT Glue and the client's RMM. Until those exist, the environment isn't my environment.

The big gap for an MSP: Barry thinks it's watching one company. My techs work across 38 client tenants a day. I need the blueprint split by client contract, so I can see cost-to-serve per client and match it to PSA time entries. That alone would pay for it.

**Pitch to my clients (after six months internally):** "Your tickets are already handled by our desk. We're now adding digital agents that learned from our best techs and only act inside your approval rules. You'll pay per resolved ticket, 20% less than today, and every action leaves a trail."

**Client objections:** "Is an AI touching my systems with write access?" "Who's liable when it closes the wrong ticket?" "Will I lose the named tech I know?"

**What's missing:** simulated apps for PSAs and ITSM tools; the blueprint segmented by client; Monitor deployment through my RMM (NinjaOne script); PSA billing sync; a per-client report I can drop into a QBR deck.

**Land and expand:** internally, Intelligence + AI Automation on my own 140-seat desk. For clients, I'd lead with Security as a value-add on managed seats, then sell agent-assisted desk tiers.

**Commercials:** internally, $5,000 a month plus usage is fine; 4 FTE back on my desk is about €250k a year to me. For resale, the $5,000 floor kills it for 40-seat clients. I need per-agent-month or per-resolved-ticket pricing. "Agent action 0.5 credits · $0.05" is cheap, but I don't know how many actions a ticket takes. Show cost per ticket, not per action.

**Scores:** coherence **6**, resale-ability **5**, intent **Yes** for internal use, **Maybe** for resale. PSA simulated apps plus per-client segmentation would flip resale to Yes.

**Top 3 fixes:**
1. Add simulated apps for ConnectWise, Halo and Autotask.
2. Merge "Crew" and "Agents" into one noun with one count.
3. Price per resolved ticket for channel resale.

---

## 4. COO, 300-person Nordic MSP, many public-sector clients

**First take:** "Barry is employee activity analytics with an AI story on top. I cannot take that to a Swedish kommun or a Norwegian etat in its current form."

**Walkthrough.** The website says "Measure the work, never the worker". Then the Employees page leads with "PRODUCTIVITY SCORE 399 / 1000", ranks "Super users", and has a "Show names" switch. AI Security names EMP-B19 next to a button saying "Share with manager". In Norway that is a kontrolltiltak under Arbeidsmiljøloven chapter 9. In Sweden it's MBL §11 negotiation with Unionen and Vision before introduction. In Finland it falls under the co-operation act. Every one of those meetings ends at the productivity score. There are good things too: "Teams under 5 people are grouped to protect privacy", "Window titles, hashed on the device", and the "NEVER USED" list on the employee data tab. Those belong on page one, not page five.

I'd show Process Intelligence at process level and the Security policy view, aggregated only. I'd hide Employees, Data Feed and per-person alerts. The agent page says "claude-sonnet-5-5". My public-sector clients will ask where that model runs and which entity processes the data. "EU data residency" on the trust page doesn't answer that.

**Pitch:** I can't give one yet. Most of my clients buy through framework agreements (Kammarkollegiet, SKI, Hansel). Barry isn't on any of them, and credits with "Auto top-up" can't go into a fixed price list.

**Client objections:** Public sector: "DPIA? Sub-processors? Can the union read the configuration?" Municipal IT: "Is the Monitor approved by our security classification?" Private Nordic mid-market: "Swedish or Finnish UI?"

**What's missing:** a works-council pack (a DPIA template, a one-page "what is captured" for tillitsvalgte, and an aggregate-only mode with names technically impossible, not just toggled off); an EU-hosted model option and a full sub-processor list; a fixed price list that fits a framework; Nordic languages; a partner console with per-client data separation.

**Land and expand:** if the fixes arrive, I'd land with Security as part of NIS2 readiness, aggregated. Process Intelligence would come next. I'm not touching agents in public sector before 2028.

**Commercials:** a fixed annual price per seat band, in SEK, NOK or EUR, with 20–25% margin. No credits, no top-up.

**Scores:** coherence **4**, resale-ability **2**, intent **No**. An aggregate-only edition with a DPIA pack, EU-hosted models and a framework-ready price list would move me to Maybe.

**Top 3 fixes:**
1. Remove "Productivity score" and "Share with manager"; ship aggregate-only mode.
2. Publish a works-council and DPIA pack.
3. Offer a fixed price list in local currency with no credits.

---

## 5. Veteran MSP peer-group facilitator (100+ vendor pitches watched)

**First take:** "Barry is a consultancy in a box looking for a channel. MSP owners will love the demo and never sell it."

**Walkthrough.** I've watched this movie. The vendor shows a four-step journey, "Blueprint → Process Intelligence → RL Environments → Agents", and the owner nods. Then he gets back to his shop and realises none of his techs can explain "semantic graph of intelligent work" or "verifiers from real end states" to a 60-seat accounting firm. The sidebar tells two stories at once: four steps on top, four packages below, and "Crew" floating in its own section. The numbers don't agree: 2 agents, 5 agents, 3 agents, 6 crew. A client will spot that in the first QBR.

The one screen an MSP owner will actually use is AI Security. "Python script emails a customer export to a personal Gmail" is a dark-web-scan moment. That's the door opener. MSPs grew on free network assessments that found scary things. Turn the Security add-on into a 14-day "AI risk assessment" with a branded PDF, and you'll get meetings.

**Pitch (that works):** "Your staff are pasting customer data into personal ChatGPT. We'll prove it in two weeks, show you which tools and scripts are leaking, and put it under policy. It's $X a seat, on your normal invoice."

**Client objections:** Small business: "Is this spying on my people?" Mid-market: "My cyber insurer didn't ask for this." Everyone: "What's a credit?"

**What owners ignore:** transformation roadmaps, RL anything, "company brain over MCP". Owners buy on three questions: does it add MRR, does it cut tech hours, does it come through Pax8 with a PSA integration.

**What's missing:** a multi-tenant console; a Pax8 or TD SYNNEX listing; NFR licences; a free assessment mode; Monitor deployment through the major RMMs; PSA billing sync; co-branded reports; a partner-led demo tenant.

**Land and expand:** I'd land with Security as an assessment, then a monthly per-seat service. Intelligence and Analytics come later for the vCIO-minded top 10% of MSPs. AI Automation at $5,000 a month isn't an MSP SKU at all.

**Commercials:** $4–8 per seat per month to the MSP, $10–15 to the client, roughly 35% margin. Credits are poison here. MSPs bill flat in arrears and eat overages, and "Auto top-up" will show up as a surprise on someone's invoice.

**Scores:** coherence **3**, resale-ability **3**, intent **No** for the typical MSP. A Security-first channel SKU on Pax8 with a multi-tenant console would get to Maybe.

**Top 3 fixes:**
1. Turn Security into a free "AI risk assessment" with a branded report.
2. Offer one per-seat SKU with no credits, through Pax8.
3. Build a multi-tenant partner console with RMM deployment.

---

## Group synthesis

**Recurring "Barry is…" readings.** Three framings came up again and again:
- **Task mining that builds agents.** The services exec and the facilitator said "UiPath Task Mining plus an agent line" and "a consultancy in a box".
- **A proof engine for AI spend.** The Microsoft partner wanted it to answer "was Copilot worth it?"; the BPO COO wanted to prove agents before betting a contract on them.
- **Employee analytics with an AI story.** This was the Nordic COO's reading, and it's the one that kills the deal.

Nobody restated the site's own line, "The blueprint your agents run on".

**Best resale pitch.** The facilitator's: "Your staff are pasting customer data into personal ChatGPT. We'll prove it in two weeks, show you which tools and scripts are leaking, and put it under policy, on your normal invoice." It's concrete, it fits how MSPs already sell, and it needs no new vocabulary. The Microsoft partner's Copilot-value pitch was a close second for Modern Work partners.

**Top 5 fixes for the MSP channel, ranked:**
1. **Multi-tenant partner console.** A client switcher, provisioning, per-client QBR reports and co-branding. Raised by all five; per-client cost-to-serve was the extra ask from persona 3.
2. **Channel pricing without credits.** One per-seat SKU per package, sold through Pax8, CSP or Azure Marketplace with 20–35% margin, NFR licences, and no auto top-up. The $5,000 AI Automation floor needs a smaller entry. Raised by 1, 3, 4 and 5; persona 2 wants a services tier instead.
3. **One story and numbers that agree.** Merge steps and packages into a single navigation and merge Crew into Agents. Reconcile 2/3/5/6 agents, 3 vs 6 alerts, 12 vs 13 processes, and €9.27M vs 4 FTE vs €432k. Show AI Automation as active when agents are live. Raised by 1, 2, 3 and 5.
4. **Security-first entry.** A 14-day "AI risk assessment" with a branded report, alerts pushed to PSA or SIEM instead of "Share with manager", and a Copilot value view for Microsoft partners. Raised by 1, 3 and 5; persona 4 would accept it aggregated only.
5. **A deployment and trust pack.** Monitor through RMM and Intune, a works-council and DPIA pack, an aggregate-only mode, EU-hosted model option, SOC 2, and PSA/ITSM simulated apps. Raised by 1, 2, 3 and 4.

**Rename, cut or make partner-only:**
- Rename "RL Environments" to "Rehearsal" or "Test runs".
- Make the Semantic graph (Intent, Orchestrator, Guardian), model names, proc-/acme- IDs and the Data Feed partner-only.
- Cut "Productivity score" and the "Show names" default, and soften "Super users".
- Merge "Crew" into Agents.
- Hide "Plan & credits" from client users.
- Remove the "experimental" label.
