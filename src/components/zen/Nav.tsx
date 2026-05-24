export function Nav() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-white/5 bg-canvas/80 px-6 py-5 backdrop-blur-md md:px-8">
      <div className="flex items-center gap-8">
        <a href="#" className="flex items-center gap-2">
          <div className="size-6 rounded-sm bg-glow" />
          <span className="text-xl font-semibold uppercase tracking-tight text-white">Zen</span>
        </a>
        <div className="hidden gap-6 text-xs font-medium uppercase tracking-widest text-zen-muted md:flex">
          <a href="#branches" className="transition-colors hover:text-white">Branches</a>
          <a href="#operational" className="transition-colors hover:text-white">Infrastructure</a>
          <a href="#treasury" className="transition-colors hover:text-white">Treasury</a>
          <a href="#numbers" className="transition-colors hover:text-white">OTC</a>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] text-glow sm:block">
          <span className="mr-1.5 inline-block size-1.5 animate-pulse rounded-full bg-glow align-middle" />
          LIVE · $15M TOTAL FLOW
        </div>
        <button className="rounded-sm bg-white px-5 py-2 text-xs font-bold uppercase tracking-tighter text-black transition-colors hover:bg-glow">
          Enterprise
        </button>
      </div>
    </nav>
  );
}