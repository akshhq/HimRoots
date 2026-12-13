import { Medal, Heart, ShieldCheck } from "@phosphor-icons/react";
import { Reveal } from "@/components/ui/Reveal";

export function SocialImpactBanner() {
  return (
    <section className="py-10 sm:py-12 bg-[var(--color-background)] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
            <div className="py-5 sm:px-6 first:sm:pl-0 flex items-center gap-3.5">
              <Medal className="w-5 h-5 text-[var(--color-primary)] shrink-0" aria-hidden="true" />
              <div>
                <div className="text-base font-mono font-semibold text-white tabular-nums">100% Wild Foraged</div>
                <div className="text-xs text-[#b2a290]">Harvested across Ladakh and Spiti groves</div>
              </div>
            </div>

            <div className="py-5 sm:px-6 flex items-center gap-3.5">
              <Heart className="w-5 h-5 text-[var(--color-primary)] shrink-0" aria-hidden="true" />
              <div>
                <div className="text-base font-mono font-semibold text-white tabular-nums">150+ Harvester Families</div>
                <div className="text-xs text-[#b2a290]">Direct fair-price collective sourcing</div>
              </div>
            </div>

            <div className="py-5 sm:px-6 last:sm:pr-0 flex items-center gap-3.5">
              <ShieldCheck className="w-5 h-5 text-[var(--color-primary)] shrink-0" aria-hidden="true" />
              <div>
                <div className="text-base font-mono font-semibold text-white tabular-nums">12,000+ Ft Altitude</div>
                <div className="text-xs text-[#b2a290]">Sub-zero cold-chain packed with zero sugar</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
