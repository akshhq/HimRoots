import { useState } from "react";
import { Star, CheckCircle, CaretLeft, CaretRight, Quotes } from "@phosphor-icons/react";
import { BezelCard } from "@/components/ui/BezelCard";
import { Reveal } from "@/components/ui/Reveal";

interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  headline: string;
  story: string;
  productName: string;
  productImage: string;
}

export function VerifiedTestimonials() {
  const reviews: Testimonial[] = [
    {
      id: "rev-1",
      name: "Rohit K.",
      location: "New Delhi",
      rating: 5,
      headline: "Remarkable Morning Energy Surge",
      story:
        "I've replaced commercial multivitamins with 10ml of Himroots Sea Buckthorn pulp diluted in lukewarm water every morning. Within two weeks, my sluggish morning fatigue vanished and my digestion feels completely reset. You can immediately taste the tart, raw unadulterated purity.",
      productName: "Himalayan Sea Buckthorn Juice (Pulp) 500ml",
      productImage: "/images/himroots-sea-buckthorn-pulp.jpg",
    },
    {
      id: "rev-2",
      name: "Dr. Ananya S.",
      location: "Bengaluru",
      rating: 5,
      headline: "Noticeable Skin Barrier Hydration & Glow",
      story:
        "As a dermatologist, I actively looked for a genuine cold-pressed source of rare Omega-7 (palmitoleic acid). Himroots softgels have dramatically helped my dry skin and eye strain from long screen hours. The amber apothecary bottle and lab transparency are exemplary.",
      productName: "Himroots Sea Buckthorn Oil Capsules (60s)",
      productImage: "/images/himroots-sea-buckthorn-capsules.jpg",
    },
    {
      id: "rev-3",
      name: "Vikramaditya P.",
      location: "Chandigarh",
      rating: 5,
      headline: "Finally, A Pure Brand with Zero Sugar",
      story:
        "Every sea buckthorn juice on supermarket shelves is loaded with apple concentrate, synthetic acidity regulators, or syrup. Himroots is 95% pure thick pulp with zero sugar. The combination with standardized curcumin is pure genius for joint recovery after workouts.",
      productName: "Sea Buckthorn Juice (Pulp) with Curcumin",
      productImage: "/images/himroots-sea-buckthorn-pulp.jpg",
    },
    {
      id: "rev-4",
      name: "Divya N.",
      location: "Mumbai",
      rating: 5,
      headline: "Inside-Out Radiance Ritual",
      story:
        "I ordered the Himalayan Duo pack with both the pulp and softgels. My chronic winter dry patches cleared up within 20 days and my skin has a natural golden glow. Love knowing it directly supports Ladakhi foraging communities at 12,000+ feet.",
      productName: "Himroots Himalayan Synergy Duo Pack",
      productImage: "/images/pulp-pack2-bundle.jpg",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const prevReview = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section className="py-12 sm:py-16 bg-[#0c0b0a] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                Customer Experiences
              </h2>
              <p className="text-sm text-[#b2a290] mt-1">
                Verified notes from daily routines across India.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={prevReview}
                aria-label="Previous review"
                className="w-10 h-10 rounded-full bg-white/[0.04] ring-1 ring-white/10 hover:ring-[var(--color-primary)]/60 text-[#e4dcd1] hover:text-[var(--color-primary)] flex items-center justify-center transition-[color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
              >
                <CaretLeft weight="light" className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextReview}
                aria-label="Next review"
                className="w-10 h-10 rounded-full bg-white/[0.04] ring-1 ring-white/10 hover:ring-[var(--color-primary)]/60 text-[#e4dcd1] hover:text-[var(--color-primary)] flex items-center justify-center transition-[color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
              >
                <CaretRight weight="light" className="w-5 h-5" />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {[reviews[activeIndex], reviews[(activeIndex + 1) % reviews.length]].map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 70}>
              <BezelCard variant="gold" className="h-full group">
                <div className="p-6 flex flex-col justify-between h-full relative">
                  <Quotes weight="light" className="absolute top-6 right-6 w-8 h-8 text-[var(--color-primary)]/15 pointer-events-none" aria-hidden="true" />

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center text-[var(--color-primary)]" aria-label={`${item.rating} out of 5 stars`}>
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} weight="fill" className="w-4 h-4" aria-hidden="true" />
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 bg-emerald-950/50 px-2.5 py-0.5 rounded-full ring-1 ring-emerald-700/50">
                        <CheckCircle weight="light" className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Verified Buyer</span>
                      </span>
                    </div>

                    <h3 className="text-lg font-bold font-serif text-white mb-2 group-hover:text-[var(--color-primary)] transition-colors duration-300">
                      "{item.headline}"
                    </h3>

                    <p className="text-sm text-[#d6cbbe] leading-relaxed mb-5 line-clamp-3">
                      {item.story}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4 mt-auto">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gold-gradient text-black font-bold flex items-center justify-center font-serif text-sm shrink-0">
                        {item.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white leading-tight">
                          {item.name}
                        </p>
                        <span className="text-xs text-[#b2a290] font-mono">
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 max-w-[200px] text-right">
                      <span className="text-xs text-[#b2a290] truncate hidden sm:inline">
                        {item.productName}
                      </span>
                      <img
                        src={item.productImage}
                        alt={item.productName}
                        loading="lazy"
                        className="w-10 h-10 rounded-xl object-cover bg-black/60 ring-1 ring-[rgba(223,183,108,0.3)] flex-shrink-0"
                      />
                    </div>
                  </div>
                </div>
              </BezelCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
