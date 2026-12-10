/* Barry dashboard v2: six plain views over Barry Monitor data. Vanilla JS, hash router. */
(() => {
  const D = window.BARRY2;
  const { icon } = window.BARRY_ICONS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n) => Math.round(n).toLocaleString("en-GB");
  const f1 = (n) => (Math.round(n * 10) / 10).toLocaleString("en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const money = (v) => D.org.currency + (v >= 1000 ? fmt(v / 1000) + "k" : fmt(v));
  const sum = (a, f) => a.reduce((t, x) => t + f(x), 0);
  const WEEKS = 4.33;

  /* ── Vocabulary ─────────────────────────────────────── */
  const TIER = { code: "Script", agent: "AI agent", person: "Person" };
  const STATUS = { idea: ["Idea", 0], env: ["In environment", 1], eval: ["In evaluation", 2], live: ["Live", 3] };
  const STAGES = ["Idea", "Environment", "Evaluation", "Live"];
  const LOGO = { Zendesk: "zendesk", SAP: "sap", HubSpot: "hubspot", Jira: "jira", Salesforce: "salesforce", Slack: "slack",
    Teams: "teams", Workday: "workday", Gmail: "gmail", Claude: "claude", ChatGPT: "openai", Cursor: "cursor", "Microsoft 365": "microsoft" };
  const TILE = { Outlook: "#1F6FC5", Excel: "#1D7044", DocuSign: "#4C4C9D", Chrome: "#4F86D0" };

  /* ── Derived data: everything comes from the observed steps ── */
  const W = D.workflows.map((w) => {
    const min = sum(w.steps, (s) => s[2]);
    const autoMin = sum(w.steps.filter((s) => s[1] !== "person"), (s) => s[2]);
    const hours = (w.runs * min) / 60, back = (w.runs * autoMin) / 60;
    return { ...w, min, autoMin, hours, back, pct: autoMin / min, value: back * D.org.rate * WEEKS };
  });
  const byId = Object.fromEntries(W.map((w) => [w.id, w]));

  const state = { team: "All", sort: "back", paused: false, client: "claude", scope: "all", timers: [] };
  const teamsIn = () => (state.team === "All" ? D.teams : D.teams.filter((t) => t.name === state.team));
  const wfIn = () => (state.team === "All" ? W : W.filter((w) => w.team === state.team));

  /* ── Small building blocks ──────────────────────────── */
  const app = (name, withName = true) => {
    const l = LOGO[name];
    const mark = l ? `<img src="assets/logos/${l}.svg" alt="">` : `<i style="background:${TILE[name] || "#837A70"}">${esc(name[0])}</i>`;
    return `<span class="ap${withName ? "" : " solo"}" title="${esc(name)}">${mark}${withName ? `<span>${esc(name)}</span>` : `<span class="sr">${esc(name)}</span>`}</span>`;
  };
  const tier = (t) => `<span class="tier t-${t}"><i></i>${TIER[t]}</span>`;
  const status = (s) => `<span class="status s-${s}">${STATUS[s][0]}</span>`;
  const track = (s) => {
    const n = STATUS[s][1];
    return `<span class="track" aria-label="${STATUS[s][0]}">${STAGES.map((x, i) => `<i class="${i < n ? "done" : i === n ? "now" : ""}" title="${x}"></i>`).join("")}</span>`;
  };
  const card = (title, sub, body, extra = "") =>
    `<section class="card ${extra}"><header class="card-h"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ""}</div></header>${body}</section>`;
  const kpi = (label, value, note, cls = "") => `<div class="kpi ${cls}"><span>${label}</span><b>${value}</b><small>${note}</small></div>`;
  const dot = (s) => `<span class="dot d-${s}"></span>`;
  const hex = (n) => Array.from({ length: n }, () => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("");
  const srcLogo = (s) => `<img src="${s.logo ? `assets/logos/${s.logo}.svg` : "assets/img/barry-monogram.png"}" alt="">`;

  /* ── Shell ──────────────────────────────────────────── */
  const NAV = [
    { group: "Insights", items: [
      ["overview", "Overview", "home", "What Barry has learned about how Acme works, on one page."],
      ["workflows", "Workflows", "branch", "The work Barry has seen, ranked by where the time goes."],
      ["automations", "Automations", "spark", "What to automate first, and how far each build has got."]] },
    { group: "Build", items: [
      ["agents", "Agents", "agent", "Agents trained on your workflows, and what they did today."]] },
    { group: "Barry Monitor", items: [
      ["capture", "Capture", "capture", "Is the sensor healthy, and what is it recording right now?"],
      ["privacy", "Privacy", "shield", "What Barry Monitor records, what it never records, and the rules you set."]] }
  ];
  const PAGES = Object.fromEntries(NAV.flatMap((g) => g.items.map((i) => [i[0], i])));
  const FILTERED = new Set(["overview", "workflows", "automations"]);

  function sidebar() {
    const o = D.org, live = sum(D.teams, (t) => t.people);
    $("#side").innerHTML = `
      <a class="brand" href="index.html" aria-label="Barry website"><img src="assets/img/barry-wordmark.png" alt="Barry"></a>
      <div class="org"><span class="org-mark">${o.initials}</span><span><b>${o.name}</b><small>${live} of ${o.seats} seats live</small></span></div>
      <nav aria-label="Dashboard">${NAV.map((g) => `<div class="nav-g"><span class="nav-l">${g.group}</span>${g.items.map(([id, label, ic]) =>
        `<a href="#/${id}" data-nav="${id}">${icon(ic, 18)}<span>${label}</span>${id === "capture" ? '<span class="live" title="Live"></span>' : ""}</a>`).join("")}</div>`).join("")}</nav>
      <div class="side-foot">
        <div class="pilot"><b>Pilot · day ${o.pilotDay} of ${o.pilotDays}</b><div class="bar"><i style="width:${(o.pilotDay / o.pilotDays) * 100}%"></i></div><small>Pilot review on day 30</small></div>
        <a class="side-link" href="index.html">${icon("back", 15)}Back to website</a>
        <a class="side-link" href="dashboard-v1.html">${icon("out", 15)}Previous dashboard</a>
      </div>`;
  }

  function topbar(id) {
    const [, label, , desc] = PAGES[id];
    const sel = FILTERED.has(id)
      ? `<label class="select"><span class="sr">Team</span><select id="team">${["All", ...D.teams.map((t) => t.name)].map((t) =>
        `<option value="${esc(t)}"${t === state.team ? " selected" : ""}>${t === "All" ? "All teams" : esc(t)}</option>`).join("")}</select>${icon("down", 14)}</label>` : "";
    return `<header class="top"><div><h1>${label}</h1><p>${desc}</p></div><div class="top-r">${sel}
      <span class="demo">Demo data</span>
      <button class="btn dark" data-act="connect">${icon("plug", 16)}Connect your AI</button></div></header>`;
  }

  /* ── Overview ───────────────────────────────────────── */
  function overview() {
    const T = teamsIn(), Wf = wfIn();
    const hours = sum(T, (t) => t.hours), people = sum(T, (t) => t.people), wfs = sum(T, (t) => t.workflows);
    const auto = Math.round(sum(T, (t) => t.hours * t.auto) / hours);
    const back = sum(Wf, (w) => w.back), value = back * D.org.rate * WEEKS;
    const ranked = [...Wf].sort((a, b) => b.back - a.back), big = ranked[0];
    const live = D.agents.find((a) => a.status === "live");

    let say;
    if (state.team === "All") {
      const top = [...D.teams].sort((a, b) => b.hours - a.hours);
      const share = Math.round(((top[0].hours + top[1].hours) / hours) * 100);
      say = `${top[0].name} and ${top[1].name} carry <b>${share}% of observed hours</b>. The biggest opportunity is <b>${big.name.toLowerCase()}</b>: about <b>${fmt(big.back)} hours a week</b> a script or agent could take. The ${live.name.toLowerCase()} answered <b>${fmt(live.runs)} questions</b> this week.`;
    } else {
      say = `${esc(state.team)} spends <b>${fmt(hours)} hours a week</b> across ${people} people, and <b>${auto}%</b> of it sits in steps a script or agent could do. Start with <b>${big.name.toLowerCase()}</b>: about ${fmt(big.back)} hours back a week.`;
    }

    const maxH = Math.max(...D.teams.map((t) => t.hours));
    const teamRows = D.teams.map((t) => {
      const w = (t.hours / maxH) * 100, on = state.team === "All" || state.team === t.name;
      return `<div class="tb-row${on ? "" : " dim"}"><span class="tb-name">${t.name}</span>
        <span class="tb-track"><span class="tb-bar" style="width:${w}%"><i class="a" style="flex:${t.auto}" data-tip="${t.name}: ${fmt((t.hours * t.auto) / 100)} h a script or agent could do (${t.auto}%)"></i><i class="m" style="flex:${100 - t.auto}" data-tip="${t.name}: ${fmt((t.hours * (100 - t.auto)) / 100)} h needs a person"></i></span></span>
        <span class="tb-v"><b>${fmt(t.hours)} h</b><small>${t.auto}% automatable</small></span></div>`;
    }).join("");

    const cand = ranked.slice(0, 5).map((w, i) => `<a class="cand" href="#/workflows/${w.id}">
      <span class="n">${i + 1}</span>
      <span class="c-name"><b>${w.name}</b><small>${w.team} · ${w.apps.join(", ")}</small></span>
      <span class="c-v"><b>${fmt(w.back)} h</b><small>a week</small></span>
      <span class="c-v"><b>${money(w.value)}</b><small>a month</small></span>
      ${status(w.status)}</a>`).join("");

    const seatsLive = sum(D.teams, (t) => t.people), events = sum(D.eventsPerHour, (x) => x);
    const pilot = [["Week 1", "Sensor live and the first blueprint", "done"], ["Week 2", "Process maps and the top ten opportunities", "done"],
      ["Week 3", "First environment, one agent in evaluation", "now"], ["Week 4", "Pilot review and rollout plan", "next"]];

    return `${topbar("overview")}
      <div class="say"><img src="assets/img/barry-monogram.png" alt=""><p>${say}</p></div>
      <div class="kpis">
        ${kpi("Hours observed", fmt(hours), `a week · ${people} people`)}
        ${kpi("Workflows mapped", wfs, state.team === "All" ? "across 6 teams" : "in " + esc(state.team))}
        ${kpi("Automatable time", auto + "%", "of observed hours")}
        ${kpi("Hours back identified", fmt(back) + " h", `a week · ${money(value)} a month`, "dark")}
      </div>
      <div class="grid g-5-7">
        ${card("Where does the time go?", "Observed hours a week, by team", `<div class="tb">${teamRows}</div>
          <div class="legend"><span><i class="a"></i>A script or agent could do it</span><span><i class="m"></i>Needs a person</span></div>`)}
        ${card("What should we automate first?", "Ranked by hours a script or agent could take back", `<div class="cands">${cand}</div>
          <a class="more" href="#/automations">All automations ${icon("arrow", 15)}</a>`)}
      </div>
      <div class="grid g-7-5">
        ${card("Is Barry Monitor healthy?", "Capture across the company, right now", `
          <div class="health">
            <div><span class="h-l">Seats live</span><b>${seatsLive} <small>of ${D.org.seats}</small></b><div class="bar"><i style="width:${(seatsLive / D.org.seats) * 100}%"></i></div></div>
            <div><span class="h-l">Events today</span><b>${fmt(events)}k</b><small class="muted">since midnight</small></div>
            <div><span class="h-l">Last event</span><b data-ago>just now</b><small class="muted">streaming</small></div>
          </div>
          <ul class="src-mini">${D.sources.map((s) => `<li>${srcLogo(s)}<span>${s.name}</span>${dot(s.status)}</li>`).join("")}</ul>
          <a class="more" href="#/capture">Open Barry Monitor ${icon("arrow", 15)}</a>`)}
        ${card("Where is the pilot?", `Day ${D.org.pilotDay} of ${D.org.pilotDays}`, `<ol class="steps">${pilot.map((p) => `<li class="${p[2]}"><span class="mk">${p[2] === "done" ? icon("check", 13) : ""}</span><div><b>${p[0]}</b><span>${p[1]}</span></div></li>`).join("")}</ol>`)}
      </div>`;
  }

  /* ── Workflows ──────────────────────────────────────── */
  const SORTS = [["back", "Hours back"], ["hours", "Hours a week"], ["pct", "Automatable"], ["runs", "Runs a week"], ["people", "People"]];
  function workflows(id) {
    if (id && byId[id]) return workflow(byId[id]);
    const Wf = [...wfIn()].sort((a, b) => b[state.sort] - a[state.sort]);
    const rows = Wf.map((w, i) => `<tr data-href="#/workflows/${w.id}" tabindex="0">
      <td class="n">${i + 1}</td>
      <td><b>${w.name}</b><small>${w.team}</small></td>
      <td class="num">${fmt(w.hours)}</td><td class="num">${fmt(w.runs)}</td><td class="num">${w.people}</td>
      <td><span class="pct"><span class="pbar"><i style="width:${w.pct * 100}%"></i></span>${Math.round(w.pct * 100)}%</span></td>
      <td class="num strong">${fmt(w.back)}</td>
      <td><span class="apps">${w.apps.map((a) => app(a, false)).join("")}</span></td></tr>`).join("");
    const H = D.handoffs.filter((h) => state.team === "All" || W.some((w) => w.team === state.team && w.apps.includes(h[0]) && w.apps.includes(h[1])));
    return `${topbar("workflows")}
      <div class="bar-row"><div class="seg" role="group" aria-label="Rank by"><span>Rank by</span>${SORTS.map(([k, l]) => `<button data-sort="${k}" aria-pressed="${state.sort === k}">${l}</button>`).join("")}</div>
        <span class="muted">Top ${Wf.length} of ${sum(teamsIn(), (t) => t.workflows)} workflows</span></div>
      <section class="card flush"><div class="tbl-wrap"><table class="tbl">
        <thead><tr><th></th><th>Workflow</th><th class="num">Hours a week</th><th class="num">Runs a week</th><th class="num">People</th><th>Automatable</th><th class="num">Hours back</th><th>Apps</th></tr></thead>
        <tbody>${rows}</tbody></table></div></section>
      ${H.length ? card("Where do people copy between apps?", "Hand copying Barry Monitor sees between two apps, each week", `<div class="hand">${H.map((h) => `<div class="h-row">
          <span class="pair">${app(h[0], false)}<span class="x">⇄</span>${app(h[1], false)}<b>${h[0]} and ${h[1]}</b></span>
          <span class="h-what">${h[4]}<small>Fix: ${h[5]}</small></span>
          <span class="c-v"><b>${h[2]} h</b><small>a week</small></span><span class="c-v"><b>${h[3]}</b><small>people</small></span></div>`).join("")}</div>`) : ""}`;
  }

  function workflow(w) {
    const max = Math.max(...w.steps.map((s) => s[2]));
    const by = { code: 0, agent: 0, person: 0 };
    w.steps.forEach((s) => (by[s[1]] += s[2]));
    const agent = D.agents.find((a) => a.workflow === w.id);
    const steps = w.steps.map((s, i) => `<div class="st">
      <span class="st-l">${String.fromCharCode(65 + i)}</span>
      <span class="st-t">${s[0]}</span>${tier(s[1])}
      <span class="st-bar"><i class="t-${s[1]}" style="width:${(s[2] / max) * 100}%"></i></span>
      <span class="st-v">${f1(s[2])} min</span></div>`).join("");
    return `${topbar("workflows")}
      <a class="back" href="#/workflows">${icon("back", 15)}All workflows</a>
      <div class="wf-head"><div><h2>${w.name}</h2><div class="wf-meta"><span>${w.team}</span>${w.apps.map((a) => app(a)).join("")}</div></div>${status(w.status)}</div>
      <div class="kpis">
        ${kpi("Hours a week", fmt(w.hours), `${f1(w.min)} min a run`)}
        ${kpi("Runs a week", fmt(w.runs), "observed, last 30 days")}
        ${kpi("People", w.people, "do this work")}
        ${kpi("Hours back", fmt(w.back) + " h", `a week · ${money(w.value)} a month`, "dark")}
      </div>
      <div class="grid g-8-4">
        ${card("How is it done today?", "Each step as Barry Monitor observed it, and who could do it", `<div class="sts">${steps}</div>
          <div class="st-total"><span>Total per run</span><b>${f1(w.min)} min</b></div>`)}
        ${card("What should we build?", "", `<p class="build">${w.build}</p>
          <div class="split" aria-label="Minutes per run by who does it">${["code", "agent", "person"].filter((t) => by[t]).map((t) => `<i class="t-${t}" style="flex:${by[t]}" data-tip="${TIER[t]}: ${f1(by[t])} min a run"></i>`).join("")}</div>
          <ul class="split-k">${["code", "agent", "person"].map((t) => `<li>${tier(t)}<b>${f1(by[t])} min</b></li>`).join("")}</ul>
          <div class="prog"><span class="h-l">Progress</span>${track(w.status)}<div class="prog-l">${STAGES.map((s) => `<span>${s}</span>`).join("")}</div></div>
          ${agent ? `<a class="more" href="#/agents">${esc(agent.name)} · ${agent.env} ${agent.version} ${icon("arrow", 15)}</a>` : ""}
          <p class="fine">Value assumes ${money(D.org.rate)} an hour and ${WEEKS} weeks a month.</p>`)}
      </div>`;
  }

  /* ── Automations ────────────────────────────────────── */
  function automations() {
    const Wf = [...wfIn()].sort((a, b) => b.back - a.back);
    const count = (s) => Wf.filter((w) => w.status === s).length;
    const rows = Wf.map((w, i) => `<tr data-href="#/workflows/${w.id}" tabindex="0">
      <td class="n">${i + 1}</td><td><b>${w.name}</b><small>${w.team}</small></td>
      <td class="num strong">${fmt(w.back)} h</td><td class="num">${money(w.value)}</td>
      <td class="build-c">${w.build}</td><td class="prog-c">${track(w.status)}<small>${STATUS[w.status][0]}</small></td></tr>`).join("");
    return `${topbar("automations")}
      <div class="kpis">
        ${kpi("Ideas", count("idea"), "ranked, not started")}
        ${kpi("In environment", count("env"), "being built and tested")}
        ${kpi("In evaluation", count("eval"), "scored on real cases")}
        ${kpi("Live", count("live"), "running with guardrails", "dark")}
      </div>
      <section class="card flush"><div class="tbl-wrap"><table class="tbl">
        <thead><tr><th></th><th>Workflow</th><th class="num">Hours back a week</th><th class="num">Value a month</th><th>Recommended build</th><th>Progress</th></tr></thead>
        <tbody>${rows}</tbody></table></div></section>
      <p class="fine">Value assumes ${money(D.org.rate)} an hour and ${WEEKS} weeks a month. Hours back count only the steps a script or agent could do.</p>`;
  }

  /* ── Agents ─────────────────────────────────────────── */
  function agents() {
    const live = D.agents.find((a) => a.status === "live");
    const cards = D.agents.map((a) => `<article class="card agent">
      <header class="ag-h"><div><h2>${a.name}</h2><span class="muted">${a.env} · ${a.version}</span></div>${status(a.status)}</header>
      <p class="ag-auto">${icon("person", 15)}${a.autonomy}</p>
      <div class="ag-k">
        <div><span class="h-l">${a.status === "live" ? "Runs this week" : "Test cases"}</span><b>${fmt(a.runs)}</b></div>
        <div><span class="h-l">Passes checks</span><b>${a.pass}%</b><div class="bar"><i style="width:${a.pass}%"></i></div></div>
        <div><span class="h-l">Sent to a person</span><b>${a.held || "None"}</b></div>
      </div>
      <a class="more" href="#/workflows/${a.workflow}">${byId[a.workflow].name} ${icon("arrow", 15)}</a></article>`).join("");
    return `${topbar("agents")}
      <div class="grid g-2">${cards}</div>
      <div class="grid g-8-4">
        ${card(`What did the ${live.name.toLowerCase()} do today?`, "Latest actions, each with a data trail back to the work it learned from", `<ol class="trail">${D.trail.map((t) => `<li>
          <span class="t-time">${t[0]}</span><span class="t-what">${t[1]}</span><span class="out o-${t[2]}">${t[2] === "done" ? "Done" : "Sent to a person"}</span></li>`).join("")}</ol>`)}
        ${card("Give your AI tools this context", "", `<p class="muted" style="margin:0 0 18px">Connect Claude, ChatGPT or Cursor to the whole blueprint, or to one environment, over MCP.</p>
          <div class="clients">${["Claude", "ChatGPT", "Cursor"].map((c) => app(c)).join("")}</div>
          <button class="btn dark wide" data-act="connect">${icon("plug", 16)}Connect your AI</button>`)}
      </div>`;
  }

  /* ── Capture (Barry Monitor) ────────────────────────── */
  function capture() {
    const seatsLive = sum(D.teams, (t) => t.people), seats = sum(D.teams, (t) => t.seats);
    const ev = D.eventsPerHour, maxE = Math.max(...ev), cur = ev.length - 1;
    const bars = ev.map((v, i) => `<span class="eb${i === cur ? " cur" : ""}" data-tip="${String(i).padStart(2, "0")}:00 · ${v}k events${i === cur ? " so far" : ""}"><i style="height:${Math.max(2, (v / maxE) * 100)}%"></i><em>${i % 3 === 0 || i === cur ? String(i).padStart(2, "0") : ""}</em></span>`).join("");
    const seatRows = D.teams.map((t) => `<tr><td>${t.name}</td><td class="num">${t.people} <span class="muted">of ${t.seats}</span></td>
      <td><span class="pbar wide"><i style="width:${(t.people / t.seats) * 100}%"></i></span></td></tr>`).join("");
    return `${topbar("capture")}
      <div class="kpis">
        ${kpi("Seats live", `${seatsLive} <small>of ${seats}</small>`, `${Math.round((seatsLive / seats) * 100)}% of laptops reporting`)}
        ${kpi("Events today", fmt(sum(ev, (x) => x)) + "k", "since midnight")}
        ${kpi("Apps seen", "186", "desktop and web, last 30 days")}
        ${kpi("Last event", "<span data-ago>just now</span>", "the sensor is streaming", "dark")}
      </div>
      <div class="grid g-7-5">
        ${card("How busy is capture today?", "Events an hour, in thousands", `<div class="ebars" role="img" aria-label="Events per hour today, peaking at ${maxE} thousand in the current hour">${bars}</div>`)}
        ${card("Which seats are reporting?", "Laptops with Barry Monitor, by team", `<table class="tbl mini"><tbody>${seatRows}</tbody></table>`)}
      </div>
      <section class="card">
        <header class="card-h"><div><h2>What is it recording right now?</h2><p>Live events. Window titles are hashed on the device and people are pseudonymous IDs.</p></div>
          <button class="btn" data-act="pause" aria-pressed="${state.paused}">${icon(state.paused ? "play" : "pause", 14)}<span>${state.paused ? "Resume" : "Pause"}</span></button></header>
        <div class="tbl-wrap"><table class="tbl stream"><thead><tr><th>Time</th><th>Event</th><th>App</th><th>Window</th><th>Person</th><th>Team</th><th class="num">Duration</th><th class="num">Clicks</th></tr></thead>
          <tbody id="stream">${Array.from({ length: 8 }, () => evRow()).reverse().join("")}</tbody></table></div>
      </section>
      ${card("Where does the data come from?", "The sensor, plus optional system connectors", `<div class="sources">${D.sources.map((s) => `<div class="src">
          ${srcLogo(s)}<div><b>${s.name}</b><small>${s.kind}</small></div><span class="src-n">${s.note}</span><span class="src-s">${dot(s.status)}${s.status[0].toUpperCase() + s.status.slice(1)}</span></div>`).join("")}</div>`)}`;
  }

  let clock = null;
  function evRow() {
    clock = new Date((clock ? clock.getTime() : Date.now() - 20000) + 400 + Math.random() * 2600);
    const [kind, appName] = D.eventKinds[Math.floor(Math.random() * D.eventKinds.length)];
    const team = D.teams[Math.floor(Math.random() * D.teams.length)].name;
    const dur = kind === "app_focus" ? 20 + Math.floor(Math.random() * 380) : 2 + Math.floor(Math.random() * 60);
    return `<tr><td class="mono">${clock.toTimeString().slice(0, 8)}</td><td><code>${kind}</code></td><td>${app(appName)}</td>
      <td class="mono muted">h(${hex(6)}…${hex(2)})</td><td class="mono muted">u_${hex(8)}</td><td>${team}</td>
      <td class="num">${dur} s</td><td class="num">${Math.floor(Math.random() * 24)}</td></tr>`;
  }

  /* ── Privacy ────────────────────────────────────────── */
  function privacy() {
    const rows = D.privacy.map((p) => `<div class="pv">
      <div><b>${p.t}</b><p>${p.d}</p></div>
      ${p.locked ? `<span class="lock">${icon("lock", 14)}Always on</span>`
        : `<button class="switch" role="switch" aria-checked="${p.on}" data-toggle="${p.k}" aria-label="${esc(p.t)}"><i></i></button>`}</div>`).join("");
    return `${topbar("privacy")}
      <div class="grid g-7-5">
        ${card("Capture rules", "Applied on the device, before anything leaves the laptop", `<div class="pvs">${rows}</div>`)}
        <div class="stack">
          ${card("Never observed", "Apps and sites Barry Monitor ignores completely", `<ul class="dnc">${D.doNotCapture.map((d) => `<li>${icon("eyeoff", 15)}<span>${d[0]}</span><small>${d[1]}</small></li>`).join("")}</ul>`)}
          ${card("What it records, and what it never does", "", `<div class="rec">
            <ul class="yes">${["App and window focus", "Clicks and navigation timing", "Window titles, hashed", "Form and record events"].map((x) => `<li>${icon("check", 14)}${x}</li>`).join("")}</ul>
            <ul class="no">${["Screenshots or recordings", "Keystrokes or typed text", "Email and message bodies", "Anything in excluded apps"].map((x) => `<li>${icon("x", 14)}${x}</li>`).join("")}</ul></div>`)}
        </div>
      </div>`;
  }

  /* ── Connect drawer (MCP) ───────────────────────────── */
  const CLIENTS = { claude: "Claude", chatgpt: "ChatGPT", cursor: "Cursor" };
  const SCOPES = [["all", "Whole company blueprint", ""], ["service", "acme-service-desk · v5", "/env/acme-service-desk"], ["finance", "acme-finance-ap · v2", "/env/acme-finance-ap"]];
  function connectBody() {
    const url = D.mcp.url + SCOPES.find((s) => s[0] === state.scope)[2];
    const snippet = state.client === "chatgpt" ? url : JSON.stringify({ mcpServers: { barry: { url } } }, null, 2);
    const how = { claude: "In Claude, open Settings, then Connectors, then Add custom connector. Or add this to your MCP config:",
      chatgpt: "In ChatGPT, open Settings, then Connectors, then Add custom connector, and paste this address:",
      cursor: "Add this to ~/.cursor/mcp.json:" }[state.client];
    return `<div class="cn-step"><span class="h-l">1 · Pick your AI</span><div class="cn-opts">${Object.entries(CLIENTS).map(([k, l]) =>
      `<button class="cn-o" data-client="${k}" aria-pressed="${state.client === k}">${app(l)}</button>`).join("")}</div></div>
      <div class="cn-step"><span class="h-l">2 · Choose what it can see</span><div class="cn-scopes">${SCOPES.map(([k, l]) =>
      `<button class="cn-s" data-scope="${k}" aria-pressed="${state.scope === k}"><i></i>${l}</button>`).join("")}</div></div>
      <div class="cn-step"><span class="h-l">3 · Add Barry</span><p class="muted">${how}</p><pre class="code"><code id="snippet">${esc(snippet)}</code></pre>
      <button class="btn dark wide" data-act="copy">${icon("doc", 15)}Copy</button></div>
      <p class="fine">Illustrative address. Sign-in uses your company single sign-on, and access is scoped to what you pick above.</p>`;
  }
  function openConnect() { $("#connect-body").innerHTML = connectBody(); document.body.classList.add("drawer-open"); $("#connect").setAttribute("aria-hidden", "false"); setTimeout(() => $("#connect .x").focus(), 50); }
  function closeConnect() { document.body.classList.remove("drawer-open"); $("#connect").setAttribute("aria-hidden", "true"); }

  /* ── Toast, tooltip ─────────────────────────────────── */
  let tt;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2400); }
  const tip = $("#tip");
  const showTip = (el, x, y) => { tip.textContent = el.dataset.tip; tip.classList.add("on"); const r = tip.getBoundingClientRect();
    tip.style.left = Math.min(innerWidth - r.width - 8, Math.max(8, x - r.width / 2)) + "px"; tip.style.top = Math.max(8, y - r.height - 12) + "px"; };
  document.addEventListener("mousemove", (e) => { const el = e.target.closest("[data-tip]"); el ? showTip(el, e.clientX, e.clientY) : tip.classList.remove("on"); });
  document.addEventListener("scroll", () => tip.classList.remove("on"), { passive: true });

  /* ── Live timers ────────────────────────────────────── */
  function startLive(page) {
    let last = Date.now();
    state.timers.push(setInterval(() => {
      if (page === "capture") {
        if (!state.paused) {
          const body = $("#stream");
          if (body) { body.insertAdjacentHTML("afterbegin", evRow()); body.firstElementChild.classList.add("new"); while (body.children.length > 10) body.lastElementChild.remove(); }
          last = Date.now();
        }
      } else if (Math.random() < 0.7) last = Date.now();
      const s = Math.round((Date.now() - last) / 1000);
      $$("[data-ago]").forEach((e) => (e.textContent = s < 2 ? "just now" : `${s} s ago`));
    }, 1400));
  }
  const stopLive = () => { state.timers.forEach(clearInterval); state.timers = []; };

  /* ── Router ─────────────────────────────────────────── */
  const VIEWS = { overview, workflows, automations, agents, capture, privacy };
  function route() {
    const [p, arg] = (location.hash.replace(/^#\/?/, "") || "overview").split("/");
    const page = VIEWS[p] ? p : "overview";
    stopLive(); closeConnect(); tip.classList.remove("on"); clock = null;
    $("#main").innerHTML = `<div class="page">${VIEWS[page](arg)}</div>`;
    $$("[data-nav]").forEach((a) => (a.dataset.nav === page ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    document.title = `${PAGES[page][1]} · Barry`;
    window.scrollTo(0, 0);
    startLive(page);
  }

  /* ── Events ─────────────────────────────────────────── */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act],[data-href],[data-sort],[data-client],[data-scope],[data-toggle]");
    if (!el) return;
    if (el.dataset.href) { if (e.target.closest("a")) return; location.hash = el.dataset.href; return; }
    if (el.dataset.sort) { state.sort = el.dataset.sort; route(); return; }
    if (el.dataset.client) { state.client = el.dataset.client; $("#connect-body").innerHTML = connectBody(); return; }
    if (el.dataset.scope) { state.scope = el.dataset.scope; $("#connect-body").innerHTML = connectBody(); return; }
    if (el.dataset.toggle) {
      const p = D.privacy.find((x) => x.k === el.dataset.toggle); p.on = !p.on;
      el.setAttribute("aria-checked", p.on); toast(`${p.on ? "Turned on" : "Turned off"} in this demo. Nothing is sent.`); return;
    }
    const act = el.dataset.act;
    if (act === "connect") openConnect();
    if (act === "close") closeConnect();
    if (act === "copy") { navigator.clipboard?.writeText($("#snippet").textContent).then(() => toast("Copied"), () => toast("The browser blocked copying")); }
    if (act === "pause") { state.paused = !state.paused; el.setAttribute("aria-pressed", state.paused); el.innerHTML = `${icon(state.paused ? "play" : "pause", 14)}<span>${state.paused ? "Resume" : "Pause"}</span>`; }
  });
  document.addEventListener("change", (e) => { if (e.target.id === "team") { state.team = e.target.value; route(); } });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("drawer-open")) closeConnect();
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("tr[data-href]")) { e.preventDefault(); location.hash = e.target.dataset.href; }
  });

  sidebar();
  window.addEventListener("hashchange", route);
  route();
})();
