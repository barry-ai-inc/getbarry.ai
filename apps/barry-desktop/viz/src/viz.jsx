// Barry visualisers: Chart.js for charts, React Flow (xyflow) + dagre for workflows.
// Bundled to web/vendor/viz.js and exposed as window.BarryViz.
import { createRoot } from "react-dom/client";
import { useMemo } from "react";
import {
  ReactFlow, ReactFlowProvider, Background, BackgroundVariant, Controls,
  Handle, Position, MarkerType, useNodesState, useEdgesState,
} from "@xyflow/react";
import { graphlib, layout } from "@dagrejs/dagre";
import Chart from "chart.js/auto";

// ───────────── palette (Barry brand)
const C = { ink: "#221F1D", mute: "#837A70", line: "#EFEBE4", coral: "#E8412F", indigo: "#524FC0", sage: "#6B7A5E", ember: "#D9902F", teal: "#2E7D7A" };
const PALETTE = [C.ink, C.coral, C.indigo, C.sage, C.ember, "#8A84D6", "#F0A598", "#A9B69C", "#5F5850", "#D8C7A8", C.teal, "#C3BBAB"];
const alpha = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

// ───────────── charts
Chart.defaults.font.family = '"Instrument Sans", "Helvetica Neue", Arial, sans-serif';
Chart.defaults.font.size = 12;
Chart.defaults.color = C.mute;
Chart.defaults.borderColor = C.line;
Object.assign(Chart.defaults.plugins.tooltip, {
  backgroundColor: "#FFFFFF", titleColor: C.ink, bodyColor: "#443E39", borderColor: "#E5E0D6", borderWidth: 1,
  padding: 12, cornerRadius: 10, boxPadding: 5, usePointStyle: true, titleFont: { weight: "600" },
});
Object.assign(Chart.defaults.plugins.legend.labels, { usePointStyle: true, pointStyle: "circle", boxWidth: 8, boxHeight: 8, padding: 16 });

const TYPES = { bar: "bar", column: "bar", line: "line", area: "line", pie: "pie", doughnut: "doughnut", donut: "doughnut", radar: "radar", polar: "polarArea", polararea: "polarArea", scatter: "scatter", bubble: "bubble" };

function chart(canvas, spec) {
  const kind = String(spec.type || "bar").toLowerCase();
  const type = TYPES[kind] || "bar";
  const area = kind === "area" || spec.fill;
  const round = type === "pie" || type === "doughnut" || type === "polarArea";
  const labels = Array.isArray(spec.labels) ? spec.labels.map(String) : [];
  const ctx = canvas.getContext("2d");
  const datasets = (Array.isArray(spec.datasets) ? spec.datasets : []).map((d, i) => {
    const color = d.color || PALETTE[i % PALETTE.length];
    const base = { label: String(d.label ?? `Series ${i + 1}`), data: Array.isArray(d.data) ? d.data : [] };
    if (d.type) base.type = TYPES[String(d.type).toLowerCase()] || d.type;
    if (round) {
      return { ...base, backgroundColor: labels.map((_, j) => PALETTE[j % PALETTE.length]), borderColor: "#FFFFFF", borderWidth: 2, hoverOffset: 8 };
    }
    if (type === "line" || base.type === "line") {
      let fill = false, bg = color;
      if (area) {
        const g = ctx.createLinearGradient(0, 0, 0, 300);
        g.addColorStop(0, alpha(color, i === 0 ? 0.14 : 0.2)); g.addColorStop(1, alpha(color, 0));
        fill = "origin"; bg = g;
      }
      return { ...base, borderColor: color, backgroundColor: bg, fill, tension: 0.38, borderWidth: 2.25, pointRadius: labels.length > 24 ? 0 : 3, pointHoverRadius: 6, pointBackgroundColor: "#fff", pointBorderWidth: 2 };
    }
    if (type === "radar") return { ...base, borderColor: color, backgroundColor: alpha(color, 0.12), borderWidth: 2, pointRadius: 3 };
    return { ...base, backgroundColor: color, hoverBackgroundColor: alpha(color, 0.85), borderRadius: 7, borderSkipped: false, maxBarThickness: 44, categoryPercentage: 0.7, barPercentage: 0.85 };
  });

  const unit = spec.unit ? String(spec.unit) : "";
  const pre = unit === "$" || unit === "£" || unit === "€";
  const fmt = v => {
    const s = typeof v === "number" ? v.toLocaleString(undefined, { maximumFractionDigits: 2 }) : String(v);
    return pre ? unit + s : unit ? `${s}${unit === "%" ? "" : " "}${unit}` : s;
  };
  const options = {
    responsive: true, maintainAspectRatio: false,
    indexAxis: spec.horizontal ? "y" : "x",
    interaction: { mode: round ? "nearest" : "index", intersect: false },
    animation: {
      duration: 1100, easing: "easeOutQuart",
      delay: c => (c.type === "data" && c.mode === "default" ? c.dataIndex * 55 + c.datasetIndex * 140 : 0),
    },
    layout: { padding: { top: 4, right: 8, bottom: 0, left: 0 } },
    plugins: {
      legend: { display: datasets.length > 1 || round, position: "bottom" },
      tooltip: {
        callbacks: {
          label: c => {
            const p = c.parsed;
            const v = p && typeof p === "object" ? (spec.horizontal ? p.x : (p.y ?? p.r)) : p;
            return ` ${round ? c.label : c.dataset.label}: ${fmt(v)}`;
          },
        },
      },
    },
  };
  if (type === "doughnut") options.cutout = "64%";
  if (!round && type !== "radar") {
    const tick = v => (pre || unit === "%" ? fmt(v) : typeof v === "number" ? v.toLocaleString(undefined, { maximumFractionDigits: 2 }) : v);
    const valueAxis = { beginAtZero: spec.beginAtZero !== false, stacked: !!spec.stacked, grid: { color: C.line, drawTicks: false }, border: { display: false }, ticks: { padding: 8, callback: tick } };
    const catAxis = { stacked: !!spec.stacked, grid: { display: false }, border: { color: "#E5E0D6" }, ticks: { padding: 6, maxRotation: 0, autoSkipPadding: 12 } };
    options.scales = spec.horizontal ? { x: valueAxis, y: catAxis } : { x: catAxis, y: valueAxis };
    if (spec.xLabel) (spec.horizontal ? options.scales.y : options.scales.x).title = { display: true, text: String(spec.xLabel) };
    if (spec.yLabel) (spec.horizontal ? options.scales.x : options.scales.y).title = { display: true, text: String(spec.yLabel) };
  }
  if (type === "radar") options.scales = { r: { grid: { color: C.line }, angleLines: { color: C.line }, pointLabels: { color: "#443E39", font: { size: 12 } }, ticks: { display: false } } };
  return new Chart(canvas, { type, data: { labels, datasets }, options });
}

// ───────────── workflows
const KIND = {
  trigger: { color: C.indigo, label: "Trigger" },
  action: { color: C.ink, label: "Step" },
  agent: { color: C.coral, label: "AI agent" },
  decision: { color: C.ember, label: "Decision" },
  human: { color: C.sage, label: "Human" },
  tool: { color: C.teal, label: "Integration" },
  integration: { color: C.teal, label: "Integration" },
  end: { color: C.mute, label: "End" },
};
const NODE_W = 216, NODE_H = 80;

function StepNode({ data }) {
  const k = KIND[data.kind] || KIND.action;
  const vertical = data.dir !== "LR";
  return (
    <div className={`bf-node bf-${data.kind || "action"}`} style={{ "--k": k.color, "--i": data.order }}>
      <Handle type="target" position={vertical ? Position.Top : Position.Left} />
      <div className="bf-top">
        <span className="bf-dot" />
        <span className="bf-kind">{k.label}</span>
        {data.tool ? <span className="bf-tool">{data.tool}</span> : null}
      </div>
      <div className="bf-label">{data.label}</div>
      {data.detail ? <div className="bf-detail">{data.detail}</div> : null}
      <Handle type="source" position={vertical ? Position.Bottom : Position.Right} />
    </div>
  );
}
const nodeTypes = { step: StepNode };

function layoutGraph(spec) {
  // Process maps always read left to right so long flows stay short in the chat.
  const dir = "LR";
  const rawNodes = (Array.isArray(spec.nodes) ? spec.nodes : []).filter(n => n && n.id != null);
  const ids = new Set(rawNodes.map(n => String(n.id)));
  const rawEdges = (Array.isArray(spec.edges) ? spec.edges : [])
    .map(e => ({ ...e, from: String(e.from ?? e.source), to: String(e.to ?? e.target) }))
    .filter(e => ids.has(e.from) && ids.has(e.to));
  const g = new graphlib.Graph();
  g.setGraph({ rankdir: dir, nodesep: 30, ranksep: 76, marginx: 20, marginy: 20 });
  g.setDefaultEdgeLabel(() => ({}));
  rawNodes.forEach(n => g.setNode(String(n.id), { width: NODE_W, height: n.detail ? NODE_H : 56 }));
  // Reserve room for branch labels so they never run under a step box.
  rawEdges.forEach(e => g.setEdge(e.from, e.to, e.label ? { width: String(e.label).length * 6.4 + 18, height: 18, labelpos: "c" } : {}));
  layout(g);
  const ordered = [...rawNodes].sort((a, b) => {
    const pa = g.node(String(a.id)), pb = g.node(String(b.id));
    return dir === "TB" ? pa.y - pb.y || pa.x - pb.x : pa.x - pb.x || pa.y - pb.y;
  });
  const order = new Map(ordered.map((n, i) => [String(n.id), i]));
  const nodes = rawNodes.map((n, i) => {
    const p = g.node(String(n.id));
    const h = n.detail ? NODE_H : 56;
    const raw = String(n.kind || n.type || "").toLowerCase();
    const kind = KIND[raw] ? raw : (i === 0 ? "trigger" : "action");
    const o = order.get(String(n.id));
    return {
      id: String(n.id), type: "step",
      position: { x: p.x - NODE_W / 2, y: p.y - h / 2 },
      data: { label: String(n.label ?? n.id), detail: n.detail ? String(n.detail) : "", kind, tool: n.tool ? String(n.tool) : "", dir, order: o, n: o + 1 },
    };
  });
  const edges = rawEdges.map((e, i) => ({
    id: `e${i}-${e.from}-${e.to}`, source: e.from, target: e.to, type: "smoothstep", animated: true,
    label: e.label ? String(e.label) : undefined,
    labelBgPadding: [6, 3], labelBgBorderRadius: 6,
    labelStyle: { fill: "#5F5850", fontSize: 11, fontWeight: 500 },
    labelBgStyle: { fill: "#FFFFFF" },
    style: { stroke: "#CFC8BB", strokeWidth: 1.25 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#CFC8BB", width: 14, height: 14 },
    pathOptions: { borderRadius: 14 },
  }));
  let w = 0, h = 0;
  nodes.forEach(n => { w = Math.max(w, n.position.x + NODE_W); h = Math.max(h, n.position.y + NODE_H); });
  return { nodes, edges, width: w + 40, height: h + 40 };
}
function measure(spec) { const { width, height } = layoutGraph(spec); return { width, height }; }

function Flow({ spec, interactive, viewport, onReady }) {
  const initial = useMemo(() => layoutGraph(spec), [spec]);
  const [nodes, , onNodesChange] = useNodesState(initial.nodes);
  const [edges, , onEdgesChange] = useEdgesState(initial.edges);
  return (
    <ReactFlow
      nodes={nodes} edges={edges} nodeTypes={nodeTypes}
      onNodesChange={onNodesChange} onEdgesChange={onEdgesChange}
      fitView={!viewport} fitViewOptions={{ padding: 0.12, maxZoom: 1.05 }}
      onInit={onReady}
      translateExtent={[[-160, -160], [initial.width + 160, initial.height + 160]]}
      defaultViewport={viewport || undefined}
      minZoom={0.2} maxZoom={1.8}
      nodesConnectable={false} elementsSelectable={interactive} nodesDraggable
      zoomOnScroll={interactive} panOnScroll={false} preventScrolling={interactive}
      zoomOnDoubleClick={interactive}
    >
      <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#E6E1D8" />
      {interactive ? <Controls showInteractive={false} position="bottom-right" /> : null}
    </ReactFlow>
  );
}

function flow(el, spec, opts = {}) {
  const root = createRoot(el);
  let inst = null;
  // Inline: a sideways trackpad swipe pans the map; up/down still scrolls the chat.
  const onWheel = e => {
    if (!inst || Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 1) return;
    e.preventDefault();
    const v = inst.getViewport();
    inst.setViewport({ x: v.x - e.deltaX, y: v.y, zoom: v.zoom });
  };
  // Keep the readable starting view: re-apply it whenever the card gets a real size again
  // (cards are briefly detached while a reply streams), until the person moves the map.
  let touched = false;
  const markTouched = () => { touched = true; };
  const settle = () => {
    if (!inst || touched || el.clientWidth < 20) return;
    if (opts.viewport) inst.setViewport(opts.viewport); else inst.fitView({ padding: 0.12, maxZoom: 1.05 });
  };
  const ro = new ResizeObserver(settle);
  ro.observe(el);
  el.addEventListener("pointerdown", markTouched);
  if (!opts.interactive) el.addEventListener("wheel", e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) markTouched(); onWheel(e); }, { passive: false });
  root.render(<ReactFlowProvider><Flow spec={spec} interactive={!!opts.interactive} viewport={opts.viewport} onReady={i => { inst = i; settle(); }} /></ReactFlowProvider>);
  return { destroy: () => { ro.disconnect(); el.removeEventListener("pointerdown", markTouched); root.unmount(); } };
}

window.BarryViz = { chart, flow, measure, Chart, version: "1" };
