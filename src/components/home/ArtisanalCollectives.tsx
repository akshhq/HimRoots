import { Link } from "react-router-dom";
import { Users, ArrowUpRight, ShieldCheck } from "@phosphor-icons/react";
import { BezelCard } from "@/components/ui/BezelCard";
import { Reveal } from "@/components/ui/Reveal";

interface Collective {
  id: string;
  name: string;
  valley: string;
  elevation: string;
  harvestersCount: string;
  specialty: string;
  image: string;
  link: string;
}

export function ArtisanalCollectives() {
  const collectives: Collective[] = [
    {
      id: "ladakh-shg",
      name: "Ladakh High-Altitude Women's SHG",
      valley: "Leh & Nubra Valley",
      elevation: "11,500+ Ft",
      harvestersCount: "52 Indigenous Women Foragers",
      specialty: "Sub-zero wild sea buckthorn harvesting and careful hand-sorting of intact golden berries.",
      image: "/images/himroots-harvest-berries.jpg",
      link: "/about",
    },
    {
      id: "spiti-coop",
      name: "Spiti Valley Bio-Reserve Cooperative",
      valley: "Kaza & Tabo Basin",
      elevation: "12,500+ Ft",
      harvestersCount: "48 Traditional Mountain Harvesters",
      specialty: "Cold-pressed seed extraction and small-batch high-altitude botanical processing.",
      image: "/images/himalayan-harvest.jpg",
      link: "/about",
    },
    {
      id: "kinnaur-guild",
      name: "Upper Sutlej Alpine Foragers Guild",
      valley: "Kinnaur High River Valleys",
      elevation: "9,500+ Ft",
      harvestersCount: "34 Forager Families",
      specialty: "Wild mountain botanicals, tulsi leaves, and medicinal high-valley forest herbs across terraced watersheds.",
      image: "/images/sea-buckthorn-frost-harvest.jpg",
      link: "/about",
    },
  ];

  const [lead, second, third] = collectives;

  return (
    <section className="py-24 sm:py-28 lg:py-32 bg-[#0c0b0a] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-20">
            <div className="max-w-xl">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-white mb-3">
                Our Mountain Foraging Collectives
              </h2>
              <p className="text-[#d6cbbe] text-sm sm:text-base leading-relaxed">
                Direct fair-trade partnerships with self-help groups and indigenous foraging families across Ladakh, Spiti, and Kinnaur.
              </p>
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-primary)] shrink-0">
              134+ Direct Partner Harvesters
            </span>
          </div>
        </Reveal>

        {/* Asymmetric 7/5 Bento Split + Horizontal Feature (breaks 3-equal-card symmetry) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7">
          {[
            { item: lead, span: "md:col-span-7", delay: 0 },
            { item: second, span: "md:col-span-5", delay: 80 },
          ].map(({ item, span, delay }) => (
            <Reveal key={item.id} delayMs={delay} className={span}>
              <BezelCard variant="gold" className="h-full group">
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <div className="relative h-64 overflow-hidden bg-black/50">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-black/40 to-transparent" />

                      <div className="absolute top-3.5 right-3.5 bg-[#09090b]/90 px-3 py-1 rounded-full text-xs font-mono text-[var(--color-primary)] ring-1 ring-white/15 font-semibold tabular-nums">
                        {item.elevation}
                      </div>

                      <div className="absolute bottom-4 left-5 right-5">
                        <span className="text-xs text-[#d6cbbe] font-mono uppercase tracking-wider block mb-0.5">
                          {item.valley}
                        </span>
                        <h3 className="text-xl font-serif font-bold text-white leading-tight">
                          {item.name}
                        </h3>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-primary-light)] mb-2.5">
                        <Users className="w-4 h-4 text-[var(--color-primary)]" aria-hidden="true" />
                        <span>{item.harvestersCount}</span>
                      </div>

                      <p className="text-sm text-[#c7baa9] leading-relaxed max-w-[54ch]">
                        {item.specialty}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-5 pt-3.5 border-t border-white/[0.08] flex items-center justify-between text-xs font-semibold text-[var(--color-primary)]">
                    <Link
                      to={item.link}
                      className="inline-flex items-center gap-1.5 hover:text-[var(--color-primary-light)] transition-colors"
                    >
                      <span>Explore Collective Sourcing</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]" aria-hidden="true" />
                    </Link>
                    <ShieldCheck className="w-4 h-4 text-emerald-400/85" aria-hidden="true" />
                  </div>
                </div>
              </BezelCard>
            </Reveal>
          ))}

          {/* Full-width Horizontal Feature Strip */}
          {third && (
            <Reveal delayMs={140} className="md:col-span-12">
              <BezelCard variant="neutral" className="group">
                <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                  <div className="md:col-span-5 relative h-56 md:h-64 overflow-hidden bg-black/50">
                    <img
                      src={third.image}
                      alt={third.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                    />
                    <div className="absolute top-3.5 left-3.5 bg-[#09090b]/90 px-3 py-1 rounded-full text-xs font-mono text-[var(--color-primary)] ring-1 ring-white/15 font-semibold tabular-nums">
                      {third.elevation}
                    </div>
                  </div>

                  <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between h-full">
                    <div>
                      <span className="text-xs text-[#b2a290] font-mono uppercase tracking-wider block mb-1">
                        {third.valley}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-2">
                        {third.name}
                      </h3>
                      <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-primary-light)] mb-3">
                        <Users className="w-4 h-4 text-[var(--color-primary)]" aria-hidden="true" />
                        <span>{third.harvestersCount}</span>
                      </div>
                      <p className="text-sm text-[#c7baa9] leading-relaxed max-w-[60ch]">
                        {third.specialty}
                      </p>
                    </div>

                    <div className="pt-5 mt-5 border-t border-white/[0.08] flex items-center justify-between text-xs font-semibold text-[var(--color-primary)]">
                      <Link
                        to={third.link}
                        className="inline-flex items-center gap-1.5 hover:text-[var(--color-primary-light)] transition-colors"
                      >
                        <span>Explore Collective Sourcing</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]" aria-hidden="true" />
                      </Link>
                      <ShieldCheck className="w-4 h-4 text-emerald-400/85" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </BezelCard>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
