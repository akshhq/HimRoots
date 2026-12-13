import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, ShoppingBag, Check, Eye } from "@phosphor-icons/react";
import { useCartStore } from "@/store/cartStore";
import { products } from "@/data/products";
import { BezelCard } from "@/components/ui/BezelCard";
import { IslandCta } from "@/components/ui/IslandCta";
import { Reveal } from "@/components/ui/Reveal";

export function FastestSelling() {
  const { addItem } = useCartStore();
  const [addedId, setAddedId] = useState<string | null>(null);

  const featuredProducts = products.filter((p) =>
    ["prod_001", "prod_002", "prod_003"].includes(p.id)
  );

  const handleAddToCart = (e: React.MouseEvent, productId: string) => {
    e.preventDefault();
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    addItem(product, 1);
    setAddedId(productId);
    setTimeout(() => setAddedId(null), 2000);
  };

  const flagship = featuredProducts[0];
  const companions = featuredProducts.slice(1);

  return (
    <section className="py-24 sm:py-28 lg:py-32 bg-black border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-white mb-4">
              Fastest Selling Formulations
            </h2>
            <p className="text-[#d6cbbe] text-sm sm:text-base leading-relaxed">
              Crafted from high-altitude wild botanicals at 12,000+ feet in Ladakh &amp; Spiti, tested for peak purity and zero added sugar.
            </p>
          </div>
        </Reveal>

        {/* Asymmetrical Showcase: Flagship Wide Split + Paired Formulations */}
        {flagship && (
          <Reveal className="mb-8">
            <BezelCard variant="gold" className="group">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <Link
                  to={`/products/${flagship.slug}`}
                  className="lg:col-span-6 relative overflow-hidden bg-black/50 h-72 sm:h-96 lg:h-full min-h-[340px] block"
                >
                  <img
                    src={flagship.images[0]}
                    alt={flagship.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:opacity-0 transition-opacity duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] absolute inset-0"
                  />
                  <img
                    src={flagship.images[1] || flagship.images[0]}
                    alt={`${flagship.name} — close-up`}
                    loading="lazy"
                    className="w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] absolute inset-0"
                  />
                  {flagship.originalPrice && flagship.originalPrice > flagship.price && (
                    <span className="absolute top-5 left-5 z-10 bg-[var(--color-accent)] text-white text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider pointer-events-none">
                      Save {Math.round(((flagship.originalPrice - flagship.price) / flagship.originalPrice) * 100)}%
                    </span>
                  )}
                </Link>

                <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-primary-light)] bg-white/[0.04] px-3 py-1 rounded-full ring-1 ring-[rgba(223,183,108,0.28)]">
                        Signature Harvest • {flagship.volume}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <Star weight="fill" className="w-3.5 h-3.5 text-[var(--color-primary)]" aria-hidden="true" />
                        <span className="text-xs font-bold text-white tabular-nums">{flagship.rating}</span>
                        <span className="text-xs text-[#b2a290] tabular-nums">({flagship.reviews})</span>
                      </div>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white mb-3 group-hover:text-[var(--color-primary)] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] leading-snug">
                      <Link to={`/products/${flagship.slug}`}>{flagship.name}</Link>
                    </h3>

                    <p className="text-sm sm:text-base text-[#d6cbbe] leading-relaxed mb-6 max-w-[54ch]">
                      {flagship.tagline} — {flagship.benefits.slice(0, 2).join(" • ")}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-3 mb-6 tabular-nums">
                      <span className="text-2xl sm:text-3xl font-bold text-white font-serif">
                        ₹{flagship.price.toLocaleString("en-IN")}
                      </span>
                      {flagship.originalPrice && (
                        <span className="text-sm text-[#b2a290] line-through">
                          ₹{flagship.originalPrice.toLocaleString("en-IN")}
                        </span>
                      )}
                      <span className="text-xs text-[var(--color-primary)] font-semibold uppercase tracking-wider">
                        • Small-Batch Fresh
                      </span>
                    </div>

                    <div className="pt-5 border-t border-white/[0.08] flex items-center gap-3">
                      <button
                        type="button"
                        onClick={(e) => handleAddToCart(e, flagship.id)}
                        className="flex-1 h-11 px-6 rounded-full bg-gold-gradient text-black font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-2"
                      >
                        {addedId === flagship.id ? (
                          <>
                            <Check weight="bold" className="w-4 h-4 text-black" />
                            <span>Added to Cart</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag weight="light" className="w-4 h-4 text-black" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>

                      <Link
                        to={`/products/${flagship.slug}`}
                        aria-label={`View details of ${flagship.name}`}
                        className="w-11 h-11 rounded-full bg-white/[0.04] ring-1 ring-white/15 hover:ring-[var(--color-primary)]/60 text-[#e4dcd1] hover:text-[var(--color-primary)] flex items-center justify-center transition-[color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] shrink-0"
                      >
                        <Eye weight="light" className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </BezelCard>
          </Reveal>
        )}

        {/* Companion Pair Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {companions.map((item, idx) => {
            const discountPct =
              item.originalPrice && item.originalPrice > item.price
                ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
                : 0;
            const imagePrimary = item.images[0];
            const imageSecondary = item.images[1] || item.images[0];

            return (
              <Reveal key={item.id} delayMs={idx * 90}>
                <BezelCard variant="gold" className="h-full group">
                  <div className="flex flex-col justify-between h-full">
                    <Link
                      to={`/products/${item.slug}`}
                      className="relative overflow-hidden bg-black/50 h-72 sm:h-80 w-full flex-shrink-0 block"
                    >
                      <img
                        src={imagePrimary}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:opacity-0 transition-opacity duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] absolute inset-0"
                      />
                      <img
                        src={imageSecondary}
                        alt={`${item.name} — close-up`}
                        loading="lazy"
                        className="w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] absolute inset-0"
                      />

                      {discountPct > 0 && (
                        <span className="absolute top-4 right-4 z-10 bg-[var(--color-accent)] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider pointer-events-none">
                          Save {discountPct}%
                        </span>
                      )}
                    </Link>

                    <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-primary-light)] bg-white/[0.04] px-3 py-0.5 rounded-full ring-1 ring-white/10">
                            {item.volume}
                          </span>

                          <div className="flex items-center gap-1.5">
                            <Star weight="fill" className="w-3.5 h-3.5 text-[var(--color-primary)]" aria-hidden="true" />
                            <span className="text-xs font-bold text-white tabular-nums">{item.rating}</span>
                            <span className="text-xs text-[#b2a290] tabular-nums">({item.reviews})</span>
                          </div>
                        </div>

                        <h3 className="text-xl font-bold font-serif text-white mb-2 group-hover:text-[var(--color-primary)] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] leading-snug">
                          <Link to={`/products/${item.slug}`}>{item.name}</Link>
                        </h3>

                        <div className="flex items-baseline gap-2.5 mb-3 tabular-nums">
                          <span className="text-2xl font-bold text-white font-serif">
                            ₹{item.price.toLocaleString("en-IN")}
                          </span>
                          {item.originalPrice && (
                            <span className="text-xs text-[#b2a290] line-through">
                              ₹{item.originalPrice.toLocaleString("en-IN")}
                            </span>
                          )}
                          <span className="text-xs text-[var(--color-primary)] font-semibold uppercase tracking-wider">
                            • {item.price >= 2000 ? "Free Shipping" : "Small-Batch Fresh"}
                          </span>
                        </div>

                        <p className="text-sm text-[#c7baa9] leading-relaxed mb-5 line-clamp-2">
                          {item.tagline} — {item.benefits[0]}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/[0.08] flex items-center gap-2.5 mt-auto">
                        <button
                          type="button"
                          onClick={(e) => handleAddToCart(e, item.id)}
                          className="flex-1 h-10 px-5 rounded-full bg-gold-gradient text-black font-bold uppercase text-xs tracking-wider flex items-center justify-center gap-2"
                        >
                          {addedId === item.id ? (
                            <>
                              <Check weight="bold" className="w-4 h-4 text-black" />
                              <span>Added to Cart</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag weight="light" className="w-4 h-4 text-black" />
                              <span>Add to Cart</span>
                            </>
                          )}
                        </button>

                        <Link
                          to={`/products/${item.slug}`}
                          aria-label={`View details of ${item.name}`}
                          className="w-10 h-10 rounded-full bg-white/[0.04] ring-1 ring-white/15 hover:ring-[var(--color-primary)]/60 text-[#e4dcd1] hover:text-[var(--color-primary)] flex items-center justify-center transition-[color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] shrink-0"
                        >
                          <Eye weight="light" className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </BezelCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="flex justify-center mt-14">
          <IslandCta to="/shop" label="Explore All 6 Formulations" variant="secondary" />
        </Reveal>
      </div>
    </section>
  );
}
