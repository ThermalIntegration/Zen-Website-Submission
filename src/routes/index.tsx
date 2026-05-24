import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/zen/Nav";
import { Hero } from "@/components/zen/Hero";
import { Ticker } from "@/components/zen/Ticker";
import { BranchGrid } from "@/components/zen/BranchGrid";
import { OperationalCore } from "@/components/zen/OperationalCore";
import { TreasurySection } from "@/components/zen/TreasurySection";
import { NumbersBand } from "@/components/zen/NumbersBand";
import { Footer } from "@/components/zen/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Zen Group — Institutional liquidity infrastructure" },
      { name: "description", content: "MPC custody, OTC settlement, treasury reconciliation. $10M+ daily flow. Six integrated branches built for the institutional ledger." },
      { property: "og:title", content: "Zen Group — Institutional liquidity infrastructure" },
      { property: "og:description", content: "MPC custody, OTC settlement, treasury reconciliation. $10M+ daily flow." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-canvas font-sans text-zinc-200 selection:bg-glow/30 selection:text-glow">
      <Nav />
      <Hero />
      <Ticker />
      <BranchGrid />
      <OperationalCore />
      <TreasurySection />
      <NumbersBand />
      <Footer />
    </div>
  );
}
