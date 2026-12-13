import { Mountains, Users, Eye, Flask } from "@phosphor-icons/react";
import { BezelCard } from "@/components/ui/BezelCard";
import { Reveal } from "@/components/ui/Reveal";

export function WhyUsPillars() {
  const pillars = [
    {
      id: "pure",
      index: "01",
      title: "Pure",
      subtitle: "100% Wild Botanicals",
      icon: Mountains,
      description:
        "Sourced from the pristine peaks of the Himalayas at 12,000+ feet, untouched by chemical fertilizers or heavy factory processing.",
    },
    {
      id: "authentic",
      index: "02",
      title: "Authentic",
      subtitle: "Traditional Heritage",
      icon: Users,
      description:
        "We bring you what mountain communities and Sowa-Rigpa herbal practitioners have used for centuries — zero commercial dilution or shortcuts.",
    },
    {
      id: "transparency",
      index: "03",
      title: "Transparency",
      subtitle: "Source to Shelf",
      description:
        "From high-altitude berry harvest in Ladakh to your morning cup, we show every batch detail because consumer trust is built on openness.",
      icon: Eye,
    },
    {
      id: "lab-tested",
      index: "04",
      title: "Lab Tested",
      subtitle: "Verified Science",
      icon: Flask,
      description:
        "Every production batch undergoes accredited laboratory screening for heavy metals, microbial safety, and active Omega-7 potency.",
    },
  ];

  return (
    <section className="py-24 sm:py-28 lg:py-32 bg-[#040404] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Left Manifesto */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold font-serif text-white mb-5 leading-tight">
              Our Uncompromising Standard
            </h2>
            <p className="text-[#d6cbbe] text-sm sm:text-base leading-relaxed max-w-[46ch]">
              Built on four unshakeable pillars connecting raw Himalayan terrain with modern laboratory verification.
            </p>
          </Reveal>

          {/* 2x2 Machined Double-Bezel Pillars Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <Reveal key={pillar.id} delayMs={idx * 75}>
                  <BezelCard variant={idx === 0 || idx === 3 ? "gold" : "neutral"} className="h-full group">
                    <div className="p-6 sm:p-7 flex flex-col justify-between h-full">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-mono text-xs text-[#b2a290] tracking-widest tabular-nums">
                            {pillar.index}
                          </span>
                          <IconComp weight="light" className="w-5 h-5 text-[var(--color-primary)] shrink-0" aria-hidden="true" />
                        </div>

                        <h3 className="text-xl font-bold font-serif text-white mb-1 group-hover:text-[var(--color-primary)] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                          {pillar.title}
                        </h3>

                        <span className="text-xs font-semibold text-[var(--color-primary-light)] block mb-3 uppercase tracking-wider">
                          {pillar.subtitle}
                        </span>

                        <p className="text-sm text-[#c7baa9] leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </BezelCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
