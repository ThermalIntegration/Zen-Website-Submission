const stats = [
  { k: "Total Received", v: "$5,000,000", note: "Settled in primary accounts" },
  { k: "Daily OTC Flow", v: "$10,000,000", note: "Recurring · 5–6 month horizon" },
  { k: "Active Pipeline", v: "$50M+", note: "Enterprise commitment" },
];

export function NumbersBand() {
  return (
    <section id="numbers" className="border-y border-white/5 bg-surface px-6 py-20 md:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
        {stats.map((s) => (
          <div key={s.k} className="border-l border-white/10 pl-8">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-widest text-zen-muted">
              {s.k}
            </div>
            <div className="text-4xl font-semibold tracking-tight text-white md:text-5xl">{s.v}</div>
            <div className="mt-4 font-mono text-[10px] font-bold uppercase tracking-widest text-glow">
              {s.note}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}