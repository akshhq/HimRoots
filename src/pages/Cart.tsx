import { Link } from "react-router-dom";
import { useCartStore } from "@/store/cartStore";
import { BezelCard } from "@/components/ui/BezelCard";
import { IslandCta } from "@/components/ui/IslandCta";
import { Trash, ArrowLeft, ShoppingBag } from "@phosphor-icons/react";
import { SEO } from "@/components/common/SEO";

export default function Cart() {
  const { items, updateQuantity, removeItem, getTotals } = useCartStore();
  const { subtotal } = getTotals();

  const shipping = subtotal > 2000 ? 0 : 150;
  const total = subtotal + (items.length > 0 ? shipping : 0);

  if (items.length === 0) {
    return (
      <>
        <SEO
          title="Your Shopping Cart | Himroots Wellness"
          description="Review your selected pure Himalayan Sea Buckthorn formulations and proceed to secure checkout."
          canonical="/cart"
          noindex={true}
        />
        <div className="container mx-auto px-4 py-32 text-center flex flex-col items-center">
          <div className="w-24 h-24 bg-white/[0.03] rounded-full flex items-center justify-center mb-8 ring-1 ring-white/10">
            <ShoppingBag weight="light" className="w-10 h-10 text-[#b2a290]" />
          </div>
          <h1 className="text-3xl font-bold mb-4 font-serif text-white">Your Cart is Empty</h1>
          <p className="text-[#c7baa9] mb-8 max-w-md mx-auto">
            Looks like you haven't added any wellness products to your cart yet.
          </p>
          <IslandCta to="/shop" label="Continue Shopping" variant="primary" />
        </div>
      </>
    );
  }

  return (
    <>
      <SEO
        title="Your Shopping Cart | Himroots Wellness"
        description="Review your selected pure Himalayan Sea Buckthorn formulations and proceed to secure checkout."
        canonical="/cart"
        noindex={true}
      />
      <div className="ui-technical py-16 sm:py-24 bg-[var(--color-background)] min-h-[100dvh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <h1 className="text-3xl md:text-5xl font-bold font-serif text-white mb-12">Shopping Cart</h1>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Cart Items */}
            <div className="lg:w-2/3">
              <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-white/[0.08] text-xs font-semibold uppercase tracking-wider text-[#b2a290] mb-6">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              <div className="flex flex-col gap-6">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col md:grid md:grid-cols-12 gap-4 items-center bg-white/[0.025] md:bg-transparent p-5 md:p-0 rounded-3xl md:rounded-none ring-1 md:ring-0 ring-white/10 pb-6 md:pb-6 md:border-b md:border-white/[0.08]"
                  >
                    <div className="col-span-12 md:col-span-6 flex items-center gap-4 w-full">
                      <Link to={`/products/${item.slug}`} className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 bg-black rounded-2xl overflow-hidden ring-1 ring-white/10">
                        <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                      </Link>
                      <div className="flex flex-col flex-1">
                        <Link to={`/products/${item.slug}`} className="font-bold font-serif text-lg hover:text-[var(--color-primary)] transition-colors line-clamp-2">
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-[#b2a290] hover:text-red-400 text-sm flex items-center gap-1.5 mt-2 w-fit transition-colors py-1"
                        >
                          <Trash weight="light" className="w-4 h-4" aria-hidden="true" /> Remove
                        </button>
                      </div>
                    </div>

                    <div className="hidden md:flex col-span-2 justify-center items-center font-medium tabular-nums">
                      ₹{item.price.toLocaleString("en-IN")}
                    </div>

                    <div className="col-span-12 md:col-span-2 flex justify-between md:justify-center items-center w-full">
                      <span className="md:hidden text-[#b2a290] text-sm">Quantity:</span>
                      <div className="flex items-center ring-1 ring-white/15 rounded-full overflow-hidden bg-white/[0.04]">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-10 h-10 flex items-center justify-center text-[#d6cbbe] hover:text-white hover:bg-white/[0.06] transition-colors"
                        >
                          -
                        </button>
                        <input
                          type="number"
                          aria-label={`Quantity of ${item.name}`}
                          value={item.quantity}
                          readOnly
                          className="w-10 h-10 text-center bg-transparent text-white font-bold focus:outline-none text-sm tabular-nums"
                        />
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-10 h-10 flex items-center justify-center text-[#d6cbbe] hover:text-white hover:bg-white/[0.06] transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="col-span-12 md:col-span-2 flex justify-between md:justify-end items-center w-full md:w-auto font-bold text-[var(--color-primary)] text-lg tabular-nums">
                      <span className="md:hidden text-[#b2a290] text-sm font-normal">Total:</span>
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link to="/shop" className="inline-flex items-center gap-2 text-[#b2a290] hover:text-[var(--color-primary)] transition-colors">
                  <ArrowLeft weight="light" className="w-4 h-4" /> Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:w-1/3">
              <div className="sticky top-28">
                <BezelCard variant="gold">
                  <div className="p-6 sm:p-7">
                    <h2 className="text-xl font-bold font-serif mb-6 uppercase tracking-wider">Order Summary</h2>

                    <div className="flex flex-col gap-4 mb-7 text-sm tabular-nums">
                      <div className="flex justify-between text-[#e4dcd1]">
                        <span>Subtotal</span>
                        <span>₹{subtotal.toLocaleString("en-IN")}</span>
                      </div>
                      <div className="flex justify-between text-[#e4dcd1]">
                        <span>Shipping</span>
                        <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
                      </div>
                      {shipping > 0 && (
                        <div className="text-xs text-[var(--color-primary)] text-right -mt-2">
                          Free shipping on orders above ₹2,000
                        </div>
                      )}
                      <div className="border-t border-white/[0.08] pt-4 mt-2 flex justify-between items-center">
                        <span className="font-bold text-lg">Total</span>
                        <span className="font-bold text-2xl text-[var(--color-primary)]">₹{total.toLocaleString("en-IN")}</span>
                      </div>
                    </div>

                    <IslandCta to="/checkout" label="Proceed to Checkout" variant="primary" className="w-full mb-5" />

                    <div className="text-xs text-center text-[#b2a290] flex flex-col items-center gap-2">
                      <p>Taxes and shipping calculated at checkout.</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="px-3 py-1 bg-black rounded-full ring-1 ring-white/10">Secure</span>
                        <span className="px-3 py-1 bg-black rounded-full ring-1 ring-white/10">Encrypted</span>
                      </div>
                    </div>
                  </div>
                </BezelCard>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
