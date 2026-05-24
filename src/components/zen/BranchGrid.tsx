const branches = [
  {
    code: "01.01",
    name: "ZenWallet",
    desc: "Institutional MPC custody with seedless recovery and policy-bound, invoice-aware transfers.",
    meta: "MPC 2-of-3 · ERP SYNC · SEEDLESS",
    label: "SECURITY",
    live: true,
  },
  {
    code: "01.02",
    name: "ZenPays",
    desc: "Programmable invoicing and automated ERP journal stubs for every stablecoin movement.",
    meta: "ISO-20022 · DUAL-LEDGER · T+0",
    label: "BRIDGE",
    live: true,
  },
  {
    code: "01.03",
    name: "ZenOTC",
    desc: "Deep institutional liquidity. Recurring $10M daily settlement blocks, T+0 finality.",
    meta: "$10M / DAY · 5-MONTH PIPELINE",
    label: "TRADING",
    live: true,
  },
  {
    code: "01.04",
    name: "ZenPulse",
    desc: "High-throughput payment processor engineered for high-risk merchant logic and live monitoring.",
    meta: "SUB-SECOND · MERCHANT SDK",
    label: "PROCESSOR",
    live: true,
  },
  {
    code: "01.05",
    name: "CapitalX",
    desc: "Treasury yield engine treating staking as policy-bound commercial paper with circuit breakers.",
    meta: "T+0 / T+1 / T+7 TIERS",
    label: "TREASURY",
    live: false,
  },
  {
    code: "01.06",
    name: "Atlas Rails",
    desc: "The underlying event bus connecting payments, recon, custody, and on-chain settlement.",
    meta: "GRPC STREAMS · 99.99% UP",
    label: "INFRA",
    live: true,
  },
];

export function BranchGrid() {
  return (
    <section id="branches" className="bg-surface/30 px-6 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-2 font-mono text-[10px] uppercase tracking-widest text-glow">SECTION 01</div>
            <h2 className="text-3xl font-light text-white md:text-4xl">Operational Core</h2>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zen-muted">
            Six integrated branches · One ledger
          </p>
        </div>

        <div className="grid gap-px border border-white/5 bg-white/5 md:grid-cols-2 lg:grid-cols-3">
          {branches.map((b) => (
            <div
              key={b.code}
              className="trace-anim group relative flex flex-col justify-between bg-canvas p-8 transition-colors hover:bg-white/[0.03]"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span
                    className={`size-1.5 rounded-full ${b.live ? "bg-glow" : "bg-zen-muted"}`}
                  />
                  <span className="font-mono text-[10px] text-zen-muted">{b.code}</span>
                </div>
                <h3 className="mb-3 text-xl font-semibold tracking-tight text-white">{b.name}</h3>
                <p className="mb-8 text-sm leading-relaxed text-zen-muted">{b.desc}</p>
              </div>
              <div className="border-t border-white/5 pt-6">
                <div className="mb-1 font-mono text-[10px] text-glow">{b.label}</div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-tight text-zen-muted">
                    {b.meta}
                  </span>
                  <span className="text-xs uppercase text-white opacity-0 transition-opacity group-hover:opacity-100">
                    Open →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}