export function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-16 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <div className="size-4 rounded-sm bg-zen-muted/30" />
          <span className="font-mono text-xs text-zen-muted">
            © 2026 ZEN INFRASTRUCTURE GROUP · DUBAI, UAE
          </span>
        </div>
        <div className="flex flex-wrap gap-8 font-mono text-[10px] uppercase text-zen-muted">
          <a href="#" className="transition-colors hover:text-glow">Security Protocols</a>
          <a href="#" className="transition-colors hover:text-glow">API Docs</a>
          <a href="#" className="transition-colors hover:text-glow">Legal</a>
          <a href="#" className="transition-colors hover:text-glow">Jurisdictions</a>
        </div>
      </div>
    </footer>
  );
}