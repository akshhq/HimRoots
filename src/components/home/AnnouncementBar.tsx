import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Sparkle, ShieldCheck, Phone, Globe, CaretRight } from "@phosphor-icons/react";

export function AnnouncementBar() {
  const announcements = [
    {
      icon: Sparkle,
      text: "Pure Himalayan Sea Buckthorn — Free Cold-Chain Delivery Across India",
      link: "/shop",
      linkText: "Shop Harvest",
    },
    {
      icon: ShieldCheck,
      text: "Prepaid Security: Official Support +91 84286 11319 • We never ask for OTPs",
      link: "/contact",
      linkText: "Verify Security",
    },
    {
      icon: Globe,
      text: "International Shipping Available — Wild-Harvested at 12,000+ Ft in Ladakh & Spiti",
      link: "/contact",
      linkText: "Worldwide Inquiries",
    },
    {
      icon: Sparkle,
      text: "Wild Winter Harvest Batches Live — Rare Omega-7 & 190+ Active Bioactives",
      link: "/about-sea-buckthorn",
      linkText: "Discover Terroir",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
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

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [announcements.length, isPaused, prefersReducedMotion]);

  const current = announcements[currentIndex];
  const IconComponent = current.icon;

  return (
    <div
      className="bg-[#050505] border-b border-[var(--color-border)] text-xs text-[var(--color-muted-foreground)] py-2 px-3 sm:px-6 relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left Indicator on Desktop */}
        <div className="hidden md:flex items-center gap-2 text-xs font-medium text-[var(--color-primary)] shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" aria-hidden="true" />
          <span>Himroots Despatch</span>
        </div>

        {/* Center Message */}
        <div className="flex-1 min-w-0 flex items-center justify-center text-center gap-2 text-xs">
          <IconComponent weight="light" className="w-3.5 h-3.5 text-[var(--color-primary)] flex-shrink-0 hidden sm:inline" aria-hidden="true" />
          <span className="text-[#ebe3d7] font-medium tracking-wide truncate">
            {current.text}
          </span>
          {current.linkText && (
            <Link
              to={current.link}
              className="hidden lg:inline-flex items-center gap-1 text-[var(--color-primary)] hover:text-[var(--color-primary-light)] font-semibold tracking-wider uppercase text-[11px] underline ml-1.5 shrink-0"
            >
              <span>{current.linkText}</span>
              <CaretRight weight="light" className="w-3 h-3" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Right Contact Quick Pill */}
        <a
          href="tel:+918428611319"
          className="hidden lg:flex items-center gap-1.5 text-[11px] text-[#c7baa9] hover:text-[var(--color-primary)] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] shrink-0 tabular-nums"
        >
          <Phone weight="light" className="w-3.5 h-3.5 text-[var(--color-primary)]" aria-hidden="true" />
          <span>+91 84286 11319</span>
        </a>
      </div>
    </div>
  );
}
