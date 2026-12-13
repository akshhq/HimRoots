import { ShieldCheck, Drop, Sun, Sparkle } from "@phosphor-icons/react";
import { BezelCard } from "@/components/ui/BezelCard";
import { IslandCta } from "@/components/ui/IslandCta";
import { Reveal } from "@/components/ui/Reveal";

export function StartHereDiscovery() {
  const steps = [
    {
      index: "01",
      title: "Choose Liquid Pulp or Softgels",
      description:
        "Pick raw 500ml berry pulp for daily morning vitality or cold-pressed softgels for cellular lipid and skin support.",
      icon: Sun,
    },
    {
      index: "02",
      title: "Dilute 10 ml in Ambient Water",
      description:
        "Shake the bottle well and stir 10 ml into 200 ml of cool or lukewarm water each morning before breakfast.",
      icon: Drop,
    },
    {
      index: "03",
      title: "Follow a 30-Day Consistency Cycle",
      description:
        "Sustained daily intake over 3–4 weeks supports digestion, mucosal hydration, and steady energy recovery.",
      icon: Sparkle,
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-[#0c0b0a] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <Reveal className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-white mb-3 leading-tight">
              Daily Himalayan Protocol
            </h2>
            <p className="text-[#d6cbbe] text-sm sm:text-base leading-relaxed mb-6 max-w-[46ch]">
              Match the right wild-foraged 12,000+ ft Sea Buckthorn format to your routine in three simple steps.
            </p>

            <div className="flex items-center gap-3 py-3.5 px-4 rounded-2xl bg-white/[0.03] ring-1 ring-white/10 mb-6 text-xs sm:text-sm text-[#e4dcd1]">
              <ShieldCheck weight="light" className="w-5 h-5 text-[var(--color-primary)] shrink-0" aria-hidden="true" />
              <span>ISO/NABL lab-screened for heavy metals and Omega-7 potency</span>
            </div>

            <IslandCta to="/products/sea-buckthorn-pulp" label="Start with Pure Pulp" variant="primary" />
          </Reveal>

          <Reveal delayMs={70} className="lg:col-span-7">
            <BezelCard variant="gold">
              <div className="divide-y divide-white/[0.08]">
                {steps.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <div key={item.index} className="p-5 sm:p-6 flex items-start gap-4">
                      <div className="flex items-center gap-2.5 shrink-0 pt-0.5">
                        <span className="font-mono text-xs text-[var(--color-primary)] tabular-nums">
                          {item.index}
                        </span>
                        <IconComp weight="light" className="w-4 h-4 text-[var(--color-primary)]" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-serif font-bold text-white mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#c7baa9] leading-relaxed max-w-[54ch]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </BezelCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
