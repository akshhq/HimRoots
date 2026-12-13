import { ShieldCheck, Handshake } from "@phosphor-icons/react";
import { BezelCard } from "@/components/ui/BezelCard";
import { IslandCta } from "@/components/ui/IslandCta";
import { Reveal } from "@/components/ui/Reveal";

export function PhilosophyBillboard() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36 bg-black border-b border-white/[0.08]">
      <div className="absolute inset-0 z-0 opacity-25">
        <img
          src="/images/himalayan-harvest.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/60" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-white mb-6 leading-tight">
            Source-to-Bottle Integrity Rooted in the Mountains
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-[#e4dcd1] leading-relaxed mb-10 max-w-[56ch]">
            We are building India's purest source-to-bottle Himalayan wellness brand. By partnering directly with foraging families and women self-help collectives across Ladakh and Spiti at 12,000+ feet, we bring raw alpine produce straight to conscious homes.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            <BezelCard variant="neutral">
              <div className="p-5 flex items-start gap-3.5">
                <ShieldCheck weight="light" className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-serif font-bold text-white mb-1">Zero Middlemen Brokers</h3>
                  <p className="text-sm text-[#c7baa9] leading-relaxed">
                    Direct traceability to indigenous mountain foraging collectives.
                  </p>
                </div>
              </div>
            </BezelCard>

            <BezelCard variant="neutral">
              <div className="p-5 flex items-start gap-3.5">
                <Handshake weight="light" className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-serif font-bold text-white mb-1">Ethical Living Wages</h3>
                  <p className="text-sm text-[#c7baa9] leading-relaxed">
                    Fair economic compensation empowering high-altitude mountain women.
                  </p>
                </div>
              </div>
            </BezelCard>
          </div>

          <IslandCta to="/about" label="Read Our Himalayan Story" variant="secondary" />
        </Reveal>
      </div>
    </section>
  );
}
