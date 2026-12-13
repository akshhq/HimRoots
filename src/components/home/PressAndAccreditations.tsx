import { ShieldCheck } from "@phosphor-icons/react";
import { BezelCard } from "@/components/ui/BezelCard";
import { Reveal } from "@/components/ui/Reveal";

export function PressAndAccreditations() {
  const pressArticles = [
    {
      publisher: "The Himalayan Journal",
      headline: "How HimRoots Is Revitalizing Trans-Himalayan Goldenberry Harvesting in Ladakh",
      readTime: "3 min read",
    },
    {
      publisher: "Indian Wellness Review",
      headline: "The Science of High-Altitude Omega-7: Why 12,000+ Ft Terroir Matters",
      readTime: "2 min read",
    },
    {
      publisher: "Sustainable India",
      headline: "Empowering Rural Women Collectives Across Spiti Valley Through Direct Ethical Trade",
      readTime: "4 min read",
    },
    {
      publisher: "Pure Food Chronicles",
      headline: "Zero Added Sugar, 190+ Bioactives: Breaking Down HimRoots Raw Unfiltered Pulp",
      readTime: "2 min read",
    },
  ];

  const certifications = [
    { label: "FSSAI Licensed", sub: "Central Food Safety Authority" },
    { label: "cGMP Certified", sub: "Current Good Manufacturing Practices" },
    { label: "100% Cold-Pressed", sub: "Zero Thermal Degradation" },
    { label: "Heavy Metal Screened", sub: "Independent ISO/NABL Lab Verified" },
    { label: "Zero Added Sugar", sub: "100% Pure Raw Botanical Pulp" },
    { label: "Non-GMO & Vegan", sub: "Ethically Wild-Harvested" },
  ];

  return (
    <section className="py-24 sm:py-28 lg:py-32 bg-[#040404] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <Reveal>
          <div className="mb-16 pb-14 border-b border-white/[0.08]">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
                Institutional Quality Accreditations
              </h2>
              <p className="text-sm text-[#b2a290]">
                Certified safety, clean processing, and regulatory compliance across every harvest batch.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {certifications.map((cert, idx) => (
                <BezelCard key={idx} variant="neutral">
                  <div className="p-4 flex flex-col items-center text-center h-full">
                    <ShieldCheck weight="light" className="w-5 h-5 text-[var(--color-primary)] mb-2.5" aria-hidden="true" />
                    <h3 className="text-xs sm:text-sm font-bold text-white mb-1 leading-tight font-sans">
                      {cert.label}
                    </h3>
                    <span className="text-xs text-[#b2a290] leading-snug">
                      {cert.sub}
                    </span>
                  </div>
                </BezelCard>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  In The Press
                </h2>
                <p className="text-sm text-[#b2a290] mt-1.5">
                  Editorial mentions covering Himalayan sourcing, Omega-7 science, and cooperative trade.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {pressArticles.map((item, idx) => (
                <BezelCard key={idx} variant="neutral" className="h-full">
                  <article className="p-6 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-[var(--color-primary-light)] mb-3.5 font-semibold uppercase tracking-wider">
                        <span>{item.publisher}</span>
                        <span className="text-[#b2a290] shrink-0">{item.readTime}</span>
                      </div>

                      <h3 className="text-sm sm:text-base font-serif font-bold text-white leading-snug">
                        "{item.headline}"
                      </h3>
                    </div>
                  </article>
                </BezelCard>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
