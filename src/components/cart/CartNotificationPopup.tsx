import { useState, useEffect, useRef, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCartStore } from "@/store/cartStore";
import { CheckCircle, X, ShoppingBag, ArrowUpRight } from "@phosphor-icons/react";
import { BezelCard } from "@/components/ui/BezelCard";

export function CartNotificationPopup() {
  const { lastNotification, clearNotification } = useCartStore();
  const [prevNotificationId, setPrevNotificationId] = useState<string | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeAnimationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navigate = useNavigate();

  if (lastNotification && lastNotification.notificationId !== prevNotificationId) {
    setPrevNotificationId(lastNotification.notificationId);
    setIsClosing(false);
  }

  const handleDismiss = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    closeAnimationTimerRef.current = setTimeout(() => {
      setIsClosing(false);
      clearNotification();
    }, 250);
  }, [isClosing, clearNotification]);

  useEffect(() => {
    if (!lastNotification) return;

    if (closeAnimationTimerRef.current) clearTimeout(closeAnimationTimerRef.current);
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      handleDismiss();
    }, 4500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (closeAnimationTimerRef.current) clearTimeout(closeAnimationTimerRef.current);
    };
  }, [lastNotification, handleDismiss]);

  const handlePause = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  const handleResume = () => {
    if (lastNotification && !isClosing) {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        handleDismiss();
      }, 2500);
    }
  };

  if (!lastNotification) return null;

  const { item, addedQuantity } = lastNotification;
  const totalPrice = item.price * addedQuantity;

  return (
    <aside
      aria-label="Cart Notification"
      aria-live="polite"
      role="status"
      onMouseEnter={handlePause}
      onMouseLeave={handleResume}
      className={`fixed top-20 right-4 sm:top-24 sm:right-6 z-50 w-[calc(100%-2rem)] sm:w-[390px] max-w-full ${
        isClosing ? "animate-toast-out" : "animate-toast-in"
      }`}
    >
      <BezelCard variant="gold">
        <div className="relative overflow-hidden bg-[#0a0908]/95 backdrop-blur-2xl p-5">
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-[var(--color-primary)]/15 ring-1 ring-[rgba(223,183,108,0.4)] flex items-center justify-center text-[var(--color-primary)]">
                <CheckCircle weight="light" className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary-light)]">
                Added to Cart
              </span>
            </div>

            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Close notification"
              className="w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-[#b2a290] hover:text-white flex items-center justify-center active:scale-95"
            >
              <X weight="light" className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-start gap-3.5 mb-4">
            <img
              src={item.images && item.images[0] ? item.images[0] : "/images/himroots-harvest-berries.jpg"}
              alt={item.name}
              className="w-16 h-16 rounded-2xl object-cover ring-1 ring-white/10 bg-black/80 shrink-0"
            />

            <div className="flex-1 min-w-0">
              <h3 className="font-serif font-bold text-white text-sm line-clamp-1 leading-snug mb-1">
                {item.name}
              </h3>
              <div className="flex items-center gap-2 text-xs text-[#b2a290] mb-1.5">
                <span>{item.volume || "Standard Unit"}</span>
                <span>•</span>
                <span className="text-[#ebe3d7] font-medium tabular-nums">Qty: +{addedQuantity}</span>
                {item.quantity > addedQuantity && (
                  <span className="text-xs text-[#b2a290] tabular-nums">
                    (Total: {item.quantity})
                  </span>
                )}
              </div>

              <div className="flex items-baseline gap-2 tabular-nums">
                <span className="text-base font-bold text-[var(--color-primary)]">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>
                {item.originalPrice && (
                  <span className="text-xs text-[#b2a290] line-through">
                    ₹{(item.originalPrice * addedQuantity).toLocaleString("en-IN")}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <Link
              to="/cart"
              onClick={handleDismiss}
              className="w-full h-10 rounded-full bg-white/[0.04] ring-1 ring-white/15 hover:ring-[var(--color-primary)]/60 text-xs font-semibold uppercase tracking-wider text-gray-200 hover:text-white flex items-center justify-center gap-1.5 transition-[color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
            >
              <ShoppingBag weight="light" className="w-3.5 h-3.5 text-[var(--color-primary)]" />
              <span>View Cart</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                handleDismiss();
                navigate("/checkout");
              }}
              className="group w-full h-10 rounded-full bg-gold-gradient text-black font-bold uppercase text-xs tracking-wider flex items-center justify-between pl-4 pr-1.5"
            >
              <span>Checkout</span>
              <span className="w-7 h-7 rounded-full bg-black/15 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                <ArrowUpRight weight="light" className="w-3.5 h-3.5 text-black" />
              </span>
            </button>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/5 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-transparent via-[var(--color-primary)] to-[var(--color-primary-light)] animate-toast-progress" />
          </div>
        </div>
      </BezelCard>
    </aside>
  );
}
