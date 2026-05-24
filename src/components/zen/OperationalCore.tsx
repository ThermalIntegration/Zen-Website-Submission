const cards = [
  {
    title: "Sub-Second Rollout",
    desc: "Hardened restart logic and routing assumptions for TON Core v2026.02 liteserver compatibility under live traffic.",
    tag: "RISK_VECTOR: LOW",
    active: true,
  },
  {
    title: "Seedless Recovery",
    desc: "MPC 2-of-3 threshold policy. Hardware-binding, social guardians, anti-bot liveness, time-locked risky actions.",
    tag: "COMPLIANCE: FULL",
    active: false,
  },
  {
    title: "ZenOTC Engine",
    desc: "Recurring $10M daily settlement with institutional speed, programmatic ERP reconciliation, and idempotent retries.",
    tag: "STATUS: ACTIVE",
    active: true,
  },
];

export function OperationalCore() {
  return (
    <section id="operational" className="px-6 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-2 font-mono text-[10px] uppercase tracking-widest text-glow">SECTION 02</div>
            <h2 className="text-3xl font-light text-white md:text-4xl">Material impact, this sprint.</h2>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zen-muted">
            Validator · Node · Wallet infra
          </p>
        </div>
        <div className="grid gap-1 md:grid-cols-3">
          {cards.map((c) => (
            <div
              key={c.title}
              className="trace-anim group relative border border-white/5 bg-surface p-8 transition-colors hover:bg-white/[0.04]"
            >
              <div className={`mb-6 size-1.5 rounded-full ${c.active ? "bg-glow" : "bg-zen-muted"}`} />
              <h3 className="mb-3 font-semibold tracking-tight text-white">{c.title}</h3>
              <p className="mb-6 text-sm leading-relaxed text-zen-muted">{c.desc}</p>
              <div className="flex items-center justify-between border-t border-white/5 pt-6">
                <span className="font-mono text-[10px] text-zen-muted">{c.tag}</span>
                <span className="text-xs uppercase text-white opacity-0 transition-opacity group-hover:opacity-100">
                  Audit →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}