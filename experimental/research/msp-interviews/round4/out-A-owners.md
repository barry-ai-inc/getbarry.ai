# Barry for MSPs: simulated interviews with five MSP owners and CEOs (round on rebuilt site + dashboard)

Material reviewed: site text (home, partner pricing, how it works, privacy and trust), site screenshots (index 1, 3, 6; packages 3; trust 2), dashboard text in all four states, and dashboard screenshots (1-new home; 3-complete partner, home, billing, report, agents, blueprint, security, security install, process ticket-updates; 4-client-view home).

## Mismatches between site and dashboard (shared across all interviews)

- **Product order.** The site says Shield first ("LEAD WITH THIS"), then "STEP 2" Monitor, then "STEP 3" RL. The dashboard numbers Monitor as "STEPS 1 AND 2" and RL as "STEPS 3 AND 4", and lists Shield last as "INSTALLS ON ITS OWN". The home headline is Monitor's: "Find the work AI can take. Prove it. Run it safely." The sidebar also puts Shield last.
- **Shield's pricing unit.** The site says "€4 per device" and "Device with Shield installed". The billing screen says "430 seats · €4 / seat" while Shield is on 418 laptops. Monitor is billed on 430 seats but installed on 412, although the site says you pay per "Seat with Monitor installed".
- **Who pays for credits.** The site says "Billed to you, not the client". The dashboard says "usage is billed to that client" and "its usage is billed to Acme Corp".
- **Included credits.** The site says 3,000 a month under 50 seats, plus 10,000 for every 250 seats above that. That formula does not obviously produce Acme's "20,000 credits included each month" at 430 seats.
- **When an agent goes live.** The site home says "Agents that beat the client's best people go live". The dashboard says agents are "proven when they pass 85%", and they go live at 88–91% against "your best people: 94%".
- **Timeline.** The site says the Blueprint comes after 30 days of Monitor. The dashboard Blueprint is "Built from 18 days of real work", and in the new state Monitor shows "Learning · day 18 of 30".
- **Credits don't move.** The balance is 16,836 in the brand-new state and 16,835 after four test labs and six agents were built. At the site's rates that build work alone is about 14,000 credits. The usage panel shows no build or agent-action lines.
- **Who can reveal a name.** The site says "Only the client's DPO can approve showing a name". The Teams page says "unless an admin reveals them", the Shield footnote says "unless an admin reveals names", and the Privacy page says "Admin plus data protection officer".
- **Blueprint money values.** The Blueprint says "Money values appear once agents are tested, on the Forecast", but its "Plan and return" tab shows "€432k a year" and a value on every row.
- **RMM list.** The site lists 5 RMMs. The install screen lists 10, including ConnectWise Automate, Kaseya VSA and Jamf, so the site undersells.
- **Small inconsistencies.** "PROCESSES ANALYSED 12" sits next to a filter that says "All 13". Shield's "PEOPLE USING AI 368 / 412" uses Monitor's laptop count, not Shield's 418. In the brand-new state the knowledge base is already at "v5 · Draft · 4 changes since v4".
- **Client view.** Credits are hidden from the client, yet the client can still press "Run forecast" and "Send v5 to every test lab", both of which spend credits. The "Partner view / Client view" toggle is still visible at the top of the client screen.

---

## 1. Dale: founder-CEO, 25-person US MSP (about 80 SMB clients, 10–150 seats, ConnectWise Manage + Automate)

**First take:** "Barry is an AI-leak detector we push from Automate and bill per laptop, with a 'find work for AI robots' upsell I'll probably never sell."

**Walkthrough.** I'd show three screens: Shield "Alerts and AI tools", the Quarterly review and the partner "Your clients" grid. The Shield alert "Python script emails a customer export to a personal Gmail" sells itself; I'd put that slide in front of every owner I have. The QBR page has my logo, three numbers and editable recommendations, which is exactly the length my clients will read. I'd hide Process Intelligence. "sims.zendesk.ticket(has_reply=True)" and "kb.aop('AOP-114') → verifier: rubric" on a client-facing map is developer junk. I'd also hide the Blueprint's nine KPIs ("Objective alignment 71%", "Capacity balance 58%"), because my 30-seat plumbing-supply client doesn't have objectives, he has a truck schedule. What confused me is that the site says "lead with Shield", but the dashboard home says "Find the work AI can take" and Shield isn't one of the four steps. My techs will ask what step 1 is.

Good news: ConnectWise Automate is on the install screen. It's not on the website, so I almost didn't take the meeting.

**Pitch:** "Your people are already pasting customer info into ChatGPT on personal accounts, and your cyber insurance renewal is going to ask about it. Give us two weeks: we'll show you which AI tools are in use, what data left, and which apps can read your files. Then we watch it every month and handle anything that pops, like your other alerts."

**Client objections.** The 10–30 seat shops will say "Is this another monitoring thing on my laptop? I already pay you for security." The 100+ seat ones will say "We banned ChatGPT, so why would we need this?" (they didn't really ban it). Owner-operators will ask "What does it cost me in plain dollars?"

**What's missing.** USD pricing, because everything is in euros. I need seat sync into ConnectWise Manage *agreements*, not just a "ticket per alert". I need alert noise controls so Shield doesn't flood my board. And I need a SOC 2 report, because ISO 27001 doesn't mean much to my insurer.

**Land and expand.** I'd lead with the free 14-day assessment on my 20 best clients, convert maybe 12 to Shield, and add Monitor at a handful of 100+ seat clients. RL at €450 an agent is a 2028 problem for my base.

**Commercials.** Shield at €4 list is about $4.30. My average client is about 40 devices, so at Registered 20% that's roughly $35 a month of margin per client. That doesn't cover one tech touching one ticket. I'll set my own price at $8–9 a device, and that's the only way it works. On credits: Shield never uses them, good. If credits ever hit a Shield-only client I'm out.

**Scores.** Coherence 6. Resale-ability 6 overall, 7 for Shield alone. Intent: **Maybe**. It flips to Yes with USD pricing, ConnectWise Manage agreement sync, and a SOC 2 Type II report.

**Top 3 fixes**
1. Make the dashboard home and step numbers start with Shield, so the site and the console tell my techs the same story.
2. Publish USD list prices and add ConnectWise Automate to the site's logo strip.
3. Strip code (`proc-…`, `sims.…`) from every page a client can see.

---

## 2. Priya: CEO, 180-person UK MSP (mid-market, 200–2,000 seats, Datto RMM + Autotask, already sells Copilot readiness)

**First take:** "Barry is measured evidence for the Copilot business case we already sell, bolted to a shadow-AI detector, priced like a perpetual seat licence when it should be a project."

**Walkthrough.** I'd show clients the Blueprint "What AI can take" view, the Shield AI tools list and the Quarterly review. The Shield tools table, with "Microsoft Copilot · Company SSO · 180" next to "ChatGPT (personal) · Personal accounts · 37", is the slide my vCIOs have wanted for a year. So is "Personal ChatGPT use rises on days the Enterprise workspace hits its message cap", which is a real insight. I'd show Forecast only to a COO who's already bought in. I'd hide the knowledge base versioning ("Send v5 to every test lab", "4 behind v5"), because that's Barry's plumbing, not my client's problem. What confused me: Plan and return says "€432k a year", but the Overview tab says money values only appear "once agents are tested". The site says the Blueprint arrives after 30 days, yet the demo built it from 18. My consultants will be asked which one is true.

**Pitch:** "Before you buy another 500 Copilot licences, let us measure, from real activity rather than a survey, which teams have work Copilot or an agent can actually take, and what is already leaking into personal AI accounts. You'll have a board-ready case in about six weeks, with your own numbers, and we refresh it every quarter."

**Client objections.** Public sector and housing associations will say the DPIA and ICO monitoring-at-work guidance mean their DPO takes three months. Financial services will ask "Where do the AI models run, and who are the sub-processors?" Every CFO will ask "Why do I keep paying £8 a seat after you've told me the answer?"

**What's missing.** GBP pricing. A Copilot-specific view: licence use against the Blueprint, and oversharing in SharePoint. Distributor listing (we buy through TD SYNNEX and Pax8). An Autotask *contract* sync, not just tickets. I'd also want a project-mode SKU for Monitor.

**Land and expand.** I'd lead with Monitor as "Copilot readiness with evidence", sold as a fixed-fee 60-day engagement, with Shield bundled into the managed security tier. Then RL on one or two processes at clients past 500 seats.

**Commercials.** Monitor at €9 a seat for a 1,200-seat client is €10,800 a month, and nobody will pay that forever for a readiness report. Give me 60 days at €9, then €2–3 a seat to keep it running. Shield at €4 is fine at my scale, since I'd reach Platinum (3,000+) inside a year. On credits: Acme spent 2,910 of 3,165 credits on "Questions from AI tools". That's unbounded and hard to quote. Bundle a fixed allowance into RL, and don't make my clients see a meter.

**Scores.** Coherence 6. Resale-ability 5 overall, 7 for Shield alone. Intent: **Maybe**. It flips with a project-priced Monitor SKU, GBP pricing, and a Copilot licence-utilisation view.

**Top 3 fixes**
1. Add a "Readiness project" SKU for Monitor (fixed 60-day fee), then a low run-rate price.
2. Settle who pays for credits. The site and the billing page contradict each other, and my finance team will catch it.
3. Add a Copilot tab to the Blueprint: licensed users, active users, and hours Copilot could take by team.

---

## 3. Matthias: managing director, 60-person German MSP (Mittelstand manufacturers; works councils and GDPR in every deal)

**First take:** "Barry is employee-activity analytics with an AI-security front door. The paperwork is better than most, but the site promises a works-council shortcut that isn't legally true here."

**Walkthrough.** I'd show the Privacy page (compliance pack "EN · DE · NL", "Hosted in the EU (Frankfurt)", "No team is shown with fewer than 10 people") and Shield's "AI tools" list. I would hide the knowledge base and Teams from any Betriebsrat, and frankly from the client admin too. "EMP-A41's way of Updating service tickets", "Barry suggests … Expert · 72% automation potential", "6 experts set the best path" and "your best people: 94%" are individual performance comparisons. Under §87(1) no. 6 BetrVG that is exactly what the works council blocks, pseudonym or not. In a 12-person department, "EMP-B19 · SDR · Sales" is not anonymous. The worst sentence is on the site: Shield "can start while Monitor waits for that agreement". Shield logs per-person alerts about data leaving, so it is also a technical device capable of monitoring behaviour. Any German labour lawyer will tell my client it needs a Betriebsvereinbarung too.

**Pitch:** "Honestly, I can't pitch the full line yet. For Shield, after the works council signs: 'NIS2 makes management personally responsible for cyber risk. Uncontrolled AI is a new leak channel. With settings your Betriebsrat approved, we'll show you which AI tools are used and which company data goes into them, without reading content, and we'll handle the alerts.'"

**Client objections.** The Betriebsrat will ask about performance monitoring, small groups and who sees names. The DPO will ask which AI models are behind the "zero data retention" claim, and about third-country transfers when clients "ask questions from Claude or ChatGPT". The owner-manager will say "Half my people are on the shop floor without laptops, so what does 'work observed' even cover?" Engineering firms will ask about CAD and IP (the demo's "CAD export uploaded to an unapproved AI tool" will land well).

**What's missing.** A German UI, not only German PDFs. A NIS2 Article 21 mapping. A named sub-processor list for the AI models. Listing at ALSO or TD SYNNEX. A works-council mode that removes every "best people" and "expert" comparison.

**Land and expand.** I'd land Shield with a works-council agreement and a NIS2 framing. Monitor only at firms with a cooperative council and 150+ office seats. RL much later, and only for back-office (invoice matching in SAP is a real fit).

**Commercials.** Euro pricing suits me. 20% at Registered is thin for the legal and compliance hours each deal costs me, roughly two days of my time per Betriebsvereinbarung. I'd want a paid onboarding fee I can charge, or Barry co-funding it. Credits are too abstract for a German Kaufmann: give me a fixed monthly package per client.

**Scores.** Coherence 5. Resale-ability 3 overall, 4 for Shield alone. Intent: **No** for now. It flips to Maybe if the "Shield without works council" claim goes, every individual comparison comes out of the client-facing screens, and the UI ships in German.

**Top 3 fixes**
1. Rewrite the site's works-council paragraph: Shield also needs an agreement in Germany. Ship a Shield-only Betriebsvereinbarung template.
2. Remove "EMP-xxx's way", "Expert", and "your best people" from every client-facing screen. Use "reference path" instead.
3. Make one name-reveal rule (DPO approval) and state it the same way on the site, Teams, Shield and Privacy.

---

## 4. Rob: CEO, PE-backed MSP roll-up (1,200 staff, 15 acquired brands, EBITDA targets)

**First take:** "Barry is a nice single-MSP console with an attach-able security SKU, but it isn't built for a 15-brand platform, and the footer literally says 'Experimental concept'."

**Walkthrough.** For a client I'd use the Quarterly review and Shield, nothing else. For my operating partners, the "Your clients" grid ("MONTHLY REVENUE €15,128 · YOUR MARGIN €4,538") is the right idea at the wrong altitude. I need brand, then client, then site, with a consolidated P&L and attach rate per brand. I'd hide Forecast's "LIFT FROM COMPANY CONTEXT +34 pts · 51% without Barry". That's vendor marketing living in my client's dashboard. What confused me: the billing table charges Acme 430 seats for Shield when 418 laptops have it. The site says per device and the screen says per seat. In a roll-up, that discrepancy times 120,000 endpoints is a finance escalation every month.

**Pitch:** standardised across all brands. "We've added AI risk to your managed security. Within two weeks you'll see every AI tool in use and any company data going into personal accounts. It's monitored 24/7 alongside your other alerts and reported in your quarterly review."

**Client objections.** Mid-market clients will say "Our Microsoft E5 and Defender already do this." The site's Purview answer helps, but brands need a one-page comparison. Regulated clients will ask "Is the vendor SOC 2 Type II, and will they be around in three years?" Cost-cutters will ask "Why is AI governance an extra line item?"

**What's missing.** A multi-level partner hierarchy with per-brand white-label (one "NW" logo isn't enough). An API and data export to my warehouse. SSO plus SCIM for 1,200 staff. SOC 2 Type II. An enterprise MSA with price protection. Consolidated invoicing by brand. A partner tier above Platinum, because "3,000 or more" seats is one of my smaller brands.

**Land and expand.** Shield across all 15 brands as a standard line in the security bundle, to drive attach rate. Monitor as a vCIO upsell in the top three brands. RL I won't underwrite until there are live references.

**Commercials.** I want a committed-volume deal: 45–50% off list, or a flat €1.75–2.00 per device on Shield at 100k+ devices, with MDF. Credits are variable COGS that I can't forecast, and EBITDA hates that. Fold them into the agent price or cap them platform-wide. Per-action credits on top of €450 per live agent is double-dipping. Acme's three AP agents did 1,842 tasks in a week, which is roughly another €370 a month in credits.

**Scores.** Coherence 6. Resale-ability 4 overall, 6 for Shield alone. Intent: **Maybe, pilot only** (two brands, Shield). It flips with a multi-brand console, SOC 2 Type II, removing "Experimental concept", and an enterprise price card.

**Top 3 fixes**
1. Build a brand > client hierarchy in the partner console, with per-brand logo, billing and margin roll-up.
2. Publish SOC 2 Type II and an enterprise volume tier. Remove "Experimental concept" from the footer.
3. Drop per-action credits on live agents, and bill Shield on installed devices, as the site says.

---

## 5. Karen: owner, 40-person vertical MSP (accounting and law firms, 15–120 seats; US)

**First take:** "Barry is the confidentiality alarm my law and CPA clients need for AI. The other two products are built for companies ten times their size."

**Walkthrough.** I'd show Shield end to end: alerts, AI tools, "Apps with access", Policy. The demo even has "Personal Claude account used on a client matter · Brightwell Legal". That is the exact nightmare of every managing partner I serve. "An alert records only the type of data detected, never the data itself" is the sentence my clients' general counsel will want in writing. I'd show the Quarterly review. I'd hide Teams, Blueprint and Forecast. Telling a law firm "4,200 h/wk could go to AI" means telling them to cut billable hours. For a 22-seat firm like the demo's "Harlow & Finch Accountants", the "Smallest team shown: 10 people" rule merges everyone into one or two blobs. What confused me: the privacy page says "Hosted in the EU (Frankfurt)", but the site says I can choose the US. My clients will want to see "US" on that screen.

**Pitch:** "Your clients trust you with privileged and confidential information. Right now someone in your firm is probably pasting a client document into a personal ChatGPT account, and under ABA Opinion 512 [or the FTC Safeguards Rule for CPAs] that's your problem, not theirs. In two weeks we'll show you exactly which AI tools are used, flag client data going into personal accounts, and give you the evidence your malpractice carrier and your clients will ask for."

**Client objections.** Law firms will say "Partners won't accept anything watching their laptops" and "Does this read privileged content?" CPA firms will say "Not during busy season, don't install anything January to April" and "Does this help our WISP and IRS 4557 obligations?" Small firms of 15–25 seats will say "$5 a laptop for a report I read once a quarter?"

**What's missing.** USD pricing and a US-hosted demo. SOC 2 Type II. A ready-made AI acceptable-use policy for law and accounting (Shield checks a policy, so give me one to start from). An evidence export for cyber-insurance questionnaires. A Shield bundle priced for firms under 50 seats.

**Land and expand.** Shield on nearly every client, with a written AI policy and an annual staff attestation as a "confidentiality compliance" package. Monitor maybe at two or three 100-seat CPA firms. RL possibly for client-intake or AP at the bigger accounting firms, but not at €450 an agent for a 20-seat office. Agent builds also cost 3,000 credits, and that's exactly the full month of included credits for a firm under 50 seats.

**Commercials.** Per-device Shield is the right unit. I'd charge $9–12 a device bundled with policy and reporting. Over my roughly 2,100 managed seats I'd land at Silver (25%). Credits don't matter to me if I stay Shield-first, and I'd want a contractual promise that Shield never touches them.

**Scores.** Coherence 7. Resale-ability 5 overall, 8 for Shield alone. Intent: **Yes, for Shield only**. Monitor and RL flip only with a small-firm mode and a "capacity, not headcount" framing for billable-hour businesses.

**Top 3 fixes**
1. Add a legal and accounting policy template plus a one-click "evidence for your insurer / client audit" PDF in Shield.
2. Make the client home adapt to what the client owns. A Shield-only firm should see AI risk first, not "Find the work AI can take" with dashes.
3. USD pricing, a US-hosted demo tenant, and SOC 2 Type II.

---

## Group synthesis

**Recurring "Barry is…" readings.** Four of five described Barry first as an **AI-leak or shadow-AI detector pushed from the RMM** (Dale, Rob, Karen, and Matthias as the "front door"). The work-analytics and agents story came second, as an upsell they doubt they can sell to their base. Only Priya led with Monitor, as "evidence for the Copilot business case". Matthias read Monitor as **employee-activity analytics**, not readiness.

**Best resale pitch (Karen):** "Your clients trust you with privileged and confidential information. Right now someone in your firm is probably pasting a client document into a personal ChatGPT account, and under ABA Opinion 512 that's your problem. In two weeks we'll show you exactly which AI tools are used, flag client data going into personal accounts, and give you the evidence your malpractice carrier and your clients will ask for." It works because it names a specific fear, a rule and a deliverable. The site's own 30-second pitch is good but generic.

**Top 5 fixes for the MSP channel, ranked**
1. **One story, one order.** Make Shield step 1 in the dashboard (sidebar order, step numbers, home headline), matching the site. A Shield-only client's home should lead with AI risk. Raised by Dale, Karen, Priya and Rob.
2. **Fix the commercial plumbing.** Credits are "billed to you" on the site but "billed to that client" in the product. Shield is "per device" on the site but "per seat" in billing. Bill installed counts. Make the credit balance actually move. Remove per-action credits on live agents, or fold builds into the RL price. Raised by Rob, Priya, Dale and Karen.
3. **Clean up the client view.** Remove `proc-`/`sims.`/`kb.aop` code, the credit-spending buttons ("Run forecast", "Send v5"), the vendor marketing ("+34 pts lift") and the visible view toggle. Add white-label beyond one logo, including per-brand for roll-ups. Raised by Dale, Priya, Rob and Matthias.
4. **Tell the truth on privacy.** Drop "Shield can start while Monitor waits" for German works councils. Remove "EMP-xxx's way", "Expert" and "your best people" from client-facing screens. Use one name-reveal rule (DPO). Add a small-firm mode for clients under 75 seats. Raised by Matthias, Karen and Priya.
5. **Local commercial readiness.** USD and GBP price cards, SOC 2 Type II, distributor listing (Pax8, TD SYNNEX, ALSO), remove "Experimental concept", a project SKU for Monitor, and an enterprise tier above Platinum. Raised by Dale, Priya, Rob, Karen and Matthias.

**Rename, cut or make partner-only**
- Rename "Barry RL" to "Barry Agents", and "Process Intelligence" to "Process maps" (the site's own words).
- Make Knowledge Base versioning, test-lab slugs, Forecast's "lift" panel and the extra Blueprint KPIs partner-only.
- Make Teams' people list and best-practice "EMP-xxx's way" admin-only, or cut them for works-council clients.
- Put the credits counter and "Connect AI tools" behind partner or admin roles only.

| Persona | Coherence | Resale-ability | Intent | "Barry is…" |
|---|---|---|---|---|
| Dale (US, 25 staff, SMB) | 6 | 6 [Shield 7] | Maybe | an AI-leak detector we push from Automate and bill per laptop, with an agents upsell I'll rarely sell |
| Priya (UK, 180 staff, mid-market) | 6 | 5 [Shield 7] | Maybe | measured evidence for the Copilot business case, plus shadow-AI detection, priced like a perpetual seat licence when it should be a project |
| Matthias (DE, 60 staff, Mittelstand) | 5 | 3 [Shield 4] | No | employee-activity analytics with an AI-security front door, and a works-council shortcut that isn't true in Germany |
| Rob (PE roll-up, 15 brands) | 6 | 4 [Shield 6] | Maybe (pilot only) | a good single-MSP console with an attachable security SKU, not yet built for a multi-brand platform |
| Karen (US, 40 staff, legal and accounting) | 7 | 5 [Shield 8] | Yes (Shield only) | the confidentiality alarm my law and CPA clients need for AI; the other two products are for bigger companies |
