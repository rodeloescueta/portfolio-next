"use client";

import { useEffect, useRef, useState } from "react";

// Demo of the IRIS agent pattern: every tool call passes a scope check on a read-only API.
// All data here is made up.

type AgentKey = "cicero" | "vespasian" | "caesar";
const AGENTS: Record<AgentKey, { name: string; role: string; scopes: string[] }> = {
  cicero: { name: "cicero.thd", role: "tech helpdesk", scopes: ["clients", "tickets", "billing:read", "network:live"] },
  vespasian: { name: "vespasian.noc", role: "network ops", scopes: ["network", "network:live", "advisories", "tickets"] },
  caesar: { name: "caesar.sales", role: "sales", scopes: ["deals", "accounts", "plans", "clients:read"] },
};

const QUESTIONS = [
  { q: "Is subscriber ACC-1042 online right now?", tool: "iris_session", need: "network:live", ok: "Yes. ACC-1042 has been online for 3h 12m on its fiber line. No open outage in its area." },
  { q: "Any unpaid invoices on ACC-1042?", tool: "iris_billing", need: "billing:read", ok: "One open invoice, due in 6 days. The last payment came in on time." },
  { q: "What's in the B2B pipeline this month?", tool: "iris_pipeline", need: "deals", ok: "8 open deals: 3 in proposal, 2 in contract, 3 in site survey." },
  { q: "Reboot the router at the Kawit hub.", tool: "router_reboot", need: "write", ok: "" },
];

const AMBIENT: [string, string][] = [
  ["vespasian.noc → iris_advisories()", ""], ["  iris_advisories → 200 · 211ms", "ok"],
  ["agrippa.fieldops → field_digest()", ""], ["  field_digest → 200 · 640ms", "ok"],
  ["cicero.thd → iris_tickets(status=open)", ""], ["  iris_tickets → 200 · 302ms", "ok"],
  ["trajan.marketing → iris_deals()", ""], ["  iris_deals → 403 scope=deals", "no"],
  ["caesar.sales → iris_pipeline()", ""], ["  iris_pipeline → 200 · 288ms", "ok"],
];

type NodeState = "" | "active" | "denied";
type Reply = { who: string; text: string; tone: "idle" | "ok" | "deny" | "busy" };

export default function AgentConsole({ stacked = false }: { stacked?: boolean }) {
  const [agent, setAgent] = useState<AgentKey>("cicero");
  const [busy, setBusy] = useState(false);
  const [nodes, setNodes] = useState<Record<string, NodeState>>({});
  const [wires, setWires] = useState<Record<string, "" | "lit" | "red">>({});
  const [code, setCode] = useState<{ v: string; ok: boolean } | null>(null);
  const [log, setLog] = useState<{ id: number; t: string; c: string }[]>([]);
  const [reply, setReply] = useState<Reply>({ who: "waiting", text: "Pick a question. Watch it pass, or fail, the scope check.", tone: "idle" });
  const packet = useRef<SVGCircleElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const busyRef = useRef(false);
  const logId = useRef(0);
  const reduce = useRef(false);

  const push = (t: string, c = "") => setLog((l) => [...l.slice(-8), { id: logId.current++, t, c }]);

  useEffect(() => {
    reduce.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce.current) return;
    let i = 0;
    const id = setInterval(() => {
      if (busyRef.current) return;
      const [t, c] = AMBIENT[i++ % AMBIENT.length];
      push(t, c);
    }, 1900);
    return () => clearInterval(id);
  }, []);

  const wait = (ms: number) => new Promise((r) => setTimeout(r, reduce.current ? 0 : ms));

  function along(id: string, ms: number, red = false) {
    return new Promise<void>((done) => {
      const p = svg.current?.querySelector<SVGPathElement>(`#${id}`);
      const pk = packet.current;
      if (!p || !pk) return done();
      setWires((w) => ({ ...w, [id]: red ? "red" : "lit" }));
      pk.classList.toggle("red", red);
      pk.setAttribute("opacity", "1");
      const L = p.getTotalLength();
      if (reduce.current) {
        const e = p.getPointAtLength(L);
        pk.setAttribute("cx", String(e.x)); pk.setAttribute("cy", String(e.y));
        return setTimeout(done, 100);
      }
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / ms);
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const pt = p.getPointAtLength(e * L);
        pk.setAttribute("cx", String(pt.x)); pk.setAttribute("cy", String(pt.y));
        if (k < 1) requestAnimationFrame(step); else done();
      };
      requestAnimationFrame(step);
    });
  }

  async function ask(x: (typeof QUESTIONS)[number]) {
    if (busyRef.current) return;
    busyRef.current = true; setBusy(true);
    setNodes({}); setWires({}); setCode(null);
    const a = AGENTS[agent];
    const allowed = a.scopes.includes(x.need);
    setReply({ who: `@${a.name} is thinking…`, text: x.q, tone: "busy" });

    setNodes({ staff: "active" });
    await along("w1", 600);
    setNodes((n) => ({ ...n, agent: "active" }));
    push(`${a.name} → ${x.tool}()`);
    await wait(250);
    await along("w2", 500);

    if (allowed) {
      setNodes((n) => ({ ...n, scope: "active" }));
      setCode({ v: "200", ok: true });
      await along("w3", 350);
      setNodes((n) => ({ ...n, api: "active" }));
      push(`  ${x.tool} scope=${x.need} → 200 · ${180 + Math.round(Math.random() * 320)}ms`, "ok");
      await wait(200);
      await along("wBack", 1100);
      setReply({ who: `@${a.name}`, text: x.ok, tone: "ok" });
    } else {
      setNodes((n) => ({ ...n, scope: "denied" }));
      setCode({ v: "403", ok: false });
      push(`  ${x.tool} scope=${x.need} → 403 denied`, "no");
      await along("wDeny", 700, true);
      setNodes((n) => ({ ...n, agent: "denied" }));
      const others = Object.values(AGENTS).filter((g) => g !== a && g.scopes.includes(x.need)).map((g) => `@${g.name}`);
      const text = x.need === "write"
        ? "I can't do that. My access is read-only by design, so nothing I do can change the network. I've flagged it for the NOC team."
        : `I can't see that. My key doesn't include the ${x.need} scope, so the API refused.${others.length ? ` Try ${others.join(" or ")}.` : ""}`;
      setReply({ who: `@${a.name} · access denied`, text, tone: "deny" });
    }
    packet.current?.setAttribute("opacity", "0");
    busyRef.current = false; setBusy(false);
  }

  const a = AGENTS[agent];
  const nodeCls = (k: string) => `node ${nodes[k] ?? ""}`;
  const wireCls = (k: string) => `wire ${wires[k] ?? ""}`;
  const replyColor = reply.tone === "deny" ? "var(--deny)" : "var(--accent)";

  return (
    <div className="panel mt-12 overflow-hidden">
      <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
        <div className="flex gap-1.5">{[0, 1, 2].map((i) => <i key={i} className="block h-2.5 w-2.5 rounded-full bg-[var(--line2)]" />)}</div>
        <div className="mono text-[12px] text-[var(--muted)]">agent-hq · pick an agent, ask a question</div>
        <div className="mono hidden text-[12px] text-[var(--dim)] sm:block">demo data</div>
      </div>

      <div className={stacked ? "grid" : "grid md:grid-cols-[1fr_300px]"}>
        <div className={stacked ? "border-b border-[var(--line)] p-4" : "border-b border-[var(--line)] p-4 md:border-r md:border-b-0"}>
          <svg ref={svg} viewBox="0 0 760 300" className="block h-auto w-full" role="img" aria-label="A staff question flows to an AI agent, through a scope check, to the read-only IRIS API">
            <path id="w1" className={wireCls("w1")} d="M150 150 L245 150" />
            <path id="w2" className={wireCls("w2")} d="M395 150 L470 150" />
            <path id="w3" className={wireCls("w3")} d="M570 150 L615 150" />
            <path id="wBack" className={wireCls("wBack")} d="M680 120 C 680 30, 80 30, 80 120" />
            <path id="wDeny" className={wireCls("wDeny")} d="M520 185 C 520 260, 320 260, 320 185" />
            <g className={nodeCls("staff")}><rect x="10" y="120" width="140" height="60" rx="10" /><text x="26" y="146">Staff</text><text className="sub" x="26" y="164">Mattermost</text></g>
            <g className={nodeCls("agent")}><rect x="245" y="115" width="150" height="70" rx="10" /><text x="261" y="143">{a.name}</text><text className="sub" x="261" y="162">{a.role}</text></g>
            <g className={nodeCls("scope")}><rect x="470" y="115" width="100" height="70" rx="10" /><text x="486" y="143">Scope</text><text className="sub" x="486" y="162">check</text></g>
            <g className={nodeCls("api")}><rect x="615" y="120" width="135" height="60" rx="10" /><text x="631" y="146">IRIS API</text><text className="sub" x="631" y="164">read-only</text></g>
            {code && <text x="520" y="98" textAnchor="middle" className="mono" style={{ fontSize: 14, fontWeight: 600, fill: code.ok ? "var(--accent)" : "var(--deny)" }}>{code.v}</text>}
            <circle ref={packet} className="packet" r="6" cx="80" cy="150" opacity="0" />
          </svg>
          <div aria-live="polite" className="mt-3 min-h-16 rounded-[10px] border border-[var(--line)] bg-[var(--bg)] px-3.5 py-3 text-sm leading-relaxed" style={{ color: reply.tone === "idle" ? "var(--muted)" : "var(--text)" }}>
            <span className="mono mb-1 block text-[11px]" style={{ color: replyColor }}>{reply.who}</span>
            {reply.text}
          </div>
        </div>

        <div className="flex flex-col gap-5 p-4">
          <div>
            <div className="kicker mb-2 text-[11px]">Agent</div>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(AGENTS) as AgentKey[]).map((k) => (
                <button key={k} disabled={busy} onClick={() => setAgent(k)}
                  className="mono cursor-pointer rounded-md border px-2.5 py-1.5 text-[12px] transition-colors disabled:cursor-wait"
                  style={k === agent ? { color: "var(--text)", borderColor: "var(--accent)", background: "var(--accent-soft)" } : { color: "var(--muted)", borderColor: "var(--line2)" }}>
                  {AGENTS[k].name}
                </button>
              ))}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1">
              {a.scopes.map((s) => <span key={s} className="mono rounded border border-[var(--line)] bg-[var(--bg)] px-1.5 py-0.5 text-[10.5px] text-[var(--muted)]">{s}</span>)}
            </div>
          </div>
          <div>
            <div className="kicker mb-2 text-[11px]">Ask</div>
            <div className="flex flex-col gap-1.5">
              {QUESTIONS.map((x) => (
                <button key={x.q} disabled={busy} onClick={() => ask(x)}
                  className="flex cursor-pointer justify-between gap-2 rounded-lg border border-[var(--line2)] bg-[var(--bg)] px-3 py-2 text-left text-[13px] text-[var(--text)] transition-colors hover:border-[var(--accent)] disabled:cursor-wait disabled:opacity-50">
                  <span>{x.q}</span><small className="mono whitespace-nowrap text-[10.5px] text-[var(--dim)]">{x.tool}</small>
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="kicker mb-2 text-[11px]">Tool calls</div>
            <div className="log-fade mono flex h-[150px] flex-col justify-end overflow-hidden text-[11.5px] leading-[1.75] text-[var(--muted)]">
              {log.map((l) => (
                <div key={l.id} className="log-in truncate" style={{ color: l.c === "ok" ? "var(--accent)" : l.c === "no" ? "var(--deny)" : undefined }}>{l.t}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
