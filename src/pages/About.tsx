import { Link } from "react-router-dom";
import { ArrowUpRight, Mountains, ShieldCheck, Handshake } from "@phosphor-icons/react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { BezelCard } from "@/components/ui/BezelCard";
import { IslandCta } from "@/components/ui/IslandCta";
import { Reveal } from "@/components/ui/Reveal";
import { SEO } from "@/components/common/SEO";

export default function About() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Our Himalayan Roots & Story",
    description: "Discover the origins of Himroots Wellness, ethically wild-foraged in Ladakh and Spiti at 12,000+ ft altitude.",
    url: "https://himroots.in/about",
  };

  return (
    <>
      <SEO
        title="Our Himalayan Story & Ethical Harvesting | Himroots Wellness"
        description="Discover the origins of Himroots Wellness. Ethically wild-foraged by local Himalayan communities at 12,000+ ft altitude, bridging ancient Ayurvedic wisdom with modern botanical purity."
        canonical="/about"
        structuredData={aboutSchema}
      />
      <div className="py-10 sm:py-14 bg-[var(--color-background)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          {/* Asymmetric Left-Aligned Hero Header (DESIGN_VARIANCE: 8) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 sm:mb-14 border-b border-white/[0.08] pb-8">
            <div className="lg:col-span-7">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-serif text-white leading-[1.04]">
                The Story Behind Himroots
              </h1>
            </div>
            <p className="lg:col-span-5 text-[#d6cbbe] text-sm sm:text-base leading-relaxed max-w-[54ch]">
              Born above 12,000 feet out of reverence for the botanical heritage of the Indian Himalayas, bridging high-altitude foraging traditions with cold-pressed purity standards.
            </p>
          </div>

          {/* Editorial Narrative Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12 sm:mb-16 max-w-6xl mx-auto">
            <div className="lg:col-span-6">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-white mb-5">
                Rooted in the Soil of 12,000 Feet
              </h2>
              <p className="text-[#d6cbbe] text-sm sm:text-base leading-relaxed mb-4 max-w-[58ch]">
                In the harsh, arid landscapes of Ladakh, Spiti, and Kinnaur, life learns to concentrate protective energy. Among these rocky glacial riverbeds grows the wild, thorny{" "}
                <Link to="/about-sea-buckthorn" className="text-[var(--color-primary)] hover:underline font-semibold inline-flex items-center gap-1">
                  Sea Buckthorn shrub (Hippophae rhamnoides) <ArrowUpRight weight="light" className="w-3.5 h-3.5 inline" aria-hidden="true" />
                </Link>.
              </p>
              <p className="text-[#d6cbbe] text-sm sm:text-base leading-relaxed mb-7 max-w-[58ch]">
                While mass-market brands often dilute or heat-process botanical extracts, Himroots takes a purist approach: zero artificial sweeteners, zero added sugar, and zero industrial shortcuts.
              </p>

              <BezelCard variant="gold">
                <div className="p-5 sm:p-6">
                  <span className="font-serif italic text-base sm:text-lg text-[var(--color-primary-light)] font-semibold block mb-1.5">
                    "Sip the Power of the Himalayas"
                  </span>
                  <p className="text-xs sm:text-sm text-[#b2a290]">
                    A simple promise to deliver the wild vitality of the Himalayas directly to your daily routine.
                  </p>
                </div>
              </BezelCard>
            </div>

            <div className="lg:col-span-6">
              <BezelCard variant="gold">
                <img
                  src="/images/himalayan-hero-peaks.jpg"
                  alt="Majestic Himalayan Peaks and Valleys in Ladakh"
                  className="w-full h-[280px] sm:h-[420px] md:h-[460px] object-cover"
                />
              </BezelCard>
            </div>
          </div>

          {/* Brand Values Editorial Split (breaks 3-equal-column card row) */}
          <div className="max-w-6xl mx-auto mb-12 sm:mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
              <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white mb-4 leading-tight">
                Pillars of Our Commitment
              </h2>
              <p className="text-sm sm:text-base text-[#d6cbbe] leading-relaxed max-w-[46ch]">
                Three operating principles governing every harvest contract, extraction run, and amber batch seal.
              </p>
            </Reveal>

            <Reveal delayMs={70} className="lg:col-span-7">
              <BezelCard variant="gold">
                <div className="divide-y divide-white/[0.08]">
                  <div className="p-6 sm:p-8 flex items-start gap-4">
                    <Mountains className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <h3 className="text-xl font-bold font-serif text-white mb-2">Wild Foraging</h3>
                      <p className="text-sm text-[#c7baa9] leading-relaxed">
                        We never use commercial monoculture crops. Berries are hand-foraged from untamed wild groves at high altitudes where soil stays untouched by chemical fertilizers.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 flex items-start gap-4">
                    <Handshake className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <h3 className="text-xl font-bold font-serif text-white mb-2">Community Empowerment</h3>
                      <p className="text-sm text-[#c7baa9] leading-relaxed">
                        We partner directly with Himalayan women's self-help groups and local collectives, ensuring fair ethical wages and sustainable pruning practices.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 flex items-start gap-4">
                    <ShieldCheck className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <h3 className="text-xl font-bold font-serif text-white mb-2">Uncompromising Purity</h3>
                      <p className="text-sm text-[#c7baa9] leading-relaxed">
                        Every production batch is tested for active nutrient density. Our amber UV-protected packaging shields sensitive fatty acids and vitamins from light degradation.
                      </p>
                    </div>
                  </div>
                </div>
              </BezelCard>
            </Reveal>
          </div>

          {/* Community & Instagram Banner */}
          <Reveal className="max-w-6xl mx-auto mb-12">
            <BezelCard variant="gold">
              <div className="p-6 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8">
                <div className="flex items-start sm:items-center gap-4 sm:gap-5">
                  <InstagramIcon className="w-8 h-8 text-[var(--color-primary)] flex-shrink-0" />
                  <div>
                    <h2 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-white mb-1">
                      Join Us on Instagram @himroots.wellness
                    </h2>
                    <p className="text-xs sm:text-sm text-[#c7baa9]">
                      Witness high-altitude wild harvests, traditional foraging methods, and botanical notes.
                    </p>
                  </div>
                </div>
                <IslandCta
                  href="https://www.instagram.com/himroots.wellness/"
                  label="Follow Profile"
                  variant="secondary"
                  className="shrink-0 w-full md:w-auto"
                />
              </div>
            </BezelCard>
          </Reveal>

          {/* Official Contact Channels */}
          <div className="max-w-4xl mx-auto mb-12 sm:mb-16">
            <Reveal>
              <div className="text-center mb-10">
                <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white mb-3">
                  Official Contact Channels
                </h2>
                <p className="text-[#c7baa9] text-sm max-w-xl mx-auto">
                  Reach the right department directly. Every inquiry is handled by our Himachal Pradesh team.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { href: "mailto:customercare@himroots.in", tag: "Customer Care", value: "customercare@himroots.in", desc: "Orders, returns & general assistance" },
                { href: "mailto:sales@himroots.in", tag: "Sales & Wholesale", value: "sales@himroots.in", desc: "Bulk orders & wholesale partnerships" },
                { href: "mailto:info@himroots.in", tag: "General Information", value: "info@himroots.in", desc: "Media, press & general queries" },
                { href: "mailto:orders@himroots.in", tag: "Order Tracking", value: "orders@himroots.in", desc: "Dispatch status & delivery updates" },
                { href: "mailto:support@himroots.in", tag: "Technical Support", value: "support@himroots.in", desc: "Product guidance & dosage advice" },
                { href: "tel:+919871520888", tag: "Phone & WhatsApp", value: "+91 98715 20888", desc: "Mon–Sat, 9 AM – 7 PM IST", tabular: true },
              ].map((ch) => (
                <BezelCard key={ch.tag} variant="neutral" className="group">
                  <a href={ch.href} className="block p-5 h-full">
                    <div className="text-xs uppercase font-bold tracking-wider text-[var(--color-primary)] mb-1">{ch.tag}</div>
                    <div className={`text-sm font-medium text-[#ebe3d7] group-hover:text-[var(--color-primary)] transition-colors ${ch.tabular ? "tabular-nums" : ""}`}>{ch.value}</div>
                    <p className="text-xs text-[#b2a290] mt-1">{ch.desc}</p>
                  </a>
                </BezelCard>
              ))}
            </div>
          </div>

          {/* Explore Products CTA */}
          <Reveal className="text-center py-12 border-t border-white/[0.08] max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white mb-4">
              Discover Our Sea Buckthorn Range
            </h2>
            <p className="text-[#c7baa9] text-sm max-w-xl mx-auto mb-8">
              Experience the raw vitality of the Himalayas through our 500ml unrefined berry pulp and cold-pressed softgel capsules.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <IslandCta to="/shop" label="Explore Collection" variant="primary" />
              <IslandCta to="/about-sea-buckthorn" label="About Sea Buckthorn" variant="secondary" />
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
