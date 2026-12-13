import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MagnifyingGlass,
  Funnel,
  Check,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Sparkle,
} from "@phosphor-icons/react";
// Primary data source: GET /api/products via getStoreProducts()
// src/data/products.ts is strictly retained as an offline/error fallback
import { products as offlineFallbackProducts, type Product } from "@/data/products";
import { getStoreProducts } from "@/lib/supabase";
import { Button } from "@/components/ui/Button";
import { BezelCard } from "@/components/ui/BezelCard";
import { IslandCta } from "@/components/ui/IslandCta";
import { Reveal } from "@/components/ui/Reveal";
import { useCartStore } from "@/store/cartStore";
import { SEO } from "@/components/common/SEO";

export default function Shop() {
  const [productList, setProductList] = useState<Product[]>(offlineFallbackProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const { addItem } = useCartStore();

  useEffect(() => {
    getStoreProducts()
      .then((items) => {
        if (items && items.length > 0) setProductList(items);
      })
      .catch(() => setProductList(offlineFallbackProducts));
  }, []);

  const categories = ["All", ...Array.from(new Set(productList.map((p) => p.category)))];

  const filteredProducts = productList.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Himalayan Sea Buckthorn Formulations",
    description: "Pure wild-foraged Sea Buckthorn products from Himroots Wellness",
    itemListElement: productList.map((p, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: p.name,
        url: `https://himroots.in/products/${p.slug}`,
        description: p.description,
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: p.price,
          availability: "https://schema.org/InStock",
        },
      },
    })),
  };

  return (
    <>
      <SEO
        title="Shop Wild Himalayan Formulations | Himroots Wellness"
        description="Explore our collection of pure Himalayan Sea Buckthorn formulations: 90% Raw Wild Berry Pulp (500ml) and Omega-7 Softgels (60s). Wild-foraged in Ladakh & Spiti."
        canonical="/shop"
        structuredData={itemListSchema}
      />
      <div className="py-10 sm:py-14 bg-[var(--color-background)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          {/* Asymmetric Left-Aligned Editorial Header (DESIGN_VARIANCE: 8) */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10 text-left border-b border-white/[0.08] pb-6">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif text-white leading-[1.04]">
                Sea Buckthorn Formulations
              </h1>
            </div>
            <div className="max-w-md space-y-2">
              <p className="text-[#d6cbbe] text-sm sm:text-base leading-relaxed">
                Wild-foraged Ladakh and Spiti harvests in raw berry pulp, cold-pressed softgels, facial oil, immunity shots, and herbal infusions.
              </p>
              <span className="inline-block font-mono text-xs text-[#b2a290] tabular-nums">
                Showing {filteredProducts.length} of {productList.length} active batches
              </span>
            </div>
          </div>

          {/* Filters and Search Bar */}
          <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 mb-10 sm:mb-14">
            <div
              role="tablist"
              aria-label="Filter formulations by category"
              className="flex flex-wrap gap-2 justify-start"
            >
              {categories.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`relative px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full transition-colors duration-300 ${
                      isSelected
                        ? "text-[#09090b]"
                        : "bg-white/[0.03] ring-1 ring-white/15 text-[#d6cbbe] hover:text-white hover:ring-[var(--color-primary)]/50"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="shop-category-pill"
                        transition={{ type: "spring", stiffness: 280, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-gold-gradient"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <label htmlFor="shop-search-input" className="sr-only">
                Search formulations
              </label>
              <input
                id="shop-search-input"
                type="search"
                placeholder="Search formulations"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-11 bg-white/[0.03] ring-1 ring-white/15 focus:ring-[var(--color-primary)] text-white placeholder-[#9c8d7c] px-4 pl-10 focus:outline-none transition-[box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] rounded-full text-sm"
              />
              <MagnifyingGlass weight="light" className="absolute left-3.5 top-3.5 w-4 h-4 text-[#b2a290]" aria-hidden="true" />
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 mb-12 sm:mb-16"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 220, damping: 26 }}
                  >
                    <BezelCard variant="gold" className="h-full group">
                      <div className="flex flex-col h-full">
                        <Link to={`/products/${product.slug}`} className="relative h-[220px] sm:h-[235px] overflow-hidden block bg-black/40">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                          />
                          {product.originalPrice && (
                            <span className="absolute top-3.5 right-3.5 bg-[var(--color-accent)] text-white text-xs font-bold px-3 py-0.5 rounded-full uppercase tracking-wider pointer-events-none">
                              Save ₹{product.originalPrice - product.price}
                            </span>
                          )}
                        </Link>

                        <div className="p-5 flex flex-col flex-1">
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-xs uppercase tracking-wider text-[var(--color-primary)] font-semibold truncate">
                              {product.volume}
                            </span>
                            <span className="text-xs text-[var(--color-primary)] font-bold shrink-0 tabular-nums">
                              ★ {product.rating}
                            </span>
                          </div>

                          <h2 className="text-base font-bold mb-1.5 group-hover:text-[var(--color-primary)] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] line-clamp-2 font-serif text-white leading-snug">
                            <Link to={`/products/${product.slug}`}>{product.name}</Link>
                          </h2>

                          <p className="text-xs sm:text-sm text-[#c7baa9] leading-relaxed mb-3.5 line-clamp-2">
                            {product.tagline}
                          </p>

                          <div className="space-y-1.5 mb-4 text-xs text-[#e4dcd1]">
                            {product.benefits.slice(0, 2).map((benefit, i) => (
                              <div key={i} className="flex items-center gap-1.5">
                                <Check className="w-3.5 h-3.5 text-[var(--color-primary)] flex-shrink-0" aria-hidden="true" />
                                <span className="line-clamp-1">{benefit}</span>
                              </div>
                            ))}
                          </div>

                          <div className="mt-auto pt-3.5 border-t border-white/[0.08] flex flex-col gap-3">
                            <div className="flex items-baseline justify-between tabular-nums">
                              <div className="flex items-baseline gap-2">
                                <span className="text-lg font-bold text-[var(--color-primary)]">
                                  ₹{product.price.toLocaleString("en-IN")}
                                </span>
                                {product.originalPrice && (
                                  <span className="text-[#b2a290] line-through text-xs">
                                    ₹{product.originalPrice.toLocaleString("en-IN")}
                                  </span>
                                )}
                              </div>
                              <span className="text-xs text-[#b2a290]">In Stock</span>
                            </div>

                            <div className="flex items-center gap-2 w-full">
                              <Button
                                size="sm"
                                onClick={() => addItem(product, 1)}
                                className="bg-gold-gradient text-black font-bold uppercase text-xs tracking-wider px-4 h-10 flex items-center justify-center gap-1.5 flex-1 rounded-full"
                              >
                                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" /> Add
                              </Button>
                              <Button
                                asChild
                                variant="outline"
                                size="sm"
                                className="uppercase text-xs tracking-wider text-white px-4 h-10 flex-1 text-center rounded-full"
                              >
                                <Link to={`/products/${product.slug}`}>Details</Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </BezelCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <BezelCard variant="neutral" className="max-w-2xl mx-auto mb-20">
              <div className="text-center py-20 px-6">
                <Funnel weight="light" className="w-12 h-12 text-[#b2a290] mx-auto mb-4" aria-hidden="true" />
                <h2 className="text-xl font-bold font-serif text-white mb-2">No formulations found</h2>
                <p className="text-[#c7baa9] text-sm mb-6">Try clearing your search query or filter selection.</p>
                <Button
                  onClick={() => {
                    setSearchTerm("");
                    setActiveCategory("All");
                  }}
                  className="bg-gold-gradient text-black font-bold uppercase text-xs rounded-full px-6"
                >
                  Clear Filters
                </Button>
              </div>
            </BezelCard>
          )}

          {/* Editorial Guide Banner */}
          <Reveal className="max-w-5xl mx-auto mb-10">
            <BezelCard variant="gold">
              <div className="p-6 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-start sm:items-center gap-4">
                  <Sparkle weight="light" className="w-7 h-7 text-[var(--color-primary)] flex-shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                  <div>
                    <h2 className="text-lg sm:text-xl font-serif font-bold text-white mb-1">
                      Curious why Sea Buckthorn is called the "Holy Fruit"?
                    </h2>
                    <p className="text-sm text-[#c7baa9] max-w-xl">
                      Read about the Pegasus legend, Genghis Khan's cavalry rations, Soviet cosmonaut space diets, and rare Omega-7 science in our botanical monograph.
                    </p>
                  </div>
                </div>
                <IslandCta to="/about-sea-buckthorn" label="About Sea Buckthorn" variant="secondary" className="shrink-0 w-full md:w-auto" />
              </div>
            </BezelCard>
          </Reveal>

          {/* Quality Assurances Divider Strip (Anti-Card Overuse) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] max-w-5xl mx-auto">
            <div className="flex items-center gap-3.5 py-6 sm:px-6 first:sm:pl-0">
              <ShieldCheck className="w-6 h-6 text-[var(--color-primary)] flex-shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-white">100% Wild Sourced</div>
                <div className="text-xs text-[#b2a290]">Zero synthetic agrochemicals</div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-6 sm:px-6">
              <Truck className="w-6 h-6 text-[var(--color-primary)] flex-shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-white">Free Shipping Over ₹2,000</div>
                <div className="text-xs text-[#b2a290]">Insured delivery across India</div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-6 sm:px-6 last:sm:pr-0">
              <Sparkle className="w-6 h-6 text-[var(--color-primary)] flex-shrink-0" aria-hidden="true" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-white">Highest Active Density</div>
                <div className="text-xs text-[#b2a290]">190+ bioactives &amp; Omega-7</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
