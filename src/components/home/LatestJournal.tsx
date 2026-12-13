import { Link } from "react-router-dom";
import { ArrowUpRight, Clock } from "@phosphor-icons/react";
import { BezelCard } from "@/components/ui/BezelCard";
import { IslandCta } from "@/components/ui/IslandCta";
import { Reveal } from "@/components/ui/Reveal";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  category: string;
  image: string;
  link: string;
}

export function LatestJournal() {
  const articles: Article[] = [
    {
      id: "art-1",
      title: "The Science of Rare Omega-7: How Palmitoleic Acid Rejuvenates Mucosal Barriers",
      excerpt:
        "Understand why Omega-7 is the body's secret structural lipid, hydrating deep cellular tissues, soothing dry eyes, and rejuvenating the skin barrier from within.",
      readTime: "3 min read",
      date: "October 2026",
      category: "Cellular Nutrition",
      image: "/images/pulp-omega-profile.jpg",
      link: "/about-sea-buckthorn",
    },
    {
      id: "art-2",
      title: "How to Take Raw Sea Buckthorn Pulp: The Morning Empty-Stomach Water Ritual",
      excerpt:
        "A practical guide to bio-absorption, optimal morning dilution ratios, and combining raw unheated honey for the ultimate natural daily wellness ritual.",
      readTime: "2 min read",
      date: "September 2026",
      category: "Daily Rituals",
      image: "/images/pulp-daily-ritual-guide.jpg",
      link: "/about-sea-buckthorn",
    },
    {
      id: "art-3",
      title: "Spiti & Ladakh Terroir: Why Sub-Zero Cold Deserts Yield 12× More Vitamin C",
      excerpt:
        "Exploring how harsh UV radiation and -30°C winter frost trigger an extraordinary survival response in wild thorny Hippophae rhamnoides bushes.",
      readTime: "4 min read",
      date: "August 2026",
      category: "Terroir Science",
      image: "/images/sea-buckthorn-frost-harvest.jpg",
      link: "/about",
    },
    {
      id: "art-4",
      title: "Sowa-Rigpa & Himalayan Folk Medicine: The Sacred History of the Golden Berry",
      excerpt:
        "Ancient Tibetan texts revered this thorny plant as a vital restorer of digestive fire (Drod) and lung stamina across high mountain passes.",
      readTime: "3 min read",
      date: "July 2026",
      category: "Heritage & Culture",
      image: "/images/hippophae-pegasus-mythology.jpg",
      link: "/about",
    },
  ];

  return (
    <section className="py-24 sm:py-28 lg:py-32 bg-black border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 sm:mb-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white">
                Himalayan Wellness Journal
              </h2>
              <p className="text-sm text-[#b2a290] mt-2">
                Research notes on Omega-7 lipids, morning rituals, and 12,000+ ft terroir.
              </p>
            </div>

            <IslandCta to="/about-sea-buckthorn" label="Explore All Research" variant="secondary" />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {articles.map((art, idx) => (
            <Reveal key={art.id} delayMs={idx * 70}>
              <BezelCard variant="gold" className="h-full group">
                <Link
                  to={art.link}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="relative h-44 overflow-hidden bg-black/60">
                      <img
                        src={art.image}
                        alt={art.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                      />
                      <span className="absolute top-3.5 left-3.5 bg-black/85 px-3 py-0.5 rounded-full text-xs uppercase font-bold tracking-wider text-[var(--color-primary)] ring-1 ring-white/15">
                        {art.category}
                      </span>
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="flex items-center gap-2.5 text-xs text-[#b2a290] font-mono mb-2.5 tabular-nums">
                        <span className="flex items-center gap-1">
                          <Clock weight="light" className="w-3.5 h-3.5 text-[var(--color-primary)]" aria-hidden="true" />
                          <span>{art.readTime}</span>
                        </span>
                        <span aria-hidden="true">•</span>
                        <span>{art.date}</span>
                      </div>

                      <h3 className="text-base font-bold font-serif text-white mb-2 group-hover:text-[var(--color-primary)] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] leading-snug line-clamp-2">
                        {art.title}
                      </h3>

                      <p className="text-sm text-[#c7baa9] leading-relaxed line-clamp-3">
                        {art.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-5 pt-2 flex items-center justify-between text-xs font-semibold text-[var(--color-primary)]">
                    <span>Read Research</span>
                    <ArrowUpRight weight="light" className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]" aria-hidden="true" />
                  </div>
                </Link>
              </BezelCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
