import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  CaretLeft,
  CaretRight,
  Drop,
  Sparkle,
  Sun,
  ShieldCheck,
  Fire,
  ArrowUpRight,
} from "@phosphor-icons/react";
import { Reveal } from "@/components/ui/Reveal";

interface CategoryItem {
  id: string;
  name: string;
  subtitle: string;
  themeClass: string;
  icon: typeof Drop;
  accentText: string;
  image: string;
  link: string;
}

export function CategoryTrack() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const categories: CategoryItem[] = [
    {
      id: "cat-pulp",
      name: "Pure Pulp & Juice",
      subtitle: "Unfiltered Raw Concentrate",
      themeClass: "card-theme-berry",
      icon: Sun,
      accentText: "94% Berry Pulp",
      image: "/images/himroots-sea-buckthorn-pulp.jpg",
      link: "/products/sea-buckthorn-pulp",
    },
    {
      id: "cat-oil",
      name: "Cold-Pressed Face Oil",
      subtitle: "Pure Seed & Berry Lipids",
      themeClass: "card-theme-amber",
      icon: Drop,
      accentText: "30 ml Dropper",
      image: "/images/pulp-omega-profile.jpg",
      link: "/products/sea-buckthorn-face-oil",
    },
    {
      id: "cat-supplements",
      name: "Daily Softgels",
      subtitle: "Cellular Hydration Ritual",
      themeClass: "card-theme-gold",
      icon: Sparkle,
      accentText: "60 Softgels",
      image: "/images/himroots-sea-buckthorn-capsules.jpg",
      link: "/products/sea-buckthorn-capsules",
    },
    {
      id: "cat-tisanes",
      name: "Herbal Mountain Tea",
      subtitle: "Sea Buckthorn & Tulsi Infusion",
      themeClass: "card-theme-forest",
      icon: ShieldCheck,
      accentText: "Caffeine-Free",
      image: "/images/sea-buckthorn-frost-harvest.jpg",
      link: "/products/himalayan-herbal-tea",
    },
    {
      id: "cat-shots",
      name: "Daily Immunity Shots",
      subtitle: "Turmeric, Piperine & Raw Honey",
      themeClass: "card-theme-terracotta",
      icon: Fire,
      accentText: "15 × 20 ml",
      image: "/images/himroots-harvest-berries.jpg",
      link: "/products/sea-buckthorn-immunity-shots",
    },
    {
      id: "cat-bundles",
      name: "All Formulations",
      subtitle: "Complete Himalayan Range",
      themeClass: "card-theme-slate",
      icon: Sparkle,
      accentText: "6 Formulations",
      image: "/images/pulp-pack2-bundle.jpg",
      link: "/shop",
    },
  ];

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -320 : 320;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-10 sm:py-12 bg-[#0c0b0a] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-serif text-white">
                Shop By Category
              </h2>
              <p className="text-sm text-[#b2a290] mt-1">
                Curated harvest collections from 12,000+ ft in Ladakh and Spiti.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Scroll categories left"
                className="w-10 h-10 rounded-full bg-white/[0.04] ring-1 ring-white/10 hover:ring-[var(--color-primary)]/60 text-[#e4dcd1] hover:text-[var(--color-primary)] flex items-center justify-center transition-[color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
              >
                <CaretLeft weight="light" className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Scroll categories right"
                className="w-10 h-10 rounded-full bg-white/[0.04] ring-1 ring-white/10 hover:ring-[var(--color-primary)]/60 text-[#e4dcd1] hover:text-[var(--color-primary)] flex items-center justify-center transition-[color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
              >
                <CaretRight weight="light" className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Reveal>

        <div
          ref={scrollRef}
          className="flex items-stretch gap-5 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {categories.map((cat) => {
            const IconComp = cat.icon;
            return (
              <div
                key={cat.id}
                className="flex-shrink-0 w-[232px] sm:w-[252px] snap-start bezel-shell group"
              >
                <Link
                  to={cat.link}
                  className={`h-full p-4 flex flex-col justify-between cursor-pointer ${cat.themeClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-medium text-[var(--color-primary-light)]">
                        {cat.accentText}
                      </span>
                      <IconComp weight="light" className="w-4 h-4 text-[var(--color-primary)]" aria-hidden="true" />
                    </div>

                    <div className="relative rounded-2xl overflow-hidden h-24 w-full mb-3 bg-black/50 ring-1 ring-white/[0.06]">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
                      />
                    </div>

                    <h3 className="text-base font-serif font-bold text-white mb-0.5 group-hover:text-[var(--color-primary)] transition-colors duration-300">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#c7baa9] leading-snug">
                      {cat.subtitle}
                    </p>
                  </div>

                  <div className="pt-2.5 mt-3 border-t border-white/[0.08] flex items-center justify-between text-xs font-medium text-[var(--color-primary)]">
                    <span>Explore</span>
                    <ArrowUpRight weight="light" className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" aria-hidden="true" />
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
