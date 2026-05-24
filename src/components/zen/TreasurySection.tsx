const fields = [
  { k: "Supplier_ID", v: "TXN-SUP-9921-X", glow: false },
  { k: "Tax_Code", v: "VAT-INTL-2026", glow: false },
  { k: "Jurisdiction", v: "ISO-3166-DXB", glow: false },
  { k: "Recon_State", v: "MATCHED_100%", glow: true },
];

export function TreasurySection() {
  return (
    <section id="treasury" className="px-6 py-24 md:px-8">
      <div className="mx-auto max-w-7xl border border-white/10 bg-surface p-1">
        <div className="border border-white/5 p-8 md:p-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="mb-6 font-mono text-xs uppercase tracking-widest text-glow underline decoration-glow/30 underline-offset-8">
                ERP / Treasury Bridge
              </h2>
              <h3 className="mb-6 text-4xl font-light leading-tight text-white">
                Programmatic <br />
                Invoicing.
              </h3>
              <p className="mb-8 text-sm leading-relaxed text-zen-muted">
                Every on-chain movement ties back to an invoice, PO, supplier, cost
                center, and tax record. Audit-ready logs from day one. No metadata,
                no movement.
              </p>
              <button className="flex items-center gap-3 text-xs font-bold uppercase tracking-tighter text-white transition-colors hover:text-glow">
                Explore ZenPays <span className="text-lg">→</span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-px bg-white/5 lg:col-span-8">
              {fields.map((f) => (
                <div
                  key={f.k}
                  className="flex aspect-video flex-col justify-between bg-canvas p-6"
                >
                  <span className="font-mono text-[10px] uppercase text-zen-muted">{f.k}</span>
                  <span
                    className={`font-mono text-lg tracking-tighter ${f.glow ? "text-glow" : "text-white"}`}
                  >
                    {f.v}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}