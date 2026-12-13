import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, ArrowUpRight } from "@phosphor-icons/react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { BezelCard } from "@/components/ui/BezelCard";

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed) return;
    setSubscribedEmail(trimmed);
    setNewsletterEmail("");
  };

  return (
    <footer className="bg-[var(--color-card)] pt-10 sm:pt-12 pb-10 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Brand & Quality Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pb-8 mb-8 border-b border-white/[0.08]">
          <BezelCard variant="gold">
            <div className="flex items-center gap-3 p-4">
              <CheckCircle weight="light" className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-white">100% Natural</div>
                <div className="text-xs text-[var(--color-muted-foreground)]">Wild botanicals</div>
              </div>
            </div>
          </BezelCard>

          <BezelCard variant="gold">
            <div className="flex items-center gap-3 p-4">
              <CheckCircle weight="light" className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-white">No Added Sugar</div>
                <div className="text-xs text-[var(--color-muted-foreground)]">Pure raw pulp</div>
              </div>
            </div>
          </BezelCard>

          <BezelCard variant="gold">
            <div className="flex items-center gap-3 p-4">
              <CheckCircle weight="light" className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-white">Zero Preservatives</div>
                <div className="text-xs text-[var(--color-muted-foreground)]">Raw vitality</div>
              </div>
            </div>
          </BezelCard>

          <BezelCard variant="gold">
            <div className="flex items-center gap-3 p-4">
              <CheckCircle weight="light" className="w-5 h-5 text-[var(--color-primary)] flex-shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-white">Vegan Friendly</div>
                <div className="text-xs text-[var(--color-muted-foreground)]">Plant-powered</div>
              </div>
            </div>
          </BezelCard>
        </div>

        {/* Footer 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 mb-10">
          {/* Brand Info */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link to="/" className="inline-flex flex-col items-start group mb-3">
              <span className="text-2xl font-serif font-bold text-[var(--color-primary)] tracking-[0.18em] uppercase">
                HIMROOTS
              </span>
              <span className="text-[11px] uppercase tracking-[0.28em] text-[var(--color-primary-light)] font-semibold mt-1">
                Pure • Natural • Wild
              </span>
            </Link>

            <p className="text-[#c7baa9] text-sm leading-relaxed mb-4 max-w-sm">
              Himroots brings the untouched vitality of wild-foraged Himalayan Sea Buckthorn directly to your daily routine. Ethically sourced from 12,000+ feet altitude in Ladakh and Spiti.
            </p>

            {/* Official Instagram Button */}
            <div className="mt-2">
              <a
                href="https://www.instagram.com/himroots.wellness/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] ring-1 ring-white/15 text-[#ebe3d7] hover:text-[var(--color-primary)] hover:ring-[var(--color-primary)]/60 transition-[color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] text-xs font-semibold"
              >
                <InstagramIcon className="w-4 h-4 flex-shrink-0" />
                <span>Follow @himroots.wellness</span>
                <ArrowUpRight weight="light" className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h2 className="font-serif font-bold uppercase tracking-wider text-sm mb-5 text-[var(--color-primary-light)]">
              Navigation
            </h2>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-[#c7baa9] hover:text-[var(--color-primary)] text-sm transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#c7baa9] hover:text-[var(--color-primary)] text-sm transition-colors">
                  Our Himalayan Story
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-[#c7baa9] hover:text-[var(--color-primary)] text-sm transition-colors">
                  Shop Formulations
                </Link>
              </li>
              <li>
                <Link to="/about-sea-buckthorn" className="text-[#c7baa9] hover:text-[var(--color-primary)] text-sm transition-colors inline-flex items-center gap-1.5">
                  <span>About Sea Buckthorn</span>
                  <span className="text-[11px] text-[var(--color-primary)] bg-[var(--color-primary)]/15 border border-[var(--color-border-gold)]/60 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Guide</span>
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-[#c7baa9] hover:text-[var(--color-primary)] text-sm transition-colors">
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>

          {/* Formulations */}
          <div className="lg:col-span-2">
            <h2 className="font-serif font-bold uppercase tracking-wider text-sm mb-5 text-[var(--color-primary-light)]">
              Formulations
            </h2>
            <ul className="space-y-3">
              <li>
                <Link to="/products/sea-buckthorn-pulp" className="text-[#c7baa9] hover:text-[var(--color-primary)] text-sm transition-colors">
                  Raw Berry Pulp (500ml)
                </Link>
              </li>
              <li>
                <Link to="/products/sea-buckthorn-capsules" className="text-[#c7baa9] hover:text-[var(--color-primary)] text-sm transition-colors">
                  Omega-7 Softgels (60s)
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-[#c7baa9] hover:text-[var(--color-primary)] text-sm transition-colors">
                  All Formulations
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter & Community Engagement */}
          <div className="lg:col-span-3">
            <h2 className="font-serif font-bold uppercase tracking-wider text-sm mb-3 text-[var(--color-primary-light)]">
              Let's Stay In Touch
            </h2>
            <p className="text-xs text-[#c7baa9] leading-relaxed mb-3">
              Receive notifications when rare sub-zero winter harvest batches are cold-pressed and bottled.
            </p>
            {subscribedEmail ? (
              <div
                role="status"
                className="p-3.5 rounded-2xl bg-emerald-950/40 ring-1 ring-emerald-500/40 text-xs text-emerald-200 space-y-1"
              >
                <div className="flex items-center gap-1.5 font-semibold text-emerald-300">
                  <CheckCircle weight="light" className="w-4 h-4 shrink-0" />
                  <span>Subscribed to harvest dispatches</span>
                </div>
                <p className="text-xs text-emerald-100/80 break-all">{subscribedEmail}</p>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-2.5">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address for harvest updates
                </label>
                <div className="flex items-center p-1 rounded-full bg-white/[0.04] ring-1 ring-white/15 focus-within:ring-[var(--color-primary)]/70">
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full h-9 bg-transparent px-3.5 text-xs text-white placeholder-[#9c8d7c] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-9 bg-gold-gradient text-black font-bold text-xs uppercase tracking-wider px-5 rounded-full shrink-0"
                  >
                    Join
                  </button>
                </div>
                <span className="text-xs text-[var(--color-muted-foreground)] block">
                  No spam. Only seasonal mountain harvest dispatches.
                </span>
              </form>
            )}

            {/* Grievance Redressal Officer */}
            <div className="mt-5 pt-4 border-t border-[var(--color-border)] text-xs text-[#c7baa9]">
              <span className="text-[11px] uppercase font-bold tracking-wider text-[var(--color-primary-light)] block mb-1">
                Grievance Redressal Officer:
              </span>
              <a href="mailto:anshalini@gmail.com" className="text-xs text-[var(--color-primary)] hover:underline block">
                anshalini@gmail.com
              </a>
              <span className="text-[11px] text-[var(--color-muted-foreground)] tabular-nums">+91 84286 11319</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Compliance Links & FSSAI */}
        <div className="border-t border-[var(--color-border)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[var(--color-muted-foreground)]">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center md:text-left">
            <span className="px-2.5 py-1 rounded bg-[var(--color-secondary)] border border-[var(--color-border-gold)]/30 text-[11px] font-mono text-[var(--color-primary)] font-bold">
              FSSAI CERTIFIED
            </span>
            <p>
              &copy; {new Date().getFullYear()} Himroots Wellness. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs">
            <Link to="/terms-and-conditions" className="text-[#c7baa9] hover:text-[var(--color-primary)] transition-colors">
              Terms & Conditions
            </Link>
            <span className="text-[#6b5e4f]" aria-hidden="true">•</span>
            <Link to="/refund-policy" className="text-[#c7baa9] hover:text-[var(--color-primary)] transition-colors">
              Refund Policy
            </Link>
            <span className="text-[#6b5e4f]" aria-hidden="true">•</span>
            <Link to="/privacy-policy" className="text-[#c7baa9] hover:text-[var(--color-primary)] transition-colors">
              Privacy Policy
            </Link>
            <span className="text-[#6b5e4f]" aria-hidden="true">•</span>
            <Link to="/contact" className="text-[#c7baa9] hover:text-[var(--color-primary)] transition-colors">
              Contact Care Desk
            </Link>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/himroots.wellness/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#c7baa9] hover:text-[var(--color-primary)] transition-colors flex items-center gap-1.5"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>Instagram</span>
            </a>
            <span className="hidden sm:inline font-mono text-[11px] text-[var(--color-muted-foreground)]">12,000+ Ft Wild Terroir</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
