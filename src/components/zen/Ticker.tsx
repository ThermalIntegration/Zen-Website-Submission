const items = [
  "VOLUME ROUTED: $482.1M",
  "DEALS PROCESSED: 12,402",
  "NODES ACTIVE: 1,844",
  "AVG LATENCY: 240MS",
  "UPTIME: 99.999%",
  "OTC FLOW: $10M / DAY",
  "RECEIVED: $5M",
  "PIPELINE: $50M+",
];

export function Ticker() {
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden whitespace-nowrap border-y border-white/5 bg-white/[0.02] py-3">
      <div className="inline-block animate-ticker">
        <div className="inline-flex gap-12 font-mono text-[11px] uppercase tracking-wider">
          {loop.map((t, i) => (
            <span key={i} className={i % 2 === 0 ? "text-white/80" : "text-glow"}>
              [ {t} ]
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}