import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, ShoppingBag, Check, Eye } from "@phosphor-icons/react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cartStore";
import { products } from "@/data/products";
import { BezelCard } from "@/components/ui/BezelCard";
import { Reveal } from "@/components/ui/Reveal";

type TabId = "all" | "pulp" | "oils" | "care";

export function TabbedCollections() {
  const [activeTab, setActiveTab] = useState<TabId>("all");
  const { addItem } = useCartStore();
  const [addedId, setAddedId] = useState<string | null>(null);

  const tabMap: Record<TabId, string[]> = {
    all: ["prod_001", "prod_002", "prod_003", "prod_004"],
    pulp: ["prod_001", "prod_004"],
    oils: ["prod_002", "prod_003"],
    care: ["prod_005", "prod_006"],
  };

  const filteredItems = products.filter((p) => tabMap[activeTab].includes(p.id));

  const handleAddToCart = (e: React.MouseEvent, productId: string) => {
    e.preventDefault();
    const actualProd = products.find((p) => p.id === productId);
    if (!actualProd) return;

    addItem(actualProd, 1);
    setAddedId(productId);
    setTimeout(() => setAddedId(null), 2000);
  };

  const tabs: { id: TabId; label: string }[] = [
    { id: "all", label: "Featured Formulations" },
    { id: "pulp", label: "Pulp & Shots" },
    { id: "oils", label: "Softgels & Oils" },
    { id: "care", label: "Teas & Daily Care" },
  ];

  return (
    <section className="py-12 sm:py-16 bg-[var(--color-background)] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-white">
                Curated Formulations
              </h2>
              <p className="text-sm text-[#b2a290] mt-1">
                Small-batch Himalayan concentrates, cold-pressed oils, and mountain infusions.
              </p>
            </div>

            {/* Framer Motion layoutId shared indicator tabs */}
            <div
              role="tablist"
              aria-label="Filter curated formulations"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-3xl sm:rounded-full bg-white/[0.03] ring-1 ring-white/10 text-xs self-start lg:self-auto"
            >
              {tabs.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-4 py-2 rounded-full font-medium text-xs transition-colors duration-300 ${
                      isSelected ? "text-[#09090b] font-semibold" : "text-[#c7baa9] hover:text-white"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="featured-tab-pill"
                        transition={{ type: "spring", stiffness: 280, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-gold-gradient"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const discountPct =
                item.originalPrice && item.originalPrice > item.price
                  ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
                  : 0;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                >
                  <BezelCard variant="gold" className="h-full group">
                    <div className="flex flex-col justify-between h-full">
                      <Link to={`/products/${item.slug}`} className="relative h-56 overflow-hidden bg-black/45 block">
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                        />

                        {discountPct > 0 && (
                          <span className="absolute top-3.5 right-3.5 bg-[var(--color-accent)] px-3 py-0.5 rounded-full text-xs uppercase font-bold text-white pointer-events-none">
                            Save {discountPct}%
                          </span>
                        )}
                      </Link>

                      <div className="p-5 flex flex-col justify-between flex-1">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <span className="text-xs uppercase font-semibold tracking-wider text-[var(--color-primary-light)]">
                              {item.volume}
                            </span>
                            <div className="flex items-center gap-1 text-[var(--color-primary)]">
                              <Star weight="fill" className="w-3.5 h-3.5" aria-hidden="true" />
                              <span className="text-xs font-bold text-white tabular-nums">{item.rating}</span>
                              <span className="text-xs text-[#b2a290] tabular-nums">({item.reviews})</span>
                            </div>
                          </div>

                          <h3 className="text-base font-bold font-serif text-white mb-2 group-hover:text-[var(--color-primary)] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] line-clamp-2">
                            <Link to={`/products/${item.slug}`}>{item.name}</Link>
                          </h3>

                          <div className="flex items-baseline gap-2 mb-3 tabular-nums">
                            <span className="text-lg font-bold text-white font-serif">
                              ₹{item.price.toLocaleString("en-IN")}
                            </span>
                            {item.originalPrice && (
                              <span className="text-xs text-[#b2a290] line-through">
                                ₹{item.originalPrice.toLocaleString("en-IN")}
                              </span>
                            )}
                          </div>

                          <p className="text-sm text-[#c7baa9] leading-relaxed line-clamp-2 mb-4">
                            {item.tagline}
                          </p>
                        </div>

                        <div className="pt-3.5 border-t border-white/[0.08] flex items-center gap-2 mt-auto">
                          <button
                            type="button"
                            onClick={(e) => handleAddToCart(e, item.id)}
                            className="flex-1 h-10 px-4 rounded-full bg-gold-gradient text-black font-bold uppercase text-xs tracking-wider flex items-center justify-center gap-1.5"
                          >
                            {addedId === item.id ? (
                              <>
                                <Check weight="bold" className="w-3.5 h-3.5" />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <ShoppingBag className="w-3.5 h-3.5" />
                                <span>Add to Cart</span>
                              </>
                            )}
                          </button>

                          <Link
                            to={`/products/${item.slug}`}
                            aria-label={`View details of ${item.name}`}
                            className="w-10 h-10 rounded-full bg-white/[0.04] ring-1 ring-white/15 hover:ring-[var(--color-primary)]/60 text-[#e4dcd1] hover:text-[var(--color-primary)] flex items-center justify-center transition-[color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] flex-shrink-0"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </BezelCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
