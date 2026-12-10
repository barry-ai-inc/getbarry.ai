# Crew of agents: how it fits Barry

Reference: crewmate-ai.framer.website (a Framer demo). We take the ideas, not the copy, names or art.

## The idea in one line

Crewmate sells agents you hire. Barry can say something Crewmate can't: **every agent in your crew was learned from a real working day, and tested before it touched real work.**

The crew is the output of Barry's chain: Observe → Blueprint → Process Intelligence → RL Environments → Agents.

## Features worth adapting

| Crewmate idea | Barry version | Where |
|---|---|---|
| "The shift": a scrolled day, hour by hour | One observed AP day. Each hour shows what Barry recorded (metadata only) and which agent it becomes | Home, chapter 06 (**built**) |
| Named agents with coloured cursors in the product | Role-named agents (Intake, Entry, Chaser) with cursors and a live activity feed | Home figure (**built**), dashboard Crew page |
| "Your call": send / pay / delete waits for approval | Autonomy comes from the data: low variance → works alone; threshold → asks above limit; outbound message → asks before send; high variance → stays human | Home step 4 (**built**), Agents page, dashboard |
| "On the record" log | An action log per agent, with "who approved" on every decision | Agents page, dashboard |
| Weekly shift report | Crew report: tasks, approvals, hours back, redo rate, signed off by the process owner | Dashboard |
| Build your crew (pick agents, see the price) | Pick from the agents Barry proposed, see the credit estimate (uses billing.js pricing) | Packages → AI Automation, dashboard billing |
| FAQ answered by agents | Optional, fun: FAQ answers signed by the agent they concern | Agents page |

Skip: social-proof counters like "2,412 crews", fake customer quotes, human first names for agents. Role names keep the message "agents alongside your people", not "replacing Maria".

## How Barry turns clicks into a crew

From Barry Monitor metadata (apps, timing, sequences, never content):

1. **Find repeated paths.** The same N-step app sequence, run many times a day.
2. **Score each path:**
   - repetition (runs a day)
   - rule-based share (how often the path is identical)
   - wait time (handoffs to other people)
   - variance (how often the path differs)
3. **Map to a role:**
   - repeated intake or filing → Intake
   - structured entry → Entry
   - waiting on people → Chaser
   - high variance → human checkpoint
4. **Set autonomy from the same scores.** Hard limits (money, outbound messages, deletes) always ask first.
5. **Test before rollout.** Run the crew in the RL environment, grade it against the expert path, then go live.

### Demo data shape (data.js)

```js
crew: [{ key: "intake", name: "Intake", role: "Reads & files", color: "#3E73BE",
  process: "Accounts payable", learnedFrom: { runsPerDay: 31, days: 30, steps: 4 },
  tools: ["outlook", "sharepoint"], autonomy: "alone",          // alone | asks_above_limit | asks_before_send
  status: "graded", score: 0.94, hoursBack: 4.2 }]               // drafted | simulating | graded | live
```

## Implementation phases

1. **Home "The shift"** (done). index.html chapter 06, `.shift` in site.css, scroll logic in site.js.
2. **Dashboard Crew page** (done: `#/crew`, under AI Automation; `pages.crew` in app.js, `crews` in data.js). It holds:
   - a roster card per agent;
   - a status pipeline: Drafted → Simulating → Graded → Live;
   - an approvals queue;
   - a live activity feed;
   - the weekly crew report.

   The home Packages card for AI Automation counts crew agents by stage (drafted, simulating, graded, live) and links to "Open your crew".
3. **Agents page.** Add a "Meet the crew" roster, the autonomy rules table, and the record filtered by agent.
4. **Packages / billing.** Add a "Build your crew" picker with a credit estimate.
5. **Real product.** Derive the crew from Monitor data using the scoring above. Keep pseudonymised, team-level views.

## Guardrails

- Metadata only: no screenshots, keystrokes or message content. Every log line on the site has to be something Barry could really record.
- The employee is pseudonymised ("AP specialist 14"), and the person's view stays private by default.
- Figures are demo data for Acme Corp, labelled as illustrative.
