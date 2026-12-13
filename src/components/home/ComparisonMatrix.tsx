import { Check, X } from "@phosphor-icons/react";
import { BezelCard } from "@/components/ui/BezelCard";
import { Reveal } from "@/components/ui/Reveal";

export function ComparisonMatrix() {
  const criteria = [
    {
      parameter: "Source & Harvest Elevation",
      himroots: "Direct from Ladakhi & Spiti SHGs at 12,000+ ft wild terrain",
      commercial: "Broker-sourced or lowland commercial plantations",
    },
    {
      parameter: "Purity & Added Sugar",
      himroots: "Zero added sugar, concentrates, or synthetic acidifiers",
      commercial: "Frequently diluted with apple juice or sugar syrup",
    },
    {
      parameter: "Omega-7 Lipid Retention",
      himroots: "Cold-pressed unrefined pulp preserving rare palmitoleic acid",
      commercial: "Reduced through thermal pasteurization",
    },
    {
      parameter: "Independent Lab Testing",
      himroots: "ISO/NABL batch screening for heavy metals and microbes",
      commercial: "Unpublished or batchless claims",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-[var(--color-background)] border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                How Himroots Compares
              </h2>
              <p className="text-[#d6cbbe] text-sm mt-1">
                High-altitude wild purity versus standard retail concentrates.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <BezelCard variant="gold">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-black/50">
                    <th scope="col" className="py-4 px-5 text-xs font-serif font-bold text-[#e4dcd1] uppercase tracking-wider w-2/5">
                      Standard
                    </th>
                    <th scope="col" className="py-4 px-5 text-xs font-serif font-bold text-black uppercase tracking-wider w-3/10 bg-gold-gradient">
                      Himroots
                    </th>
                    <th scope="col" className="py-4 px-5 text-xs font-serif font-bold text-[#c7baa9] uppercase tracking-wider w-3/10">
                      Conventional Brands
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.07] text-xs sm:text-sm">
                  {criteria.map((item, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02] transition-colors duration-300">
                      <th scope="row" className="py-3.5 px-5 font-medium text-white text-left">
                        {item.parameter}
                      </th>
                      <td className="py-3.5 px-5 bg-[var(--color-primary)]/5 border-x border-[rgba(223,183,108,0.16)] text-[#ebe3d7]">
                        <div className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-0.5" aria-hidden="true" />
                          <span className="font-medium text-white">{item.himroots}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-5 text-[#c7baa9]">
                        <div className="flex items-start gap-2">
                          <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item.commercial}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </BezelCard>
        </Reveal>
      </div>
    </section>
  );
}
