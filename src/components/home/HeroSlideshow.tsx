import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  Mountains,
  Drop,
  Sun,
  Sparkle,
  CaretLeft,
  CaretRight,
  ShieldCheck,
  Pause,
  Play,
} from "@phosphor-icons/react";
import { BezelCard } from "@/components/ui/BezelCard";
import { IslandCta } from "@/components/ui/IslandCta";

interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badges: { icon: typeof Mountains; label: string }[];
  ctaPrimaryText: string;
  ctaPrimaryLink: string;
  ctaSecondaryText: string;
  ctaSecondaryLink: string;
  image: string;
  imageAlt: string;
  altitudeTag: string;
}

export function HeroSlideshow() {
  const slides: HeroSlide[] = [
    {
      id: "slide-1",
      title: "Seabuckthorn Goldenberry",
      subtitle: "The Ancient Elixir of the High Himalayas",
      description:
        "Wild-foraged at 12,000+ feet in the glacial valleys of Ladakh and Spiti. Raw, unfiltered, and packed with 190+ bioactives, Vitamin C, and rare Omega 3, 6, 7 & 9.",
      badges: [
        { icon: Mountains, label: "12,000+ Ft Terroir" },
        { icon: Sun, label: "12× Vitamin C vs Oranges" },
        { icon: Drop, label: "Rare Omega-7 Matrix" },
      ],
      ctaPrimaryText: "Explore Formulations",
      ctaPrimaryLink: "/shop",
      ctaSecondaryText: "Discover Terroir",
      ctaSecondaryLink: "/about-sea-buckthorn",
      image: "/images/himroots-harvest-berries.jpg",
      imageAlt: "Wild-Harvested Himalayan Sea Buckthorn Golden Berries",
      altitudeTag: "12,000+ Ft Altitude",
    },
    {
      id: "slide-2",
      title: "Himalayan Sea Buckthorn Capsules",
      subtitle: "Cold-Pressed Seed & Berry Oil in Vegan Softgels",
      description:
        "A concentrated plant source of rare Omega-7 (Palmitoleic Acid) to nourish deep cellular moisture, skin barrier elasticity, and cardiovascular wellness.",
      badges: [
        { icon: Drop, label: "Peak Omega-7 Potency" },
        { icon: Sparkle, label: "100% Vegan Softgel" },
        { icon: ShieldCheck, label: "Hexane & Solvent Free" },
      ],
      ctaPrimaryText: "Shop Softgels",
      ctaPrimaryLink: "/products/sea-buckthorn-capsules",
      ctaSecondaryText: "View Clinical Profile",
      ctaSecondaryLink: "/about-sea-buckthorn",
      image: "/images/himroots-sea-buckthorn-capsules.jpg",
      imageAlt: "Himroots Sea Buckthorn Softgel Oil Capsules",
      altitudeTag: "60 Softgels • 100% Pure",
    },
    {
      id: "slide-3",
      title: "Raw Liquid Pulp with Curcumin",
      subtitle: "Pure Unfiltered Himalayan Berry Concentrate",
      description:
        "94% raw Sea Buckthorn berry pulp paired with standardized Curcumin extract and zero added sugar. Mix 10 ml with water each morning for enduring vitality.",
      badges: [
        { icon: Sun, label: "Buffered L-Ascorbic Acid" },
        { icon: Mountains, label: "Zero Added Sugar" },
        { icon: Drop, label: "Curcumin Synergy" },
      ],
      ctaPrimaryText: "Order Pure Pulp",
      ctaPrimaryLink: "/products/sea-buckthorn-pulp",
      ctaSecondaryText: "How To Consume",
      ctaSecondaryLink: "/products/sea-buckthorn-pulp",
      image: "/images/himroots-sea-buckthorn-pulp.jpg",
      imageAlt: "Himalayan Sea Buckthorn Juice Pulp with Curcumin",
      altitudeTag: "500ml • 25 Servings",
    },
    {
      id: "slide-4",
      title: "The Winter Frost Harvest",
      subtitle: "Hand-Gathered in Sub-Zero Valleys of Ladakh",
      description:
        "Thriving through -30°C winter nights and high-altitude sun, every wild berry concentrates dense protective polyphenols without monoculture shortcuts.",
      badges: [
        { icon: Mountains, label: "Wild-Foraged by SHGs" },
        { icon: ShieldCheck, label: "Third-Party Lab Tested" },
        { icon: Sparkle, label: "Ethical Living Wages" },
      ],
      ctaPrimaryText: "Our Himalayan Story",
      ctaPrimaryLink: "/about",
      ctaSecondaryText: "Shop All Formulations",
      ctaSecondaryLink: "/shop",
      image: "/images/sea-buckthorn-frost-harvest.jpg",
      imageAlt: "Frost-covered Himalayan Sea Buckthorn Harvest",
      altitudeTag: "Sub-Zero Alpine Terroir",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isHoverPaused || isFocusPaused || isUserPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 6500);
    return () => clearInterval(timer);
  }, [isHoverPaused, isFocusPaused, isUserPaused, prefersReducedMotion, nextSlide]);

  const active = slides[currentSlide];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured Himalayan formulations"
      className="relative overflow-hidden pt-6 sm:pt-10 pb-10 sm:pb-14 border-b border-white/[0.08] bg-[var(--color-background)]"
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      onFocusCapture={() => setIsFocusPaused(true)}
      onBlurCapture={() => setIsFocusPaused(false)}
    >
      {/* Subtle Alpine Peaks Background Backdrop */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
        <img
          src="/images/himalayan-hero-peaks.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090b] via-[#09090b]/85 to-[#09090b]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Editorial Typography Split */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col items-start text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] xl:text-[60px] font-bold text-white mb-3 leading-[1.06] font-serif">
              {active.title}
            </h1>

            <h2 className="text-lg sm:text-xl md:text-2xl font-medium text-[var(--color-primary)] font-serif leading-snug mb-5">
              {active.subtitle}
            </h2>

            <p className="text-sm sm:text-base text-[#d6cbbe] leading-relaxed max-w-[56ch] mb-8">
              {active.description}
            </p>

            {/* Hairline Botanical Highlights Row */}
            <div className="inline-flex flex-wrap items-center gap-x-6 gap-y-3 py-3.5 px-5 rounded-full bg-white/[0.03] ring-1 ring-white/10 text-xs text-[#e4dcd1] mb-9">
              {active.badges.map((badge, idx) => {
                const IconComp = badge.icon;
                return (
                  <div key={idx} className="flex items-center gap-2">
                    <IconComp weight="light" className="w-4 h-4 text-[var(--color-primary)] flex-shrink-0" aria-hidden="true" />
                    <span className="tracking-[0.12em] uppercase font-medium text-[11px] sm:text-xs text-[#ebe3d7]">
                      {badge.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Island Button-in-Button Pill CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
              <IslandCta to={active.ctaPrimaryLink} label={active.ctaPrimaryText} variant="primary" />

              <Link
                to={active.ctaSecondaryLink}
                className="inline-flex items-center justify-center rounded-full px-6 py-3 bg-white/[0.04] ring-1 ring-white/15 hover:ring-[var(--color-primary)]/60 hover:bg-white/[0.08] text-xs font-semibold uppercase tracking-[0.14em] text-[#ebe3d7] hover:text-[var(--color-primary)] transition-[color,background-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
              >
                {active.ctaSecondaryText}
              </Link>
            </div>
          </div>

          {/* Double-Bezel Machined Showcase Frame */}
          <div className="lg:col-span-5 xl:col-span-5 relative mt-4 lg:mt-0">
            <BezelCard variant="gold" className="group">
              <div className="relative h-[300px] sm:h-[390px] lg:h-[440px] w-full overflow-hidden">
                <img
                  src={active.image}
                  alt={active.imageAlt}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                />

                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-5 sm:p-6 flex items-end justify-between gap-3">
                  <div>
                    <span className="text-[11px] uppercase font-semibold tracking-[0.18em] text-[var(--color-primary)] block mb-0.5">
                      Wild Himalayan Terroir
                    </span>
                    <p className="text-sm sm:text-base font-serif font-bold text-white">
                      Hippophae Rhamnoides
                    </p>
                  </div>
                  <span className="text-[11px] text-[#ebe3d7] bg-black/80 px-3 py-1 rounded-full ring-1 ring-[rgba(223,183,108,0.4)] font-medium shrink-0">
                    {active.altitudeTag}
                  </span>
                </div>
              </div>
            </BezelCard>
          </div>
        </div>

        {/* Hairline Carousel Navigation & Indicators */}
        <div className="flex items-center justify-between pt-5 mt-8 border-t border-white/[0.08]">
          <div className="flex items-center gap-1" role="tablist" aria-label="Choose a slide">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={currentSlide === idx}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                className="min-w-[28px] min-h-[28px] flex items-center justify-center rounded-full"
              >
                <span
                  className={`h-1.5 rounded-full transition-[width,background-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    currentSlide === idx
                      ? "w-8 bg-[var(--color-primary)]"
                      : "w-2 bg-[#4a4236] hover:bg-[#7a6d5c]"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsUserPaused((p) => !p)}
              aria-label={isUserPaused ? "Resume slideshow" : "Pause slideshow"}
              aria-pressed={isUserPaused}
              className="w-10 h-10 rounded-full bg-white/[0.04] ring-1 ring-white/10 hover:ring-[var(--color-primary)]/60 text-[#e4dcd1] hover:text-[var(--color-primary)] flex items-center justify-center transition-[color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
            >
              {isUserPaused ? <Play weight="light" className="w-4 h-4" aria-hidden="true" /> : <Pause weight="light" className="w-4 h-4" aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full bg-white/[0.04] ring-1 ring-white/10 hover:ring-[var(--color-primary)]/60 text-[#e4dcd1] hover:text-[var(--color-primary)] flex items-center justify-center transition-[color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
            >
              <CaretLeft weight="light" className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="text-xs font-mono text-[#b2a290] px-2 tabular-nums" aria-live="polite" aria-atomic="true">
              0{currentSlide + 1} / 0{slides.length}
              <span className="sr-only">: {active.title}</span>
            </span>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full bg-white/[0.04] ring-1 ring-white/10 hover:ring-[var(--color-primary)]/60 text-[#e4dcd1] hover:text-[var(--color-primary)] flex items-center justify-center transition-[color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
            >
              <CaretRight weight="light" className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
