/* Barry dashboard, version 2.
   Same data as version 1 (data.js), shown more simply: a menu with Barry's four steps, one list, one inspector.
   1 Blueprint and 2 Processes are Barry Monitor. 3 RL environments and 4 Agents are Barry RL. Barry Shield sits apart. */
(() => {
  "use strict";
  const D = window.BARRY, BP = D.blueprint;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n, d = 0) => Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const lc = (t) => String(t).charAt(0).toLowerCase() + String(t).slice(1);
  const k = (n) => (n >= 1000 ? fmt(n / 1000, 1) + "k" : fmt(n));
  const eur = (n) => (n >= 1e6 ? `€${fmt(n / 1e6, 1)}M` : n >= 1000 ? `€${fmt(n / 1000, 0)}k` : `€${fmt(n)}`);
  const perYear = (h) => h * BP.hourCost * BP.weeks;

  const I = {
    monitor: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><path d="M12 8v8M8 12h8"/>',
    rl: '<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9Z"/><path d="M4.5 7.7 12 12l7.5-4.3M12 12v9"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/>',
    tools: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 12h6M12 9v6"/>'
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

  /* ── Model ───────────────────────────────────────────── */
  const KINDS = Object.fromEntries(BP.kinds.map(([id, name, color, d]) => [id, { id, name, color, d }]));
  const POSTURES = [["cautious", "Cautious"], ["balanced", "Balanced"], ["bold", "Bold"]];
  const END = {
    agent: ["Agent runs it", "#26245A", 0.9], rules: ["Automate with rules", "#3F3C99", 0.85], signoff: ["Agent leads, person signs off", "#6C69D6", 0.6],
    assist: ["Person leads, AI assists", "#B4B2EC", 0.25], human: ["Keep it human", "#C9C7D6", 0], remove: ["Remove the step", "#71717A", 1]
  };
  const procById = Object.fromEntries(D.processes.map((p) => [p.id, p]));
  const crewByProc = Object.fromEntries(D.crews.map((c) => [c.process, c]));
  const fc = D.forecast.byProcess;
  const BAR = 0.85;
  const STAGES = {
    live:    { label: "Live", sub: "AI agents running", dot: "var(--sage-500)" },
    ready:   { label: "Ready to go live", sub: "passed its RL environment", dot: "var(--indigo)" },
    testing: { label: "In an RL environment", sub: "agents practising", dot: "var(--ember-500)" },
    mapped:  { label: "Mapped", sub: "no RL environment yet", dot: "var(--ink-400)" },
    mapping: { label: "Mapping", sub: "Barry Monitor is still learning", dot: "var(--paper-500)" }
  };
  const procs = D.processes.map((p) => {
    const hours = p.runs && p.avg ? (p.runs * p.avg) / 60 : 0, crew = crewByProc[p.id];
    let stage = "mapped";
    if (p.status === "analysing") stage = "mapping";
    else if (crew) stage = "live";
    else if (p.env && p.env.status === "live" && (p.env.pass || 0) >= BAR) stage = "ready";
    else if (p.env && p.env.status === "building") stage = "testing";
    return { ...p, hours, take: hours * (p.auto || 0) / 100, crew, stage, f: fc[p.id], saved: crew ? crew.hours : 0 };
  });
  const members = D.crews.flatMap((c) => c.members.map((m) => ({ ...m, crew: c, id: `m:${c.key}-${m.key}` })));
  const queue = D.crews.flatMap((c) => c.queue.map((q) => ({ ...q, id: `q:${q.id}`, crew: c, member: c.members.find((m) => m.key === q.who) })));
  const configs = D.agents.map((a) => ({ ...a, id: `cfg:${a.id}`, envObj: D.environments.find((e) => e.id === a.env) }));
  const SEC = D.security;

  /* ── State ───────────────────────────────────────────── */
  const TABS = ["blueprint", "processes", "rl", "agents", "shield"];
  const state = { tab: "blueprint", bpView: "activities", shView: "alerts", posture: 1, sel: {}, sub: "overview", done: new Set() };
  const fromHash = () => { const h = location.hash.replace("#", ""); state.tab = TABS.includes(h) ? h : "blueprint"; };
  const selKey = () => state.tab + (state.tab === "blueprint" ? ":" + state.bpView : state.tab === "shield" ? ":" + state.shView : "");
  const openQueue = () => queue.filter((q) => !state.done.has(q.id));

  /* ── Menu ────────────────────────────────────────────── */
  function side() {
    const o = D.org;
    const a = (tab, lead, label, n, alert) => `<a href="#${tab}" class="${state.tab === tab ? "on" : ""}"${state.tab === tab ? ' aria-current="page"' : ""}>${lead}<span>${label}</span><span class="n${alert && n ? " alert" : ""}">${n}</span></a>`;
    const step = (i) => `<span class="step-n">${i}</span>`;
    const prod = (ic, name, line) => `<div class="prod"><span class="pm">${icon(ic)}</span><span><b>${name}</b><small>${line}</small></span></div>`;
    $("#side").innerHTML = `
      <div class="brand"><span class="brand-mark">${esc(o.initials)}</span><span><b>${esc(o.name)}</b><small>${fmt(o.seats)} seats · Barry</small></span></div>
      <button class="search" type="button" aria-label="Search">Search<kbd>⌘K</kbd></button>
      <div>${prod("monitor", "Barry Monitor", "Find the work AI can take")}
        <nav class="nav">${a("blueprint", step(1), "Blueprint", BP.activities.length)}${a("processes", step(2), "Processes", procs.length)}</nav></div>
      <div>${prod("rl", "Barry RL", "Prove agents, then run them")}
        <nav class="nav">${a("rl", step(3), "RL environments", D.environments.length + procs.filter((p) => p.env).length)}${a("agents", step(4), "Agents", openQueue().length || members.length, openQueue().length > 0)}</nav></div>
      <div>${prod("shield", "Barry Shield", "Protect how people use AI")}
        <nav class="nav">${a("shield", icon("tools"), "Alerts and AI tools", SEC.findings.filter((f) => f.state !== "resolved").length, true)}</nav></div>
      <div class="side-foot">
        <div class="pilot">
          <div class="row"><span>Pilot day</span><b>${o.pilotDay} / ${o.pilotDays}</b></div>
          <div class="bar"><i style="width:${Math.round((o.pilotDay / o.pilotDays) * 100)}%"></i></div>
          <div class="row"><span>Laptops reporting</span><b>${o.seatsLive} / ${o.seats}</b></div>
        </div>
        <div class="me"><span class="av">${esc(D.user.initials)}</span><span><b>${esc(D.user.name)}</b>${esc(D.user.role)}</span></div>
      </div>`;
  }

  /* ── List building blocks ────────────────────────────── */
  const row = (id, title, sub, cells) => `<li><button class="row-item${state.sel[selKey()] === id ? " sel" : ""}" data-id="${esc(id)}" type="button">
      <span class="t"><b>${esc(title)}</b><small>${sub}</small></span>${cells.join("")}</button></li>`;
  const group = (color, label, n, sub) => `<div class="group"><span class="dot" style="background:${color}"></span>${esc(label)} · ${n}${sub ? `<small>${esc(sub)}</small>` : ""}</div>`;
  const ul = (html) => `<ul class="rows">${html}</ul>`;
  const num = (v, unit = "", cls = "") => `<span class="num ${cls}">${v}${unit ? `<em> ${unit}</em>` : ""}</span>`;
  const score = (v) => (v == null ? num("—", "", "dim") : num(fmt(v, 2), "", v >= BAR ? "good" : "warn"));
  const badge = (color, label) => `<span class="badge"><i style="background:${color}"></i>${esc(label)}</span>`;
  const seg = (name, opts, cur) => `<div class="seg" role="tablist">${opts.map(([v, l]) => `<button type="button" data-seg="${name}" data-v="${v}" class="${cur === v ? "on" : ""}">${esc(l)}</button>`).join("")}</div>`;
  const page = ({ crumb, btn, ey, title, lede, stats, extra = "", cols, body, foot }) => `
    <div class="top"><div class="crumb">${esc(D.org.name)} <span>/</span> <b>${esc(crumb)}</b></div>${btn || ""}</div>
    <section class="card">
      <div class="card-head"><span class="ey">${ey}</span><h1>${esc(title)}</h1>${lede ? `<p>${lede}</p>` : ""}</div>
      <div class="stats">${stats.map(([v, l]) => `<div><b>${v}</b><span>${esc(l)}</span></div>`).join("")}</div>
      ${extra}
      <div class="cols" aria-hidden="true">${cols.map((c) => `<span>${esc(c)}</span>`).join("")}</div>
      ${body}
    </section>${foot ? `<p class="foot-note">${foot}</p>` : ""}`;

  /* ── Views ───────────────────────────────────────────── */
  const VIEWS = {
    /* 1 · Blueprint: where the hours go and what AI can take */
    blueprint: {
      items() {
        if (state.bpView === "teams") return BP.teams.map(([name, hours, mix]) => ({ id: `t:${name}`, name, hours, mix }));
        if (state.bpView === "apps") return BP.apps.map(([name, hours]) => ({ id: `app:${name}`, name, hours }));
        return BP.activities.map(([name, proc, kind, hours, ends], i) => ({ id: `a:${i}`, name, proc: procById[proc], kind: KINDS[kind], hours, ends }));
      },
      list() {
        const p = POSTURES[state.posture][0], items = this.items();
        let cols, body;
        if (state.bpView === "teams") {
          cols = ["Team", "Hours / wk", "Share", "Kinds of work"];
          body = ul(items.map((t) => row(t.id, t.name, `${fmt(t.mix[0])}% execution · ${fmt(t.mix[3])}% decisions`,
            [num(fmt(t.hours), "h"), num(fmt((t.hours / BP.observed) * 100, 0), "%"), `<span class="mix">${t.mix.map((v, i) => `<i style="width:${v}%;background:${BP.kinds[i][2]}"></i>`).join("")}</span>`])).join(""));
        } else if (state.bpView === "apps") {
          cols = ["App", "Hours / wk", "Share", "Processes"];
          body = ul(items.map((a) => { const n = procs.filter((x) => (x.apps || []).includes(a.name)).length;
            return row(a.id, a.name, `${fmt(perYear(a.hours) / 1e6, 1)}M € of time a year`, [num(fmt(a.hours), "h"), num(fmt((a.hours / BP.observed) * 100, 0), "%"), num(n || "—")]); }).join(""));
        } else {
          cols = ["Activity", "Hours / wk", "AI can take", "Becomes"];
          body = BP.kinds.map(([kid, kname, color, d]) => { const acts = items.filter((a) => a.kind.id === kid); if (!acts.length) return "";
            return group(color, kname, acts.length, d) + ul(acts.map((a) => { const e = END[a.ends[state.posture]];
              return row(a.id, a.name, `${esc(a.proc ? a.proc.name : "")} · ${esc(a.proc ? a.proc.team : "")}`,
                [num(fmt(a.hours), "h"), num(fmt(a.hours * e[2], 0), "h", e[2] >= 0.6 ? "good" : ""), badge(e[1], e[0])]); }).join("")); }).join("");
        }
        return page({ crumb: "blueprint", ey: "Step 1 · Barry Monitor", title: "Blueprint",
          lede: `Where your teams&rsquo; hours go, which work AI can take, and what it is worth. Built from ${fmt(D.org.seatsLive)} laptops since ${esc(BP.baselineDay)}.`,
          btn: `<span>${seg("posture", POSTURES.map(([v, l], i) => [String(i), l]), String(state.posture))}</span>`,
          stats: [[`${fmt(BP.observed)} h`, "observed a week"], [`${fmt(BP.ready)} h`, "AI can take a week"], [eur(perYear(BP.ready)), "worth a year"], [`€${BP.hourCost}`, "per hour, loaded"]],
          extra: `<div class="insights">${BP.hidden.map(([b, s, m]) => `<div class="insight"><b>${esc(b)}</b><span>${esc(s)}</span><small>${esc(m)}</small></div>`).join("")}</div>
            ${seg("bp", [["activities", `Activities · ${BP.activities.length}`], ["teams", `Teams · ${BP.teams.length}`], ["apps", `Apps · ${BP.apps.length}`]], state.bpView)}`,
          cols, body, foot: `AI posture: <b>${POSTURES[state.posture][1]}</b>. Change it at the top right to see what each activity should become. Hours are valued at €${BP.hourCost} an hour over ${BP.weeks} working weeks.` });
      },
      insp(it) {
        if (state.bpView === "teams") {
          return frame("Team", `${fmt((it.hours / BP.observed) * 100, 0)}% of observed work`, it.name, pill("var(--ink-900)", "Shown by team, never by person"),
            `<div class="kpis">${kpi("Hours / wk", fmt(it.hours), "observed")}${kpi("Worth / yr", eur(perYear(it.hours)), `at €${BP.hourCost} an hour`)}</div>
            <div class="sec-h">Kinds of work</div><div class="kindbar">${it.mix.map((v, i) => `<div><span>${esc(BP.kinds[i][1])}</span><span class="bar"><i style="width:${v}%;background:${BP.kinds[i][2]}"></i></span><span class="num">${v}%</span></div>`).join("")}</div>
            <div class="sec-h">Processes in this team</div><ul class="list">${procs.filter((p) => p.team === it.name).map((p) => `<li><span>${esc(p.name)}</span><span class="num">${p.hours ? fmt(p.hours, 0) + " h/wk" : esc(STAGES[p.stage].label)}</span></li>`).join("") || "<li><span>None mapped yet</span></li>"}</ul>`);
        }
        if (state.bpView === "apps") {
          const ps = procs.filter((x) => (x.apps || []).includes(it.name));
          return frame("App", `${fmt((it.hours / BP.observed) * 100, 0)}% of observed work`, it.name, pill("var(--ink-900)", "App usage only"),
            `<div class="kpis">${kpi("Hours / wk", fmt(it.hours), "time spent in this app")}${kpi("Worth / yr", eur(perYear(it.hours)), `at €${BP.hourCost} an hour`)}</div>
            <div class="sec-h">Processes that use it</div><ul class="list">${ps.map((p) => `<li><span>${esc(p.name)}</span><span class="num">${esc(p.team)}</span></li>`).join("") || "<li><span>No mapped process yet</span></li>"}</ul>`);
        }
        const e = END[it.ends[state.posture]];
        return frame("Activity", `${esc(it.kind.name)} · ${esc(it.proc ? it.proc.team : "")}`, it.name, pill(e[1], e[0]),
          `<div class="kpis">${kpi("Hours / wk", fmt(it.hours), "observed")}${kpi("AI can take", `${fmt(it.hours * e[2], 0)} h`, `${Math.round(e[2] * 100)}% of it`, e[2] >= 0.6)}
            ${kpi("Worth / yr", eur(perYear(it.hours * e[2])), "if AI takes it")}${kpi("Kind of work", esc(it.kind.name), esc(lc(it.kind.d)))}</div>
          <div class="sec-h">What it should become, by AI posture</div>
          <ul class="list">${POSTURES.map(([v, l], i) => `<li><span>${l}${i === state.posture ? '<span class="tag">chosen</span>' : ""}</span><span>${badge(END[it.ends[i]][1], END[it.ends[i]][0])}</span></li>`).join("")}</ul>
          ${it.proc ? `<div class="sec-h">Part of</div><div class="note"><b>${esc(it.proc.name)}</b> · ${esc(it.proc.team)}. ${it.proc.runs ? `${fmt(it.proc.runs)} runs a week, ${fmt(it.proc.avg, 1)} minutes each.` : ""}</div>
          <div class="actions"><button class="btn dark" type="button" data-go="processes" data-id="${esc(it.proc.id)}">Open the process</button></div>` : ""}`);
      }
    },

    /* 2 · Processes: each process mapped from real work */
    processes: {
      items: () => procs,
      list() {
        const body = ["live", "ready", "testing", "mapped", "mapping"].map((st) => { const ps = procs.filter((p) => p.stage === st); if (!ps.length) return "";
          return group(STAGES[st].dot, STAGES[st].label, ps.length, STAGES[st].sub) + ul(ps.map((p) => row(p.id, p.name, `${esc(p.team)} · ${p.people} people${p.apps ? " · " + esc(p.apps.join(", ")) : ""}`,
            [p.stage === "mapping" ? num(`${p.progress}%`, "", "dim") : score(p.env ? p.env.pass : null), num(p.hours ? fmt(p.hours, 0) : "—", "h/wk"),
             p.stage === "live" ? num(fmt(p.saved, 1), "h saved", "good up") : num(p.take ? fmt(p.take, 0) : "—", "h AI can take")])).join("")); }).join("");
        const tot = (f) => procs.reduce((a, p) => a + f(p), 0);
        return page({ crumb: "processes", ey: "Step 2 · Barry Monitor", title: "Processes",
          lede: "Each process mapped from real work: the usual path, the exceptions and the hours behind it. Grouped by how far each one has come.",
          btn: '<button class="btn" type="button" data-toast="Barry Monitor is mapping a new process. It shows up here within a day.">Map a process</button>',
          stats: [[fmt(procs.length), "processes"], [`${fmt(tot((p) => p.hours))} h`, "of work a week"], [`${fmt(tot((p) => p.take))} h`, "AI can take a week"], [`${fmt(tot((p) => p.saved), 1)} h`, "saved a week"]],
          cols: ["Process", "RL score", "Work", "AI can take"], body });
      },
      insp(p) {
        const st = STAGES[p.stage], f = p.f;
        const next = { live: ["Open its agents", "agents"], ready: ["Approve go-live plan", "golive"], testing: ["Open its RL environment", "rl"], mapped: ["Build an RL environment", "build"], mapping: ["Still mapping", ""] }[p.stage];
        const note = {
          live: () => `<b>${p.crew.members.length} agents</b> run this process and saved <b>${fmt(p.saved, 1)} h</b> last week, measured against the 30-day baseline. A person keeps: ${esc(lc(p.crew.human.keeps))}`,
          ready: () => `Passed its RL environment at <b>${fmt(p.env.pass, 2)}</b> against a pass mark of ${fmt(BAR, 2)}.${f ? ` A person still checks: <b>${esc(f.check)}</b>.` : ""}`,
          testing: () => `The RL environment is being built: <b>${p.env.verified} of ${p.env.tasks}</b> practice tasks checked.`,
          mapped: () => `Mapped from <b>${fmt(p.runs)} runs a week</b>, ${fmt(p.auto)}% of it rule or pattern based. Next: build an RL environment so agents can practise.`,
          mapping: () => `Barry Monitor is still learning this process: <b>${p.progress}%</b> of the way to a full map.`
        }[p.stage]();
        let body;
        if (state.sub === "steps" && p.steps) {
          const li = ([n, r, m, h]) => `<li><span>${esc(n)}${h ? '<span class="tag">person</span>' : ""}</span><span class="num">${fmt(r)} runs · ${fmt(m, 1)} min</span></li>`;
          body = `<div class="sec-h">Usual path</div><ul class="list">${p.steps.map(li).join("")}</ul>${p.variants ? `<div class="sec-h">Exceptions</div><ul class="list">${p.variants.map(li).join("")}</ul>` : ""}`;
        } else if (state.sub === "knowledge" && p.km) {
          const chips = (xs) => `<div class="chips">${xs.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>`;
          body = `<div class="sec-h">Systems</div>${chips(p.km.systems)}<div class="sec-h">Roles</div>${chips(p.km.roles)}<div class="sec-h">Documents</div><ul class="list">${p.km.docs.map((d) => `<li><span>${esc(d)}</span></li>`).join("")}</ul><div class="sec-h">Data it uses</div>${chips(p.km.data)}`;
        } else {
          body = `<div class="kpis">
              ${kpi("Work / wk", p.hours ? `${fmt(p.hours, 0)} h` : "—", p.runs ? `${fmt(p.runs)} runs · ${fmt(p.avg, 1)} min` : "")}
              ${kpi(p.stage === "live" ? "Saved / wk" : "AI can take", p.stage === "live" ? `${fmt(p.saved, 1)} h` : p.take ? `${fmt(p.take, 0)} h` : "—", p.auto ? `${p.auto}% of the work` : "", p.stage === "live")}
              ${kpi("RL score", p.env && p.env.pass != null ? fmt(p.env.pass, 2) : "—", f && p.env && p.env.pass != null ? `range ${fmt(f.sim - f.band, 2)}–${fmt(f.sim + f.band, 2)}` : `pass mark ${fmt(BAR, 2)}`, p.env && p.env.pass >= BAR)}
              ${kpi("People", fmt(p.people), p.supers ? `${p.supers} super users` : "")}
            </div>
            <div class="sec-h">Barry&rsquo;s four steps</div>
            ${checks([[true, "In the Blueprint", "1"], [p.stage !== "mapping", "Process mapped", "2"], [p.stage === "live" || p.stage === "ready", "Passed its RL environment", "3"], [p.stage === "live", "Agents live, with approvals", "4"]])}
            <div class="sec-h">Barry&rsquo;s note</div><div class="note">${note}</div>
            <div class="actions"><button class="btn dark" type="button" data-act="${next[1]}" data-id="${esc(p.id)}"${next[1] ? "" : " disabled"}>${esc(next[0])}</button></div>`;
        }
        const t = [["overview", "Overview"]]; if (p.steps) t.push(["steps", "Steps"]); if (p.km) t.push(["knowledge", "Knowledge"]);
        return frame("Process", `${esc(p.team)} · analysed ${esc(p.analysed)}`, p.name, pill(st.dot, st.label), tabs(t) + body);
      }
    },

    /* 3 · RL environments: safe copies where agents practise and are graded */
    rl: {
      items: () => [...D.environments.map((e) => ({ ...e, id: `env:${e.id}`, kind: "company" })), ...procs.filter((p) => p.env).map((p) => ({ ...p, id: `pe:${p.id}`, kind: "process" }))],
      list() {
        const its = this.items(), co = its.filter((x) => x.kind === "company"), pe = its.filter((x) => x.kind === "process");
        const stDot = { live: "var(--sage-500)", building: "var(--ember-500)", draft: "var(--ink-400)" };
        const body = group("var(--ink-900)", "Team environments", co.length, "one per team, holding its processes") + ul(co.map((e) => row(e.id, e.title, `${esc(e.workflows.join(", "))}`,
            [score(e.pass), num(`${e.verified}/${e.tasks}`, "tasks"), e.status === "building" ? num(`${e.progress}%`, "built", "warn") : num(fmt(e.hoursBack, 1), "h/wk possible")])).join(""))
          + [["live", "Process environments · passed or live"], ["building", "Process environments · building"], ["draft", "Process environments · draft"]].map(([s, l]) => { const ps = pe.filter((p) => p.env.status === s); if (!ps.length) return "";
            return group(stDot[s], l, ps.length) + ul(ps.map((p) => row(p.id, p.name, `${esc(p.env.id)} · ${esc(p.env.version)}`,
              [score(p.env.pass), num(`${p.env.verified}/${p.env.tasks}`, "tasks"), p.f ? num(`+${fmt((p.f.sim - p.f.sim0) * 100, 0)}`, "pts", "good") : num("—", "", "dim")])).join("")); }).join("");
        return page({ crumb: "rl-environments", ey: "Step 3 · Barry RL", title: "RL environments",
          lede: "Barry RL uses reinforcement learning: agents practise on a safe copy of each process, are graded on every try, and pass only when they match your team. Nothing touches your real systems.",
          stats: [[fmt(its.length), "environments"], [fmt(D.forecast.episodes), "practice runs"], [fmt(D.forecast.shadowRuns), "dry runs, nothing sent"], [fmt(BAR, 2), "pass mark"]],
          cols: ["Environment", "Score", "Checked", "Gain or hours"], body });
      },
      insp(it) {
        if (it.kind === "company") {
          return frame("Team environment", `${esc(it.id.slice(4))} · ${esc(it.version)} · ${esc(it.built)}`, it.title, pill(it.status === "live" ? "var(--sage-500)" : it.status === "building" ? "var(--ember-500)" : "var(--ink-400)", it.status === "live" ? "Live" : it.status === "building" ? `Building · ${it.progress}%` : "Draft"),
            `<div class="kpis">${kpi("Score", it.pass != null ? fmt(it.pass, 2) : "—", `pass mark ${fmt(BAR, 2)}`, it.pass >= BAR)}${kpi("Tasks checked", `${it.verified}/${it.tasks}`, `${Math.round((it.verified / it.tasks) * 100)}% ready`)}
              ${kpi("Agents", fmt(it.agents), "configured here")}${kpi("Hours / wk", fmt(it.hoursBack, 1), "AI could take")}</div>
            <div class="sec-h">Look-alike apps</div><div class="chips">${it.apps.map(([n]) => `<span class="chip">${esc(n)}</span>`).join("")}</div>
            <div class="sec-h">Processes inside</div><ul class="list">${it.workflows.map((w) => { const p = procs.find((x) => x.name === w); return `<li><span>${esc(w)}</span><span class="num">${p && p.env ? (p.env.pass != null ? fmt(p.env.pass, 2) : esc(p.env.status)) : "—"}</span></li>`; }).join("")}</ul>`);
        }
        const p = it, f = p.f, e = p.env;
        return frame("Process environment", `${esc(e.id)} · ${esc(e.version)}`, p.name, pill(e.status === "live" ? "var(--sage-500)" : e.status === "building" ? "var(--ember-500)" : "var(--ink-400)", e.status === "live" ? "Passed" : e.status === "building" ? "Building" : "Draft"),
          `<div class="kpis">${kpi("Score", e.pass != null ? fmt(e.pass, 2) : "—", `pass mark ${fmt(BAR, 2)}`, e.pass >= BAR)}${kpi("Tasks checked", `${e.verified}/${e.tasks}`, `${Math.round((e.verified / e.tasks) * 100)}% ready`)}
            ${f ? kpi("Expected live", fmt(f.real, 2), `± ${fmt(f.band, 2)}`) : ""}${f ? kpi("Dry runs", fmt(f.shadow), f.seen != null ? `seen ${fmt(f.seen, 2)} in real systems` : "not started") : ""}</div>
          ${f ? `<div class="sec-h">With and without your rules</div><div class="compare">
            <div><span>Without your rules</span><span class="bar"><i class="ghost" style="width:${f.sim0 * 100}%"></i></span><span class="num">${fmt(f.sim0, 2)}</span></div>
            <div><span>With your rules</span><span class="bar"><i style="width:${f.sim * 100}%"></i></span><span class="num good">${fmt(f.sim, 2)}</span></div>
            <div><span>Expected live</span><span class="bar"><i class="sage" style="width:${f.real * 100}%"></i></span><span class="num">${fmt(f.real, 2)}</span></div></div>
            <div class="sec-h">A person still checks</div><div class="note">${esc(f.check)}</div>` : ""}
          ${p.tasks ? `<div class="sec-h">Practice tasks</div><div class="code">${p.tasks.map(([n, c]) => `<span><em>${esc(n)}</em> ${esc(c)}</span>`).join("")}</div>` : ""}
          <div class="actions"><button class="btn" type="button" data-go="processes" data-id="${esc(p.id)}">Open the process</button></div>`);
      }
    },

    /* 4 · Agents: the agents that passed, what they ask a person, and how they are set up */
    agents: {
      items: () => [...openQueue(), ...members, ...configs],
      list() {
        const auto = { alone: "Works alone", limit: "Asks above a limit", send: "Asks before sending" };
        const oq = openQueue();
        const body = (oq.length ? group("var(--coral-600)", "Waiting for you", oq.length, "agents stop and ask when something is over a limit or new") + ul(oq.map((q) => row(q.id, `${q.member.name} ${q.title}`, `${esc(q.why)} · decided by ${esc(q.crew.owner)}`,
            [num(fmt(q.member.score, 2)), num("—", "", "dim"), badge("var(--coral-600)", "Waiting for you")])).join("")) : "")
          + D.crews.map((c) => group("var(--sage-500)", c.name, c.members.length, `${c.team} · ${fmt(c.hours, 1)} h a week saved · owner: ${c.owner}`) + ul(c.members.map((m) => row(`m:${c.key}-${m.key}`, m.name,
            `${esc(m.role)} · ${esc(m.tools.join(", "))}`, [score(m.score), num(fmt(m.hours, 1), "h/wk", "good"), badge(m.autonomy === "alone" ? "var(--sage-500)" : "var(--ember-500)", auto[m.autonomy])])).join(""))).join("")
          + group("var(--indigo)", "Agent setup", configs.length, "model, access, approvals and guardrails") + ul(configs.map((a) => row(a.id, a.name, `${esc(a.model)} · ${esc(a.envObj ? a.envObj.title : a.env)}`,
            [score(a.score), num(fmt(a.runs), "runs"), badge(a.status === "evaluation" ? "var(--indigo)" : "var(--ember-500)", a.status === "evaluation" ? "Being evaluated" : "Training")])).join(""));
        const rep = (f) => D.crews.reduce((a, c) => a + c.report[f], 0);
        return page({ crumb: "agents", ey: "Step 4 · Barry RL", title: "Agents",
          lede: "Agents that passed their RL environment, working with your approvals and limits. Barry builds and runs them, or you connect your own. Every action is logged.",
          stats: [[fmt(members.length), "agents live"], [`${fmt(D.crews.reduce((a, c) => a + c.hours, 0), 1)} h`, "saved a week"], [fmt(rep("tasks")), "tasks this month"], [fmt(rep("approvals")), "approvals by people"]],
          cols: ["Agent", "Score", "Saved", "How it works"], body });
      },
      insp(it) {
        if (it.id.startsWith("q:")) {
          const done = state.done.has(it.id);
          return frame("Approval", `${esc(it.crew.name)} · decided by ${esc(it.crew.owner)}`, `${it.member.name} ${it.title}`, pill(done ? "var(--sage-500)" : "var(--coral-600)", done ? "Decided" : "Waiting for you"),
            `<div class="sec-h">Why it stopped</div><div class="note">${esc(it.why)}</div>
            <div class="sec-h">The agent</div><div class="note"><b>${esc(it.member.name)}</b> · ${esc(it.member.role)}. ${esc(it.member.does)}</div>
            <div class="actions">${done ? "" : `<button class="btn dark" type="button" data-act="approve" data-id="${esc(it.id)}">Approve</button><button class="btn" type="button" data-act="decline" data-id="${esc(it.id)}">Decline</button>`}</div>`);
        }
        if (it.id.startsWith("cfg:")) {
          return frame("Agent setup", `${esc(it.model)} · ${esc(it.envObj ? it.envObj.title : it.env)}`, it.name, pill(it.status === "evaluation" ? "var(--indigo)" : "var(--ember-500)", it.status === "evaluation" ? "Being evaluated" : "Training"),
            `<div class="kpis">${kpi("Score", fmt(it.score, 2), `pass mark ${fmt(BAR, 2)}`, it.score >= BAR)}${kpi("Runs", fmt(it.runs), "in its RL environment")}</div>
            <div class="sec-h">Learned from</div><div class="note">${esc(it.learnedFrom)}</div>
            <div class="sec-h">Skills</div><div class="chips">${it.skills.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>
            <div class="sec-h">Access</div><ul class="list">${it.access.map(([a, b]) => `<li><span>${esc(a)}</span><span class="num">${esc(b)}</span></li>`).join("")}</ul>
            <div class="sec-h">Asks a person</div><ul class="list">${it.approvals.map(([a, who, on]) => `<li><span>${esc(a)}${on ? "" : '<span class="tag off">off</span>'}</span><span class="num">${esc(who)}</span></li>`).join("")}</ul>
            <div class="sec-h">Guardrails</div>${checks(it.guardrails.map(([g, on]) => [on, g]))}`);
        }
        const m = it, auto = { alone: "Works alone", limit: `Asks above a limit: ${m.limit || ""}`, send: "Asks before it sends" };
        const log = m.crew.activity.filter(([w]) => w === m.key).map(([, t]) => t);
        return frame("Agent", `${esc(m.crew.name)} · ${esc(m.crew.team)}`, m.name, pill("var(--sage-500)", "Live"),
          `<div class="kpis">${kpi("Score", fmt(m.score, 2), `pass mark ${fmt(BAR, 2)}`, m.score >= BAR)}${kpi("Saved / wk", `${fmt(m.hours, 1)} h`, "against the 30-day baseline", true)}</div>
          <div class="sec-h">What it does</div><div class="note">${esc(m.does)}</div>
          <div class="sec-h">Learned from</div><div class="note">${esc(m.learned)}</div>
          <div class="sec-h">Signals</div><ul class="list">${m.signals.map(([a, b]) => `<li><span>${esc(a)}</span><span class="num">${esc(b)}</span></li>`).join("")}</ul>
          ${log.length ? `<div class="sec-h">Today</div><ul class="list">${log.map((t) => `<li><span>${esc(t.charAt(0).toUpperCase() + t.slice(1))}</span></li>`).join("")}</ul>` : ""}
          <div class="sec-h">Limits</div>${checks([[true, auto[m.autonomy]], [true, "Every action is logged"], [true, `A person keeps: ${lc(m.crew.human.keeps)}`]])}
          <div class="sec-h">Works in</div><div class="chips">${m.tools.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>`);
      }
    },

    /* Barry Shield: separate product */
    shield: {
      items() { return state.shView === "tools" ? SEC.tools : SEC.findings; },
      list() {
        const sevC = { critical: "var(--coral-700)", high: "var(--coral-500)", medium: "var(--ember-500)", low: "var(--ink-400)" };
        let body, cols;
        if (state.shView === "tools") {
          cols = ["Tool", "People", "Sessions", "Policy"];
          body = [["approved", "var(--sage-500)", "Approved"], ["tolerated", "var(--ember-500)", "Tolerated"], ["unapproved", "var(--coral-600)", "Not approved"]].map(([s, c, l]) => { const ts = SEC.tools.filter((t) => t.status === s); if (!ts.length) return "";
            return group(c, l, ts.length) + ul(ts.map((t) => row(t.id, t.name, `${esc(t.kind)} · ${esc(t.account)}`, [num(fmt(t.users)), num(k(t.sessions), "/mo"), badge(c, `${t.trend >= 0 ? "+" : ""}${t.trend}% this month`)])).join("")); }).join("");
        } else {
          cols = ["Alert", "Severity", "When", "Tool"];
          body = [["open", "Open"], ["investigating", "Investigating"], ["resolved", "Resolved"]].map(([s, l]) => { const fs = SEC.findings.filter((f) => f.state === s); if (!fs.length) return "";
            return group(s === "open" ? "var(--coral-600)" : s === "investigating" ? "var(--ember-500)" : "var(--sage-500)", l, fs.length) + ul(fs.map((f) => row(f.id, f.title, `${esc(f.id)} · ${esc(f.emp)}`,
              [num(esc(f.sev), "", f.sev === "critical" || f.sev === "high" ? "bad" : ""), num(esc(f.at)), badge(sevC[f.sev], f.tool || f.area)])).join("")); }).join("");
        }
        return page({ crumb: "shield", ey: "Barry Shield · a separate product", title: "Alerts and AI tools",
          lede: `Which AI tools people use, on which accounts, checked against your ${esc(SEC.policy.name)} ${esc(SEC.policy.version)}. Prompt and file content is never stored.`,
          stats: [[fmt(SEC.findings.filter((f) => f.state === "open").length), "open alerts"], [fmt(SEC.tools.length), "AI tools found"], [fmt(SEC.tools.filter((t) => t.status === "unapproved").length), "not approved"], [`${fmt(D.shield.devices)}/${fmt(D.shield.of)}`, "devices covered"]],
          extra: seg("sh", [["alerts", `Alerts · ${SEC.findings.length}`], ["tools", `AI tools · ${SEC.tools.length}`]], state.shView), cols, body });
      },
      insp(it) {
        if (state.shView === "tools") {
          const st = { approved: ["var(--sage-500)", "Approved"], tolerated: ["var(--ember-500)", "Tolerated"], unapproved: ["var(--coral-600)", "Not approved"] }[it.status];
          return frame("AI tool", `${esc(it.kind)} · ${esc(it.account)}`, it.name, pill(st[0], st[1]),
            `<div class="kpis">${kpi("People", fmt(it.users), `${it.trend >= 0 ? "+" : ""}${it.trend}% this month`)}${kpi("Sessions / mo", k(it.sessions), "")}</div>
            <div class="sec-h">Teams using it</div><div class="chips">${it.depts.map((d) => `<span class="chip">${esc(d)}</span>`).join("")}</div>
            <div class="actions">${it.status !== "approved" ? `<button class="btn dark" type="button" data-toast="${esc(it.name)} approved for company accounts.">Approve</button><button class="btn" type="button" data-toast="People using ${esc(it.name)} will be pointed to an approved tool.">Point to an approved tool</button>` : ""}</div>`);
        }
        const f = it;
        return frame("Alert", `${esc(f.id)} · ${esc(f.at)} · ${esc(f.emp)}`, f.title, pill(f.state === "open" ? "var(--coral-600)" : f.state === "investigating" ? "var(--ember-500)" : "var(--sage-500)", `${f.sev} · ${f.state}`),
          `<div class="sec-h">What happened</div><div class="note">${esc(f.summary)}</div>
          <ul class="list" style="margin-top:12px">${f.tool ? `<li><span>Tool</span><span class="num">${esc(f.tool)}</span></li>` : ""}${f.data ? `<li><span>Data</span><span class="num">${esc(f.data)}</span></li>` : ""}${f.dest ? `<li><span>Went to</span><span class="num">${esc(f.dest)}</span></li>` : ""}</ul>
          ${f.steps ? `<div class="sec-h">Timeline</div><ul class="timeline">${f.steps.map(([t, a, b]) => `<li><time>${esc(t)}</time><span>${esc(a)}<small>${esc(b)}</small></span></li>`).join("")}</ul>` : ""}
          <div class="actions">${f.state !== "resolved" ? '<button class="btn dark" type="button" data-toast="Alert assigned to IT security.">Investigate</button><button class="btn" type="button" data-toast="Marked as resolved.">Resolve</button>' : ""}</div>`);
      }
    }
  };

  /* ── Inspector building blocks ───────────────────────── */
  const kpi = (label, val, small, good) => `<div class="kpi"><span>${esc(label)}</span><b class="${good ? "good" : ""}">${val}</b>${small ? `<small>${small}</small>` : ""}</div>`;
  const checks = (items) => `<ul class="checks">${items.map(([ok, t, s]) => `<li class="${ok ? "ok" : "off"}"><i></i>${esc(t)}${s ? `<small>step ${esc(s)}</small>` : ""}</li>`).join("")}</ul>`;
  const tabs = (list) => (list.length > 1 ? `<div class="tabs" role="tablist">${list.map(([key, label]) => `<button type="button" role="tab" data-sub="${key}" class="${state.sub === key ? "on" : ""}" aria-selected="${state.sub === key}">${label}</button>`).join("")}</div>` : "");
  const pill = (color, label) => `<span class="pill"><span class="dot" style="background:${color}"></span>${esc(label)}</span>`;
  const frame = (h, eyebrow, title, pillHtml, body) => `<h2 class="insp-h">${esc(h)}</h2><div class="eyebrow">${eyebrow}</div><h3 class="insp-title">${esc(title)}</h3>${pillHtml}${body}`;

  /* ── Render ──────────────────────────────────────────── */
  function render() {
    const v = VIEWS[state.tab], items = v.items.call(v), key = selKey();
    if (!items.some((x) => x.id === state.sel[key])) state.sel[key] = items[0] && items[0].id;
    side();
    $("#main").innerHTML = v.list();
    const it = items.find((x) => x.id === state.sel[key]);
    $("#insp").innerHTML = it ? v.insp(it) : '<h2 class="insp-h">Details</h2><p class="empty" style="padding:0">Nothing selected.</p>';
  }
  const toast = (msg) => { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2600); };
  const go = (tab, id) => { if (tab === "rl") state.sel.rl = `pe:${id}`; else if (tab === "agents") state.sel.agents = id; else state.sel[tab] = id; state.sub = "overview"; if (state.tab === tab) render(); else location.hash = tab; };

  document.addEventListener("click", (e) => {
    const r = e.target.closest(".row-item");
    if (r) { state.sel[selKey()] = r.dataset.id; state.sub = "overview"; render(); return; }
    const s = e.target.closest("[data-seg]");
    if (s) { const v = s.dataset.v; if (s.dataset.seg === "bp") state.bpView = v; else if (s.dataset.seg === "sh") state.shView = v; else state.posture = Number(v); state.sub = "overview"; render(); return; }
    const sub = e.target.closest("[data-sub]");
    if (sub) { state.sub = sub.dataset.sub; render(); return; }
    const t = e.target.closest("[data-toast]");
    if (t) { toast(t.dataset.toast); return; }
    const g = e.target.closest("[data-go]");
    if (g) { go(g.dataset.go, g.dataset.id); return; }
    const a = e.target.closest("[data-act]");
    if (!a) return;
    const id = a.dataset.id, act = a.dataset.act;
    if (act === "agents") { const p = procs.find((x) => x.id === id); go("agents", `m:${p.crew.key}-${p.crew.members[0].key}`); }
    else if (act === "rl") go("rl", id);
    else if (act === "golive") toast("Go-live plan sent to the process owner for approval.");
    else if (act === "build") toast("Barry RL is building the RL environment. Agents can practise when it is ready.");
    else if (act === "approve" || act === "decline") { state.done.add(id); toast(act === "approve" ? "Approved. The agent carries on, with your name on the record." : "Declined. The case goes back to the team."); render(); }
  });
  addEventListener("hashchange", () => { fromHash(); state.sub = "overview"; render(); $("#main").focus({ preventScroll: true }); });
  fromHash(); render();
})();
