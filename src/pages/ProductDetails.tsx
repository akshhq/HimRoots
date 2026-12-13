import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
// Primary data source: GET /api/products/:slug via getStoreProductBySlug()
// src/data/products.ts is strictly retained as an offline/error fallback
import { getProductBySlug as getOfflineFallbackProductBySlug, type Product } from "@/data/products";
import { getStoreProductBySlug } from "@/lib/supabase";
import { useCartStore } from "@/store/cartStore";
import { Button } from "@/components/ui/Button";
import { BezelCard } from "@/components/ui/BezelCard";
import {
  Star,
  ShieldCheck,
  Truck,
  Package,
  Sparkle as Sparkles,
  ArrowUpRight as ArrowRight,
  Compass,
  CaretLeft as ChevronLeft,
  CaretRight as ChevronRight,
  CaretDown as ChevronDown,
  CaretUp as ChevronUp,
  Pulse as Activity,
  Check,
  CreditCard,
  Question as HelpCircle
} from "@phosphor-icons/react";
import { SEO } from "@/components/common/SEO";

// Carousel slides matching spec descriptions
interface CarouselSlide {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  badge?: string;
}

const JUICE_CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 1,
    title: "Sea Buckthorn Pulp Juice",
    subtitle: "Front of Pack — Pure Liquid Pulp Concentrate 500ml",
    image: "/images/himroots-sea-buckthorn-pulp.jpg",
    badge: "Bestseller"
  },
  {
    id: 2,
    title: "Full Spectrum Omega Profile",
    subtitle: "Rare natural synergy of Omega 3, 6, 7 & 9 in bioactive plant form",
    image: "/images/pulp-omega-profile.jpg",
    badge: "Omega 3, 6, 7 & 9"
  },
  {
    id: 3,
    title: "Sea Buckthorn with 190+ Bioactives",
    subtitle: "Vitamins C & E, carotenoids, plant sterols & flavonoids",
    image: "/images/pulp-190-bioactives.jpg",
    badge: "190+ Bioactives"
  },
  {
    id: 4,
    title: "28x Vitamin C Potency",
    subtitle: "Provides up to 28x more concentrated Vitamin C than oranges",
    image: "/images/pulp-vitaminc-comparison.jpg",
    badge: "28x Vitamin C"
  },
  {
    id: 5,
    title: "60-Day Wellness Transformation",
    subtitle: "Expected results timeline from Day 1 to Day 60+",
    image: "/images/pulp-clinical-timeline.jpg",
    badge: "Clinical Timeline"
  },
  {
    id: 6,
    title: "Tested for Quality & Purity",
    subtitle: "Cold-pressed, unfiltered, zero added sugar & cGMP certified",
    image: "/images/pulp-quality-standards.jpg",
    badge: "Lab Verified"
  },
  {
    id: 7,
    title: "Daily Usage Ritual Guide",
    subtitle: "Mix 10ml in 200ml water twice daily before meals",
    image: "/images/pulp-daily-ritual-guide.jpg",
    badge: "Daily Ritual"
  },
  {
    id: 8,
    title: "Himroots Sea Buckthorn vs Others",
    subtitle: "Zero added sugar, never diluted, unfiltered berry pulp",
    image: "/images/pulp-comparison-chart.jpg",
    badge: "Pure Comparison"
  },
  {
    id: 9,
    title: "Pack of 2 Value Bundle",
    subtitle: "2 x 500ml bottles — 50-day complete wellness course",
    image: "/images/pulp-pack2-bundle.jpg",
    badge: "Save 25%"
  },
  {
    id: 10,
    title: "Benefits of Sea Buckthorn Juice",
    subtitle: "Triple Action: Energy, Deep Immunity & Radiant Skin",
    image: "/images/pulp-serving-ritual.jpg",
    badge: "Serving Ritual"
  },
  {
    id: 11,
    title: "Himalayan Sea Buckthorn",
    subtitle: "Wild-Harvested from pristine Ladakh at ~12,000 ft",
    image: "/images/himroots-harvest-berries.jpg",
    badge: "12,000 ft Harvest"
  },
  {
    id: 12,
    title: "Unfiltered Sea Buckthorn Texture",
    subtitle: "Visible natural berry seed particles retaining essential lipid pulp",
    image: "/images/sea-buckthorn-frost-harvest.jpg",
    badge: "100% Unfiltered"
  },
  {
    id: 13,
    title: "Golden Vitality Elixir",
    subtitle: "Bracing tart natural taste with standardized curcumin synergy",
    image: "/images/himroots-sea-buckthorn-juice.jpg",
    badge: "Golden Elixir"
  },
  {
    id: 14,
    title: "High Altitude Himalayan Peaks",
    subtitle: "Wild berries thriving through extreme Himalayan winter frost",
    image: "/images/himalayan-hero-peaks.jpg",
    badge: "Ladakh Peaks"
  }
];

const CAPSULES_CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 1,
    title: "Himroots Sea Buckthorn Softgels",
    subtitle: "Amber Apothecary Glass Bottle — 60 Vegetarian Softgels",
    image: "/images/himroots-sea-buckthorn-capsules.jpg",
    badge: "Bestseller"
  },
  {
    id: 2,
    title: "Concentrated Rare Omega-7",
    subtitle: "Palmitoleic acid for cellular membrane restoration & epithelial longevity",
    image: "/images/capsules-omega7-cellular.jpg",
    badge: "Rare Omega-7"
  },
  {
    id: 3,
    title: "Deep Skin Hydration & Barrier Repair",
    subtitle: "Reinforces epidermal lipid barrier and triggers pro-collagen synthesis",
    image: "/images/capsules-skin-hydration.jpg",
    badge: "Skin Barrier"
  },
  {
    id: 4,
    title: "Mucosal Lining & Internal Hydration",
    subtitle: "Targeted comfort for dry eyes, oral tissues and gut digestive mucosa",
    image: "/images/capsules-mucosal-comfort.jpg",
    badge: "Mucosal Comfort"
  },
  {
    id: 5,
    title: "100% Pure Botanical Formula",
    subtitle: "85% Cold-Pressed Berry & Seed Oil, 10% Carotenoids, 5% Vitamin E",
    image: "/images/capsules-clean-ingredients.jpg",
    badge: "Pure Formula"
  },
  {
    id: 6,
    title: "Rigorous Purity & Quality Standards",
    subtitle: "Cold-pressed, vegan softgel, hexane-free, cGMP certified facility",
    image: "/images/capsules-quality-certifications.jpg",
    badge: "Lab Verified"
  },
  {
    id: 7,
    title: "Daily Usage & Dosage Guide",
    subtitle: "1-2 softgels daily with meals, swallow with water, 60-90 days consistency",
    image: "/images/capsules-daily-ritual.jpg",
    badge: "Daily Ritual"
  },
  {
    id: 8,
    title: "Pack of 2 Value Bundle",
    subtitle: "2 x 60 Softgels (120 Capsules) — Complete 60-Day Wellness Course",
    image: "/images/capsules-pack2-bundle.jpg",
    badge: "Save 28%"
  },
  {
    id: 9,
    title: "Golden Softgel Pearls",
    subtitle: "Plant cellulose softgels rich in cold-pressed Himalayan berry oil",
    image: "/images/capsules-apothecary.jpg",
    badge: "Vegan Softgel"
  },
  {
    id: 10,
    title: "Ladakh High-Altitude Harvest",
    subtitle: "Wild Himalayan berries harvested at 12,000 ft in extreme cold desert",
    image: "/images/himalayan-harvest.jpg",
    badge: "12,000 ft Harvest"
  }
];

const JUICE_FAQS = [
  {
    question: "What is sea buckthorn?",
    answer: "Sea buckthorn (Hippophae rhamnoides) is a wildly hardy, ancient deciduous shrub native to the freezing, high-altitude deserts of the Himalayas (such as Ladakh at ~12,000 ft). Despite its name, it is not an ocean plant. Revered for centuries in traditional Tibetan and Ayurvedic medicine, its vibrant orange berries synthesize over 190 bioactives, rare plant lipids, and exceptional concentrations of natural Vitamin C."
  },
  {
    question: "What does sea buckthorn do for the body?",
    answer: "Sea buckthorn delivers comprehensive multi-system nourishment: it helps support all-day energy and vitality, helps reduce systemic inflammation when paired with curcumin, aids healthy gut motility and soothes digestive mucous membranes, supports liver function and metabolic detox, and actively reduces oxidative stress throughout the body."
  },
  {
    question: "Is sea buckthorn good for skin?",
    answer: "Yes, exceptionally. Sea buckthorn is one of the only known botanical sources of rare Omega-7 (palmitoleic acid), an essential structural constituent of skin cell membranes and mucosal tissues. Working alongside Vitamins C & E and carotenoids, it deeply hydrates dermal layers, reinforces moisture barriers, and stimulates natural pro-collagen synthesis for radiant, resilient skin."
  },
  {
    question: "How does its nutrition compare to other fruits?",
    answer: "Sea buckthorn dramatically outperforms ordinary fruits. It provides up to 28 times more concentrated Vitamin C than oranges (and up to 100 times more than lemons by weight). Furthermore, unlike standard sweet fruits that only offer watery carbohydrates, sea buckthorn synthesizes healthy lipids directly in its pulp and seeds, yielding a rare full-spectrum Omega 3, 6, 7 & 9 profile."
  }
];

const CAPSULES_FAQS = [
  {
    question: "What makes Himroots Sea Buckthorn Capsules unique?",
    answer: "Himroots Sea Buckthorn Capsules are formulated with 100% pure cold-pressed wild Himalayan berry and seed oil encapsulated in 100% plant-cellulose vegetarian softgels. They provide an extraordinarily concentrated source of rare Omega-7 (palmitoleic acid), Omegas 3, 6, 9, natural carotenoids, and vitamin E with zero gelatin, zero fillers, and zero synthetic preservatives."
  },
  {
    question: "How does Omega-7 benefit dry eyes and mucosal tissues?",
    answer: "Omega-7 (palmitoleic acid) is a fundamental building block of delicate epithelial and mucosal tissue membranes throughout the body. Supplementation helps replenish tear-film lipid layers to relieve dry, irritated eyes from screen fatigue, lubricates dry mouth and throat tissues, and soothes gastrointestinal linings."
  },
  {
    question: "Are the softgels 100% vegetarian?",
    answer: "Yes, 100%. Unlike conventional omega supplements that use bovine or porcine gelatin, Himroots uses advanced plant-cellulose softgel technology. They are completely vegan, non-GMO, hexane-free, and cause zero fishy aftertaste or reflux."
  },
  {
    question: "How long should I take the capsules to see results?",
    answer: "While initial hydration and mucosal comfort are often noticed within 1 to 2 weeks, biological cellular renewal and deep skin barrier repair are cumulative. Consistent daily use for 60 to 90 days is recommended for optimal, lasting results."
  }
];

export default function ProductDetails() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  // Initial fallback avoids layout shift; immediately hydrated from authoritative backend /api/products/:slug
  const [product, setProduct] = useState<Product | undefined>(() => getOfflineFallbackProductBySlug(slug || ""));
  const { addItem } = useCartStore();

  useEffect(() => {
    if (slug) {
      // Connect to GET /api/products/:slug as primary authoritative data source
      getStoreProductBySlug(slug).then((liveProduct) => {
        if (liveProduct) setProduct(liveProduct);
      });
    }
  }, [slug]);

  // Variant Selection: "pack-1" or "pack-2"
  const [selectedVariant, setSelectedVariant] = useState<"pack-1" | "pack-2">("pack-1");
  const [quantity, setQuantity] = useState(1);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [prevSlug, setPrevSlug] = useState(slug);

  if (slug !== prevSlug) {
    setPrevSlug(slug);
    setActiveSlideIndex(0);
  }

  // Accordion state
  const [openAccordion, setOpenAccordion] = useState<string>("description");
  const toggleAccordion = (key: string) => {
    setOpenAccordion(prev => prev === key ? "" : key);
  };

  // Product FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Scientific Evidence Slider state
  const [activeStudyIndex, setActiveStudyIndex] = useState(0);

  // Review Filter
  const [activeReviewFilter, setActiveReviewFilter] = useState<"all" | "5star" | "4star">("all");

  if (!product) {
    return (
      <>
        <SEO
          title="Product Not Found | Himroots Wellness"
          description="The requested Himalayan formulation could not be found. Explore our pure Sea Buckthorn pulp and softgels."
          noindex={true}
        />
        <div className="py-24 sm:py-32 px-4 bg-[var(--color-background)] min-h-[70vh] flex items-center justify-center">
          <div className="max-w-md w-full text-center">
            <div className="w-16 h-16 rounded-full bg-[#0a0a0a] border border-[var(--color-border-gold)] flex items-center justify-center mx-auto mb-6 shadow-xl">
              <Compass className="w-8 h-8 text-[var(--color-primary)]" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-white mb-3">Formulation Not Found</h1>
            <p className="text-gray-300 text-sm mb-8 leading-relaxed font-light">
              The formulation you are searching for does not exist or may have been updated.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button asChild size="lg" className="w-full sm:w-auto bg-gold-gradient text-black font-bold uppercase text-xs tracking-widest px-8">
                <Link to="/shop">Explore All Formulations</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto border-[var(--color-border-gold)] text-white hover:bg-[var(--color-primary)]/10 text-xs font-semibold px-6">
                <Link to="/">Back to Home</Link>
              </Button>
            </div>
          </div>
        </div>
      </>
    );
  }

  const isJuice = product.id === "prod_001" || product.slug.includes("pulp") || product.slug.includes("juice");

  // Dynamic pricing calculations based on summary specifications
  const currentPricing = isJuice
    ? (selectedVariant === "pack-1" 
        ? {
            price: 899,
            originalPrice: 1199,
            discount: "25% OFF",
            sku: "SBP-500",
            volume: "500ml",
            name: "Himalayan Sea Buckthorn Juice (Pulp) with Curcumin Extract | 500ml (Pack of 1)"
          }
        : {
            price: 1798,
            originalPrice: 2398,
            discount: "25% OFF",
            sku: "SBP-500-2",
            volume: "2 x 500ml",
            name: "Himalayan Sea Buckthorn Juice (Pulp) with Curcumin Extract | 500ml (Pack of 2)"
          })
    : (selectedVariant === "pack-1"
        ? {
            price: product.price,
            originalPrice: product.originalPrice || 1499,
            discount: "20% OFF",
            sku: "SBC-60",
            volume: product.volume || "60 Softgels",
            name: `${product.name} (Pack of 1)`
          }
        : {
            price: Math.round(product.price * 2 * 0.9),
            originalPrice: (product.originalPrice || 1499) * 2,
            discount: "28% OFF",
            sku: "SBC-60-2",
            volume: `2 x ${product.volume || "60 Softgels"}`,
            name: `${product.name} (Pack of 2)`
          });

  const handleAddToCart = () => {
    const itemToAdd: Product = {
      ...product,
      id: selectedVariant === "pack-2" ? `${product.id}-pack2` : product.id,
      name: currentPricing.name,
      price: currentPricing.price,
      originalPrice: currentPricing.originalPrice,
      volume: currentPricing.volume
    };
    addItem(itemToAdd, quantity);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate("/checkout");
  };

  const slides = isJuice ? JUICE_CAROUSEL_SLIDES : CAPSULES_CAROUSEL_SLIDES;

  const nextSlide = () => {
    setActiveSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentSlide = slides[activeSlideIndex] || slides[0];
  const productFaqs = isJuice ? JUICE_FAQS : CAPSULES_FAQS;

  // Clinical studies from spec
  const clinicalStudies = [
    {
      id: 1,
      journal: "Functional Foods in Health and Disease",
      year: "2025",
      title: "Effects on Erythropoietin Production, Fatigue & Quality of Life",
      focus: "Stamina & Red Blood Cell Oxygenation",
      summary: "Evaluated clinical outcomes in women experiencing persistent fatigue. Regular consumption of bioactive sea buckthorn pulp demonstrated positive modulation in erythropoietin markers and marked enhancement in daily vigor and cellular oxygen transport."
    },
    {
      id: 2,
      journal: "Nutrition Journal",
      year: "2011",
      title: "Treatment of Childhood & Adult Gastrointestinal Irregularity",
      focus: "Gut Motility & Microbiome Balance",
      summary: "Demonstrated the gentle laxative and digestive lubricating action of wild sea buckthorn pulp. Natural pectin, mucilage fibers, and rare fatty acids supported smooth mucosal lining transit without cramping."
    },
    {
      id: 3,
      journal: "Journal of Functional Foods",
      year: "2024",
      title: "Impact on Skin Hydration, Blood Markers, Ocular & Vaginal Mucosa",
      focus: "Mucosal Hydration & Barrier Lipids",
      summary: "Comprehensive trial investigating Omega-7 palmitoleic acid on epithelial tissues. Confirmed statistically significant improvements in dermal hydration index, natural collagen elasticity, and tear-film stability."
    },
    {
      id: 4,
      journal: "BMC Complementary Medicine and Therapies",
      year: "2021",
      title: "Efficacy of Curcumin Extract on Gastrointestinal Symptoms",
      focus: "Systemic Anti-Inflammation & Gut Soothing",
      summary: "Randomized controlled investigation on standardized curcumin extract. Showed rapid reduction in visceral gut inflammation and bloating, working synergistically with lipid-rich berry pulp to amplify curcuminoid absorption."
    },
    {
      id: 5,
      journal: "Frontiers in Nutrition",
      year: "2022",
      title: "Phytochemistry and Health Benefits Comprehensive Systematic Review",
      focus: "190+ Phytonutrient Synergies",
      summary: "Extensive molecular analysis profiling over 190 bioactives including carotenoids, tocopherols, flavonoids, and phytosterols found in high-altitude Himalayan berries, documenting cardiovascular and liver hepatoprotection."
    },
    {
      id: 6,
      journal: "Intelligent Pharmacy",
      year: "2024",
      title: "Potential Dietary Supplement with Multifaceted Therapeutic Activities",
      focus: "Cardiovascular, Metabolic & Liver Function",
      summary: "Modern pharmacological review validating traditional Tibetan Sowa-Rigpa formulations. Sea buckthorn pulp combined with curcuminoids helps balance hepatic lipid profiles and scavenge harmful reactive oxygen species."
    }
  ];

  // Customer Reviews from sea-buckthorn-juice-product-summary.md
  const customerReviews = [
    {
      name: "Ishita Gupta",
      date: "30/08/2026",
      rating: 5,
      verified: true,
      sentiment: "Positive",
      sentimentNote: "Likes full Omega 3/6/7/9 profile",
      headline: "Complete Omega profile - surviving startup stress & pollution",
      text: "Love the fact that this has the complete Omega profile - 3, 6, 7 & 9. Crazy that a berry which survived the Ice Age is now helping me survive Gurgaon traffic pollution and startup stress."
    },
    {
      name: "Shreya Menon",
      date: "30/08/2026",
      rating: 5,
      verified: true,
      sentiment: "Positive",
      sentimentNote: "Bought for no added sugar, stayed for taste",
      headline: "Came for No Added Sugar, Stayed for the Taste",
      text: "Bought it because of the no added sugar, stayed because I genuinely enjoy taking it every morning. The tart natural flavor is unmatched."
    },
    {
      name: "Pooja Khanna",
      date: "30/08/2026",
      rating: 5,
      verified: true,
      sentiment: "Positive",
      sentimentNote: "Non-negotiable morning ritual",
      headline: "My Non-Negotiable Morning Habit",
      text: "I'm a founder and my sleep schedule is honestly terrible. This has become my one non-negotiable morning habit — feels like I'm giving my body something real before the chaos starts."
    },
    {
      name: "Rahul Bansal",
      date: "14/09/2026",
      rating: 4,
      verified: true,
      sentiment: "Neutral",
      sentimentNote: "Too early to assess results, likes packaging",
      headline: "Too early to assess results, likes packaging",
      text: "Too early to assess systemic health results after just 10 days, but the packaging and dark amber canister feel exceptionally premium. Taste is authentic and bracing."
    },
    {
      name: "Karan Malhotra",
      date: "18/09/2026",
      rating: 4,
      verified: true,
      sentiment: "Neutral",
      sentimentNote: "Taste is different but not bad",
      headline: "Taste is different but not bad",
      text: "Only a week in so too early to assess long-term benefits, but the taste is definitely different from standard sweetened juices — tart, robust, but not bad at all once mixed in water."
    }
  ];

  const filteredReviews = activeReviewFilter === "all" 
    ? customerReviews 
    : customerReviews.filter(r => activeReviewFilter === "5star" ? r.rating === 5 : r.rating === 4);

  const productStructuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: slides.map(s => `https://himroots.in${s.image}`),
    description: product.description,
    sku: currentPricing.sku,
    brand: {
      "@type": "Brand",
      name: "Himroots Wellness",
    },
    offers: {
      "@type": "Offer",
      url: `https://himroots.in/products/${product.slug}`,
      priceCurrency: "INR",
      price: currentPricing.price,
      priceValidUntil: "2026-12-31",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating.toString(),
      reviewCount: product.reviews.toString()
    }
  };

  return (
    <>
      <SEO
        title={`${product.name} | Himroots Wellness`}
        description={product.description.slice(0, 160)}
        canonical={`/products/${product.slug}`}
        image={slides[0]?.image || product.images[0]}
        type="product"
        structuredData={[productStructuredData]}
      />

      <div className="bg-[var(--color-background)] text-gray-200">
        
        {/* ============================================================== */}
        {/* SECTION 1: PROMO ANNOUNCEMENT BAR (Product-Specific Offer)    */}
        {/* ============================================================== */}
        <div className="bg-[#050505] border-b border-[var(--color-border)] py-2 px-4 text-center">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#e4dcd1]">
            <span className="bg-[var(--color-primary)] text-black font-semibold text-[11px] px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap leading-none">
              Direct Harvest
            </span>
            <span className="font-medium text-white">
              <span className="sm:hidden">Free delivery above ₹2,000</span>
              <span className="hidden sm:inline">Free Express Delivery on Orders Above ₹2,000</span>
            </span>
            <span className="text-[#b2a290] hidden sm:inline">• Wild-Harvested in Ladakh &amp; Spiti</span>
          </div>
        </div>

        {/* Breadcrumb Navigation Bar */}
        <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-3 pb-2 sm:pt-4 sm:pb-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5 text-xs">
            <div className="flex items-center gap-2 text-[#b2a290]">
              <Link to="/" className="hover:text-[var(--color-primary)]">Home</Link>
              <span aria-hidden="true">/</span>
              <Link to="/shop" className="hover:text-[var(--color-primary)]">Shop</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#ebe3d7] truncate max-w-[200px] sm:max-w-none font-medium">
                {product.name}
              </span>
            </div>
            <Link
              to="/about-sea-buckthorn"
              className="group inline-flex items-center gap-1.5 text-xs text-[var(--color-primary)] hover:text-white font-medium bg-white/[0.04] px-3 py-1 rounded-full ring-1 ring-white/15"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Scientific Monograph</span>
              <ArrowRight className="w-3.5 h-3.5 ml-0.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]" aria-hidden="true" />
            </Link>
          </div>
        </nav>

        {/* ============================================================== */}
        {/* SECTION 3: PRODUCT HERO SECTION (Balanced Two-Column Layout)   */}
        {/* ============================================================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-4 sm:py-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
            {/* LEFT: Double-Bezel Image Carousel */}
            <div className="lg:col-span-6 flex flex-col gap-3 sm:gap-4 lg:sticky lg:top-24">
              <BezelCard variant="gold">
                <div className="relative w-full aspect-[4/3] lg:aspect-square bg-[#050505] flex items-center justify-center p-3 sm:p-4">
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.title}
                    className="w-full h-full object-contain"
                  />

                  {/* Overlaid Badges */}
                  <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 pointer-events-none">
                    <span className="bg-black/90 ring-1 ring-[rgba(223,183,108,0.4)] text-[var(--color-primary)] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {currentSlide.badge || "Cold Pressed"}
                    </span>
                  </div>

                  <span className="absolute top-3.5 right-3.5 bg-[var(--color-accent)] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider pointer-events-none">
                    {isJuice ? "25% OFF" : "28% OFF"}
                  </span>

                  {/* Carousel Prev / Next Controls */}
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/85 ring-1 ring-white/15 hover:ring-[var(--color-primary)] text-white flex items-center justify-center"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/85 ring-1 ring-white/15 hover:ring-[var(--color-primary)] text-white flex items-center justify-center"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Bottom Slide Label (solid dark scrim — zero backdrop-blur on scrolling media) */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 bg-black/90 ring-1 ring-white/10 px-3.5 py-2 rounded-2xl flex items-center justify-between text-xs">
                    <span className="text-white font-medium truncate mr-2">
                      {currentSlide.title}
                    </span>
                    <span className="text-[#b2a290] font-mono text-xs shrink-0 tabular-nums">
                      {activeSlideIndex + 1} / {slides.length}
                    </span>
                  </div>
                </div>
              </BezelCard>

              {/* Thumbnail Strip */}
              <div className="flex gap-2.5 overflow-x-auto pb-2">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlideIndex(idx)}
                    aria-label={`View slide ${idx + 1}: ${slide.title}`}
                    aria-pressed={activeSlideIndex === idx}
                    className={`w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-2xl overflow-hidden ring-1 p-0.5 bg-[#050505] text-left relative transition-[opacity,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                      activeSlideIndex === idx
                        ? "ring-[var(--color-primary)] opacity-100"
                        : "ring-white/10 opacity-60 hover:opacity-100"
                    }`}
                    title={slide.title}
                  >
                    <img src={slide.image} alt="" className="w-full h-full object-cover rounded-[calc(1rem-0.125rem)]" />
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT: Product Buy Block & Info */}
            <div className="lg:col-span-6 flex flex-col">
              {/* Category & Rating */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold text-[var(--color-primary)]">
                  {product.category || "Wild Himalayan Superfood"}
                </span>

                {/* Rating */}
                <div className="flex items-center gap-1.5 bg-[#0a0a0a] border border-[var(--color-border)] px-2.5 py-1 rounded-full text-xs tabular-nums">
                  <div className="flex text-[var(--color-primary)]" aria-hidden="true">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} weight="fill" className="w-3.5 h-3.5" />
                    ))}
                  </div>
                  <span className="font-bold text-white">{product.rating}</span>
                  <span className="text-[#b2a290]">/ 5 ({product.reviews} reviews)</span>
                </div>
              </div>

              {/* Title from product */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white mb-2 leading-tight">
                {product.name}
              </h1>

              {/* Tagline from product */}
              <p className="text-sm sm:text-base font-medium text-[var(--color-primary-light)] mb-4">
                {product.tagline}
              </p>

              {/* Inventory Notice */}
              <div className="flex items-center gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/60 border border-red-800/80 text-red-200 text-xs font-semibold tabular-nums">
                  <span className="w-2 h-2 rounded-full bg-red-400" aria-hidden="true" />
                  Only {product.stock} left
                </span>
                <span className="text-xs text-[#b2a290]">• Small-Batch Harvest</span>
              </div>

              {/* Pricing Double-Bezel Box */}
              <BezelCard variant="gold" className="mb-5">
                <div className="p-4 sm:p-5">
                  {/* Variant Selector: Pack of 1 vs Pack of 2 */}
                  <div className="mb-4">
                    <span className="block text-xs font-semibold text-[#d6cbbe] mb-2.5">
                      Select pack size
                    </span>
                    <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                      {/* Pack of 1 */}
                      <button
                        type="button"
                        onClick={() => setSelectedVariant("pack-1")}
                        aria-pressed={selectedVariant === "pack-1"}
                        className={`p-3 sm:p-4 rounded-2xl ring-1 text-left flex flex-col justify-between relative transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                          selectedVariant === "pack-1"
                            ? "ring-[var(--color-primary)] bg-white/[0.04]"
                            : "ring-white/10 bg-black hover:ring-white/25"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-bold text-white">Pack of 1</span>
                          {selectedVariant === "pack-1" && (
                            <span className="w-4 h-4 rounded-full bg-[var(--color-primary)] text-black flex items-center justify-center shrink-0">
                              <Check weight="bold" className="w-3 h-3" aria-hidden="true" />
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-[#b2a290] mb-2">
                          {isJuice ? "500ml bottle (25 days)" : "60 Softgels (30–60 days)"}
                        </span>
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums">
                          <span className="text-base sm:text-lg font-bold text-white">
                            ₹{isJuice ? "899" : (product.price || 1199).toLocaleString("en-IN")}
                          </span>
                          <span className="text-xs text-[#b2a290] line-through">
                            ₹{isJuice ? "1,199" : (product.originalPrice || 1499).toLocaleString("en-IN")}
                          </span>
                          <span className="text-xs font-bold text-[var(--color-accent-light)]">
                            {isJuice ? "25% off" : "20% off"}
                          </span>
                        </div>
                        <span className="text-xs text-[#b2a290] mt-1 font-mono">
                          SKU: {isJuice ? "SBP-500" : "SBC-60"}
                        </span>
                      </button>

                      {/* Pack of 2 */}
                      <button
                        type="button"
                        onClick={() => setSelectedVariant("pack-2")}
                        aria-pressed={selectedVariant === "pack-2"}
                        className={`p-3 sm:p-4 rounded-2xl ring-1 text-left flex flex-col justify-between relative transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                          selectedVariant === "pack-2"
                            ? "ring-[var(--color-primary)] bg-white/[0.04]"
                            : "ring-white/10 bg-black hover:ring-white/25"
                        }`}
                      >
                        <span className="absolute -top-2.5 right-2.5 sm:right-3 bg-[var(--color-primary)] text-black font-bold text-[11px] px-2 py-0.5 rounded-full">
                          Best Value
                        </span>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-bold text-white">Pack of 2</span>
                          {selectedVariant === "pack-2" && (
                            <span className="w-4 h-4 rounded-full bg-[var(--color-primary)] text-black flex items-center justify-center shrink-0">
                              <Check weight="bold" className="w-3 h-3" aria-hidden="true" />
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-[#b2a290] mb-2">
                          {isJuice ? "2 × 500ml (50 days)" : "2 × 60 Softgels (120 count)"}
                        </span>
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums">
                          <span className="text-base sm:text-lg font-bold text-white">
                            ₹{isJuice ? "1,798" : "2,158"}
                          </span>
                          <span className="text-xs text-[#b2a290] line-through">
                            ₹{isJuice ? "2,398" : "2,998"}
                          </span>
                          <span className="text-xs font-bold text-[var(--color-accent-light)]">
                            {isJuice ? "25% off" : "28% off"}
                          </span>
                        </div>
                        <span className="text-xs text-[#b2a290] mt-1 font-mono">
                          SKU: {isJuice ? "SBP-500-2" : "SBC-60-2"}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Offer details as clean hairline rows */}
                  <div className="divide-y divide-white/[0.08] border-t border-white/[0.08] text-xs">
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2 text-[#e4dcd1] font-medium">
                        <CreditCard className="w-4 h-4 text-[var(--color-primary)] shrink-0" aria-hidden="true" />
                        <span>0% EMI Available</span>
                      </span>
                      <span className="text-[#b2a290] tabular-nums">
                        {isJuice ? "₹1 now + ₹449/mo (2 months)" : "₹1 now + ₹599/mo (2 months)"}
                      </span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2 text-[#e4dcd1] font-medium">
                        <Sparkles className="w-4 h-4 text-[var(--color-primary)] shrink-0" aria-hidden="true" />
                        <span>Member Price</span>
                      </span>
                      <span className="text-[var(--color-primary-light)] font-semibold tabular-nums">
                        ₹{isJuice ? (selectedVariant === "pack-1" ? "854" : "1,708") : (selectedVariant === "pack-1" ? "1,139" : "2,050")}
                      </span>
                    </div>
                  </div>

                  {/* Tax & Shipping Note */}
                  <div className="text-xs text-[#b2a290] mt-3 pt-2.5 border-t border-white/[0.08] flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[var(--color-primary)] shrink-0" aria-hidden="true" />
                    <span>Free shipping on orders above ₹2,000 • MRP inclusive of all taxes</span>
                  </div>
                </div>
              </BezelCard>

              {/* Quantity Selector & Pill CTAs */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="flex items-center ring-1 ring-white/15 rounded-full overflow-hidden bg-white/[0.04]">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-11 h-11 flex items-center justify-center text-[#d6cbbe] hover:text-white hover:bg-white/[0.06] text-base"
                    >
                      -
                    </button>
                    <span className="w-12 h-11 flex items-center justify-center font-bold text-white text-sm tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-11 h-11 flex items-center justify-center text-[#d6cbbe] hover:text-white hover:bg-white/[0.06] text-base"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-xs text-[#b2a290] tabular-nums">
                    Total: <span className="font-bold text-white text-sm">₹{(currentPricing.price * quantity).toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="group flex-1 uppercase tracking-widest text-xs font-bold bg-gold-gradient text-black h-12 rounded-full inline-flex items-center justify-between pl-6 pr-2"
                  >
                    <span>Add to Cart</span>
                    <span className="w-8 h-8 rounded-full bg-black/15 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-[1px] group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                      <ArrowRight className="w-4 h-4 text-black" aria-hidden="true" />
                    </span>
                  </button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={handleBuyNow}
                    className="flex-1 uppercase tracking-widest text-xs font-bold text-white h-12 rounded-full"
                  >
                    Buy Now
                  </Button>
                </div>
              </div>

              {/* Guarantees Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3.5 bg-[#050505] border border-[var(--color-border)] rounded-xl text-xs text-[#e4dcd1]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[var(--color-primary)] shrink-0" aria-hidden="true" />
                  <span>Wild-Harvested Purity</span>
                </div>
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-[var(--color-primary)] shrink-0" aria-hidden="true" />
                  <span>Gold Foil Sealed</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[var(--color-primary)] shrink-0" aria-hidden="true" />
                  <span>Express Dispatched</span>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Product Accordions (below opening row so hero columns stay balanced) */}
          <div className="mt-10 pt-8 border-t border-[var(--color-border)] grid grid-cols-1 lg:grid-cols-2 gap-3">
            {/* Description Accordion */}
            <div className="border border-[var(--color-border)] rounded-xl overflow-hidden bg-[#050505]">
              <button
                type="button"
                aria-expanded={openAccordion === "description"}
                onClick={() => toggleAccordion("description")}
                className="w-full p-4 flex items-center justify-between text-left font-bold text-sm text-white hover:text-[var(--color-primary)]"
              >
                <span>Product Description</span>
                {openAccordion === "description" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 text-[#b2a290]" />}
              </button>
              {openAccordion === "description" && (
                <div className="px-4 pb-4 text-sm text-[#d6cbbe] leading-relaxed border-t border-[var(--color-border)] pt-3">
                  {product.description}
                </div>
              )}
            </div>

            {/* Ingredients Accordion */}
            <div className="border border-[var(--color-border)] rounded-xl overflow-hidden bg-[#050505]">
              <button
                type="button"
                aria-expanded={openAccordion === "ingredients"}
                onClick={() => toggleAccordion("ingredients")}
                className="w-full p-4 flex items-center justify-between text-left font-bold text-sm text-white hover:text-[var(--color-primary)]"
              >
                <span>Ingredients &amp; Formulation</span>
                {openAccordion === "ingredients" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 text-[#b2a290]" />}
              </button>
              {openAccordion === "ingredients" && (
                <div className="px-4 pb-4 text-sm text-[#d6cbbe] leading-relaxed border-t border-[var(--color-border)] pt-3 space-y-3">
                  {product.detailedIngredients && product.detailedIngredients.length > 0 ? (
                    product.detailedIngredients.map((ing) => (
                      <div key={ing.name}>
                        <strong className="text-white block mb-0.5">{ing.name} ({ing.percentage}):</strong>
                        <span className="text-[#c7baa9]">{ing.benefits.join(" • ")}</span>
                      </div>
                    ))
                  ) : (
                    product.ingredients.map((ing, idx) => (
                      <div key={idx} className="text-[#d6cbbe]">• {ing}</div>
                    ))
                  )}
                  <div className="text-xs text-[#b2a290] border-t border-[var(--color-border)] pt-2">
                    {product.certifications.join(" • ")}
                  </div>
                </div>
              )}
            </div>

            {/* How to Take Accordion */}
            <div className="border border-[var(--color-border)] rounded-xl overflow-hidden bg-[#050505]">
              <button
                type="button"
                aria-expanded={openAccordion === "usage"}
                onClick={() => toggleAccordion("usage")}
                className="w-full p-4 flex items-center justify-between text-left font-bold text-sm text-white hover:text-[var(--color-primary)]"
              >
                <span>Directions for Use</span>
                {openAccordion === "usage" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 text-[#b2a290]" />}
              </button>
              {openAccordion === "usage" && (
                <div className="px-4 pb-4 text-sm text-[#d6cbbe] leading-relaxed border-t border-[var(--color-border)] pt-3 space-y-2">
                  {product.directions.map((dir, idx) => (
                    <p key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{dir}</span>
                    </p>
                  ))}
                  {isJuice && (
                    <div className="p-3 rounded-lg bg-[#0a0a0a] border border-[var(--color-border)] text-xs text-[#d6cbbe] mt-2">
                      <strong className="text-[var(--color-primary)] block mb-1">Important Note on Sediment:</strong>
                      Natural separation and berry sediment are the hallmarks of cold-pressed, unfiltered sea buckthorn pulp containing pure essential fruit lipids. Shake vigorously before each pour.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Storage & Shelf Life Accordion */}
            <div className="border border-[var(--color-border)] rounded-xl overflow-hidden bg-[#050505]">
              <button
                type="button"
                aria-expanded={openAccordion === "storage"}
                onClick={() => toggleAccordion("storage")}
                className="w-full p-4 flex items-center justify-between text-left font-bold text-sm text-white hover:text-[var(--color-primary)]"
              >
                <span>Shelf Life &amp; Storage</span>
                {openAccordion === "storage" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 text-[#b2a290]" />}
              </button>
              {openAccordion === "storage" && (
                <div className="px-4 pb-4 text-sm text-[#d6cbbe] leading-relaxed border-t border-[var(--color-border)] pt-3 space-y-2">
                  <p>
                    <strong className="text-white">Shelf Life:</strong> {product.shelfLife || "12 months from date of manufacture."}
                  </p>
                  <p>
                    Store in a cool, dry, and dark place away from direct sunlight. Once opened, refrigerate and consume within 60 days to preserve freshness and bioactive potency.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* SECTION 4: OMEGA 3-6-7-9 PROFILE & BIOACTIVE HIGHLIGHTS         */}
        {/* ============================================================== */}
        <section className="bg-[#0c0b0a] border-y border-white/[0.08] py-10 sm:py-12 mt-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
                  Full-Spectrum Omegas &amp; Concentrated Vitamin C
                </h2>
                <p className="text-sm text-[#d6cbbe] leading-relaxed max-w-[54ch]">
                  Delivers wild-foraged <strong>Omegas 3, 6, 7 &amp; 9</strong>, <strong>190+ bioactives</strong>, and up to <strong>28× more Vitamin C than oranges</strong>—supported by berry lipids and standardized Curcumin for bio-absorption.
                </p>

                <div className="p-4 rounded-2xl bg-white/[0.03] ring-1 ring-[rgba(223,183,108,0.28)] flex items-center gap-3.5">
                  <Activity className="w-5 h-5 text-[var(--color-primary)] shrink-0" aria-hidden="true" />
                  <div className="text-xs sm:text-sm">
                    <span className="font-semibold text-white block tabular-nums">
                      82.8% Increase in Antioxidant Activity (12-Week Cited Research)
                    </span>
                    <span className="text-[#b2a290]">Based on clinically studied raw Sea Buckthorn ingredients.</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="p-4 rounded-2xl bg-[var(--color-card)] ring-1 ring-[rgba(223,183,108,0.3)]">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-bold text-white font-serif">Omega-7</span>
                    <span className="text-[11px] bg-[var(--color-primary)] text-black font-bold px-2 py-0.5 rounded-full">Palmitoleic Acid</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#c7baa9]">
                    Hydrates mucous membranes (eyes, mouth, gut) and supports skin elasticity.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[var(--color-card)] ring-1 ring-white/10">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-bold text-white font-serif">Omega-3</span>
                    <span className="text-[11px] bg-white/[0.06] text-[#e4dcd1] font-semibold px-2 py-0.5 rounded-full">ALA</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#c7baa9]">
                    Supports cardiovascular rhythm and balanced cellular inflammatory response.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[var(--color-card)] ring-1 ring-white/10">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-bold text-white font-serif">Omega-6</span>
                    <span className="text-[11px] bg-white/[0.06] text-[#e4dcd1] font-semibold px-2 py-0.5 rounded-full">Linoleic Acid</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#c7baa9]">
                    Reinforces epidermal skin barriers against transepidermal moisture loss.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[var(--color-card)] ring-1 ring-white/10">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-bold text-white font-serif">Omega-9</span>
                    <span className="text-[11px] bg-white/[0.06] text-[#e4dcd1] font-semibold px-2 py-0.5 rounded-full">Oleic Acid</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#c7baa9]">
                    Supports arterial flexibility and steady metabolic equilibrium.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* SECTION 5: PEER-REVIEWED CLINICAL EVIDENCE (2-Card Active Slide)*/}
        {/* ============================================================== */}
        <section className="py-10 sm:py-12 border-b border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  Peer-Reviewed Clinical Evidence
                </h2>
                <p className="text-sm text-[#b2a290] mt-1">
                  Published studies supporting our active botanical ingredients.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveStudyIndex((prev) => (prev - 1 + clinicalStudies.length) % clinicalStudies.length)}
                  className="w-9 h-9 rounded-full bg-white/[0.04] ring-1 ring-white/15 hover:ring-[var(--color-primary)] text-white flex items-center justify-center"
                  aria-label="Previous Study"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-xs font-mono text-[#b2a290] px-1.5 tabular-nums">
                  {activeStudyIndex + 1} / {clinicalStudies.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveStudyIndex((prev) => (prev + 1) % clinicalStudies.length)}
                  className="w-9 h-9 rounded-full bg-white/[0.04] ring-1 ring-white/15 hover:ring-[var(--color-primary)] text-white flex items-center justify-center"
                  aria-label="Next Study"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                clinicalStudies[activeStudyIndex],
                clinicalStudies[(activeStudyIndex + 1) % clinicalStudies.length],
              ].map((study) => (
                <div
                  key={study.id}
                  className="p-5 sm:p-6 rounded-2xl bg-[var(--color-card)] ring-1 ring-white/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2.5">
                      <span className="text-[var(--color-primary)] font-mono font-semibold">
                        {study.journal}
                      </span>
                      <span className="text-[#b2a290] font-mono tabular-nums">({study.year})</span>
                    </div>
                    <h3 className="text-base font-bold text-white mb-2 leading-snug font-serif">
                      {study.title}
                    </h3>
                    <p className="text-sm text-[#c7baa9] leading-relaxed">
                      {study.summary}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs text-[#b2a290]">
                    <span>Focus: {study.focus}</span>
                    <span className="text-[var(--color-primary)] font-medium">Peer Reviewed</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* SECTION 10: CUSTOMER REVIEWS SECTION                          */}
        {/* ============================================================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Aggregated Ratings & Score Bars */}
            <div className="lg:col-span-4 p-6 sm:p-8 rounded-2xl bg-[#050505] border border-[var(--color-border)]">
              <h2 className="text-2xl font-serif font-bold text-white mb-4">Customer Reviews</h2>

              <div className="flex items-baseline gap-3 mb-3 tabular-nums">
                <span className="text-5xl font-black text-white font-serif">{product.rating}</span>
                <span className="text-[#b2a290] text-sm">out of 5</span>
              </div>

              <div className="flex text-[var(--color-primary)] mb-2" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} weight="fill" className="w-5 h-5" />
                ))}
              </div>

              <p className="text-xs text-[#b2a290] mb-6 tabular-nums">
                Based on {product.reviews} verified customer reviews across India
              </p>

              {/* Score Bars */}
              <div className="space-y-2.5 text-xs text-[#e4dcd1] tabular-nums">
                <div className="flex items-center gap-2">
                  <span className="w-12">5 Star</span>
                  <div className="flex-1 h-2 bg-[#141210] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--color-primary)] w-[73%]" />
                  </div>
                  <span className="w-8 text-right font-mono text-[#b2a290]">73%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-12">4 Star</span>
                  <div className="flex-1 h-2 bg-[#141210] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--color-primary)] w-[27%]" />
                  </div>
                  <span className="w-8 text-right font-mono text-[#b2a290]">27%</span>
                </div>
                <div className="flex items-center gap-2 text-[#b2a290]">
                  <span className="w-12">3 Star</span>
                  <div className="flex-1 h-2 bg-[#141210] rounded-full overflow-hidden" />
                  <span className="w-8 text-right font-mono">0%</span>
                </div>
                <div className="flex items-center gap-2 text-[#b2a290]">
                  <span className="w-12">2 Star</span>
                  <div className="flex-1 h-2 bg-[#141210] rounded-full overflow-hidden" />
                  <span className="w-8 text-right font-mono">0%</span>
                </div>
                <div className="flex items-center gap-2 text-[#b2a290]">
                  <span className="w-12">1 Star</span>
                  <div className="flex-1 h-2 bg-[#141210] rounded-full overflow-hidden" />
                  <span className="w-8 text-right font-mono">0%</span>
                </div>
              </div>

              {/* Review Filter Buttons */}
              <div className="mt-8 pt-6 border-t border-[var(--color-border)] flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveReviewFilter("all")}
                  aria-pressed={activeReviewFilter === "all"}
                  className={`text-xs px-3 py-2 rounded-lg border font-medium ${
                    activeReviewFilter === "all"
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/15 text-white"
                      : "border-[var(--color-border)] text-[#c7baa9] hover:text-white"
                  }`}
                >
                  All ({customerReviews.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveReviewFilter("5star")}
                  aria-pressed={activeReviewFilter === "5star"}
                  className={`text-xs px-3 py-2 rounded-lg border font-medium ${
                    activeReviewFilter === "5star"
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/15 text-white"
                      : "border-[var(--color-border)] text-[#c7baa9] hover:text-white"
                  }`}
                >
                  5 Star ({customerReviews.filter((r) => r.rating === 5).length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveReviewFilter("4star")}
                  aria-pressed={activeReviewFilter === "4star"}
                  className={`text-xs px-3 py-2 rounded-lg border font-medium ${
                    activeReviewFilter === "4star"
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/15 text-white"
                      : "border-[var(--color-border)] text-[#c7baa9] hover:text-white"
                  }`}
                >
                  4 Star ({customerReviews.filter((r) => r.rating === 4).length})
                </button>
              </div>
            </div>

            {/* Right: Review Cards */}
            <div className="lg:col-span-8 space-y-4">
              {filteredReviews.map((rev, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-[#050505] border border-[var(--color-border)] space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-white text-sm">{rev.name}</span>
                        {rev.verified && (
                          <span className="text-[11px] bg-emerald-950/70 border border-emerald-700/60 text-emerald-300 font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                            <Check className="w-3 h-3" aria-hidden="true" /> Verified Buyer
                          </span>
                        )}
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                          rev.sentiment === "Positive"
                            ? "bg-[var(--color-primary)]/10 border-[var(--color-border-gold)] text-[var(--color-primary)]"
                            : "bg-[#1a1815] border-[var(--color-border)] text-[#e4dcd1]"
                        }`}>
                          {rev.sentiment} • {rev.sentimentNote}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#b2a290] font-mono block mt-1 tabular-nums">{rev.date}</span>
                    </div>

                    <div className="flex text-[var(--color-primary)] shrink-0" aria-label={`${rev.rating} out of 5 stars`}>
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} weight="fill" className="w-3.5 h-3.5" aria-hidden="true" />
                      ))}
                    </div>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-white">
                    "{rev.headline}"
                  </h3>

                  <p className="text-sm text-[#d6cbbe] leading-relaxed">
                    "{rev.text}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* SECTION 10.5: PRODUCT FAQS                                    */}
        {/* ============================================================== */}
        <section className="max-w-4xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white flex items-center justify-center gap-2.5 mb-2">
              <HelpCircle className="w-6 h-6 text-[var(--color-primary)]" aria-hidden="true" />
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#b2a290]">
              Essential questions on {product.name}.
            </p>
          </div>

          <div className="space-y-3.5">
            {productFaqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.question}
                  className="bg-[#050505] border border-[var(--color-border)] rounded-2xl overflow-hidden transition-colors duration-300 hover:border-[var(--color-primary)]/40"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif font-bold text-white text-sm sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[var(--color-primary)] shrink-0 transition-transform duration-300 ${
                        isOpen ? "transform rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 pt-2 text-sm text-[#d6cbbe] leading-relaxed border-t border-[var(--color-border)]">
                      <p className="max-w-[46ch]">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ============================================================== */}
        {/* COMPACT REGULATORY STANDARDS STRIP                              */}
        {/* ============================================================== */}
        <section className="bg-[#0c0b0a] border-t border-white/[0.08] py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#b2a290]">
            <div className="flex flex-wrap items-center justify-center gap-3 font-mono font-semibold text-white">
              <span>GMP</span>
              <span aria-hidden="true" className="text-[#6b5e4f]">•</span>
              <span>FSSAI</span>
              <span aria-hidden="true" className="text-[#6b5e4f]">•</span>
              <span>US FDA REGISTERED</span>
              <span aria-hidden="true" className="text-[#6b5e4f]">•</span>
              <span>FSSC 22000</span>
            </div>
            <p className="text-center md:text-right max-w-[54ch]">
              Independent batch screening for heavy metals (lead, cadmium, arsenic, mercury) and microbiological purity before dispatch.
            </p>
          </div>
        </section>

      </div>
    </>
  );
}
