import { Link } from "react-router-dom";
import {
  Sparkle,
  ArrowUpRight,
  Drop,
  Sun,
  Mountains,
  ShieldCheck,
  Heartbeat,
} from "@phosphor-icons/react";
import { BezelCard } from "@/components/ui/BezelCard";
import { Reveal } from "@/components/ui/Reveal";

interface BotanicalItem {
  id: string;
  name: string;
  botanicalName: string;
  origin: string;
  tag: string;
  description: string;
  icon: typeof Sun;
  link: string;
  bentoSpan: string;
  featuredImage?: string;
}

export function BotanicalSpotlight() {
  const botanicals: BotanicalItem[] = [
    {
      id: "bot-sbt",
      name: "Wild Sea Buckthorn",
      botanicalName: "Hippophae Rhamnoides",
      origin: "Ladakh & Spiti (12,000+ Ft)",
      tag: "Flagship Superfruit",
      description:
        "12× Vitamin C of oranges, full-spectrum Omegas 3, 6, 7 & 9, and 190+ bioactives supporting daily cellular vitality.",
      icon: Sun,
      link: "/products/sea-buckthorn-pulp",
      bentoSpan: "md:col-span-7 md:row-span-2",
      featuredImage: "/images/himroots-harvest-berries.jpg",
    },
    {
      id: "bot-curcumin",
      name: "Standardized Curcumin",
      botanicalName: "Curcuma Longa (95%)",
      origin: "High-Curcumin Terroir",
      tag: "Active Curcuminoids",
      description:
        "Standardized extract delivering targeted antioxidant defense, amplified by natural sea buckthorn lipids.",
      icon: Heartbeat,
      link: "/products/sea-buckthorn-pulp",
      bentoSpan: "md:col-span-5",
    },
    {
      id: "bot-shilajit",
      name: "Purified Himalayan Shilajit",
      botanicalName: "Asphaltum Punjabianum",
      origin: "High-Altitude Rock Fissures",
      tag: "Fulvic Acid Matrix",
      description:
        "Natural mineral pitch hand-purified using traditional Surya-Tapi methods for lasting stamina and energy.",
      icon: Mountains,
      link: "/shop",
      bentoSpan: "md:col-span-5",
    },
    {
      id: "bot-saffron",
      name: "Mongra Kashmiri Saffron",
      botanicalName: "Crocus Sativus",
      origin: "Pampore Alluvial Valleys",
      tag: "Grade-1 Filaments",
      description:
        "Lab-tested crimson filaments naturally rich in crocin, safranal, and restorative botanical antioxidants.",
      icon: Sparkle,
      link: "/shop",
      bentoSpan: "md:col-span-4",
    },
    {
      id: "bot-lavender",
      name: "Mountain Chamomile & Lavender",
      botanicalName: "Matricaria & Lavandula",
      origin: "Alpine Foothills & High Valleys",
      tag: "Calming Terpenes",
      description:
        "Sun-cured floral blossoms and steam-distilled essential oils supporting restful sleep and calm balance.",
      icon: Drop,
      link: "/products/himalayan-herbal-tea",
      bentoSpan: "md:col-span-4",
    },
    {
      id: "bot-honey",
      name: "Trans-Himalayan Raw Honey",
      botanicalName: "Apis Cerana & Rock Bee",
      origin: "Wild Forest Canopies",
      tag: "Unheated & Raw",
      description:
        "Never pasteurized or ultra-filtered, preserving active enzymes, pollen grains, and medicinal mountain nectar.",
      icon: ShieldCheck,
      link: "/products/sea-buckthorn-immunity-shots",
      bentoSpan: "md:col-span-4",
    },
  ];

  return (
    <section className="py-24 sm:py-28 lg:py-32 bg-black border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-white mb-4">
              This Season's Botanical Spotlight
            </h2>
            <p className="text-[#d6cbbe] text-sm sm:text-base leading-relaxed">
              Six raw high-altitude specimens celebrated in traditional Himalayan healing and studied in contemporary nutritional science.
            </p>
          </div>
        </Reveal>

        {/* Asymmetrical Bento Grid (collapses to 1-col below md:) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {botanicals.map((bot, idx) => {
            const IconComp = bot.icon;
            const isHeroBento = idx === 0;
            return (
              <Reveal key={bot.id} delayMs={idx * 65} className={`col-span-1 ${bot.bentoSpan}`}>
                <BezelCard variant={isHeroBento ? "gold" : "neutral"} className="h-full group">
                  <div className="p-6 sm:p-7 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-primary-light)] bg-white/[0.04] px-3 py-1 rounded-full ring-1 ring-white/10">
                          {bot.tag}
                        </span>
                        <IconComp weight="light" className="w-5 h-5 text-[var(--color-primary)]" aria-hidden="true" />
                      </div>

                      {bot.featuredImage && (
                        <div className="relative rounded-[1.25rem] overflow-hidden h-56 sm:h-64 mb-5 ring-1 ring-white/[0.08]">
                          <img
                            src={bot.featuredImage}
                            alt={bot.name}
                            loading="lazy"
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        </div>
                      )}

                      <h3 className={`${isHeroBento ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"} font-bold font-serif text-white mb-1 group-hover:text-[var(--color-primary)] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]`}>
                        {bot.name}
                      </h3>
                      <span className="text-xs italic text-[var(--color-primary-light)] block mb-1.5 font-serif">
                        {bot.botanicalName}
                      </span>

                      <span className="text-xs text-[#b2a290] font-mono block mb-3 uppercase tracking-wider">
                        {bot.origin}
                      </span>

                      <p className="text-sm text-[#d6cbbe] leading-relaxed mb-5 max-w-[52ch]">
                        {bot.description}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-white/[0.08] flex items-center justify-between text-xs font-semibold text-[var(--color-primary)]">
                      <Link
                        to={bot.link}
                        className="inline-flex items-center gap-1.5 hover:text-[var(--color-primary-light)] transition-colors"
                      >
                        <span>Explore Formulation</span>
                        <ArrowUpRight weight="light" className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </BezelCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
