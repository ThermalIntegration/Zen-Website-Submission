import crystalImg from "@/assets/zen-crystal.jpg";

export function Hero() {
  return (
    <header className="relative overflow-hidden px-6 pb-16 pt-20 md:px-8 md:pt-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="animate-fade-up">
            <h1 className="mb-8 text-5xl font-light leading-[0.9] tracking-tighter text-white md:text-7xl lg:text-8xl">
              THE NEW <br />
              <span className="font-semibold text-glow">ZENITH</span> OF LIQUIDITY.
            </h1>
            <p className="mb-10 max-w-md text-lg leading-relaxed text-zen-muted">
              A breakthrough in financial architecture. Secure $10M+ daily OTC flows,
              sub-second validator infrastructure, and enterprise-grade MPC recovery.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex flex-col">
                <span className="font-mono text-[10px] uppercase text-zen-muted">Current Processing</span>
                <span className="font-mono text-2xl text-white">$15,000,000.00</span>
              </div>
              <div className="mx-4 h-10 w-px bg-white/10" />
              <div className="flex flex-col">
                <span className="font-mono text-[10px] uppercase text-zen-muted">SLA Uptime</span>
                <span className="font-mono text-2xl text-white">99.999%</span>
              </div>
            </div>
          </div>
          <div className="relative animate-fade-up" style={{ animationDelay: "120ms" }}>
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/5 bg-surface">
              <img
                src={crystalImg}
                alt="Zen pulse engine — architectural crystal infrastructure visualization"
                width={1280}
                height={1280}
                className="size-full object-cover opacity-90"
              />
              <span className="absolute left-6 top-6 font-mono text-[10px] uppercase tracking-[0.15em] text-zen-muted">
                ZEN_PULSE_ENGINE_V1
              </span>
              <div className="absolute inset-x-6 bottom-6 rounded-xl border border-white/10 bg-black/50 p-6 backdrop-blur-md">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="mb-1 font-mono text-[10px] text-glow">VALIDATOR STATUS</div>
                    <div className="font-mono text-sm text-white">BLOCK_724,192_COMMITTED</div>
                  </div>
                  <div className="flex h-6 w-24 items-end gap-1 bg-white/5">
                    <div className="h-[40%] flex-1 bg-glow" />
                    <div className="h-[70%] flex-1 bg-glow" />
                    <div className="h-[55%] flex-1 bg-glow" />
                    <div className="h-[90%] flex-1 bg-glow" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}