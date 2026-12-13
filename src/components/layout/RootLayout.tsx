import { Outlet, useLocation } from "react-router-dom";
import { IconContext } from "@phosphor-icons/react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Watermark } from "./Watermark";
import { CartNotificationPopup } from "@/components/cart/CartNotificationPopup";
import { useEffect } from "react";

const ICON_CONTEXT_VALUE = { weight: "light" } as const;

export function RootLayout() {
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <IconContext.Provider value={ICON_CONTEXT_VALUE}>
      <div className="flex flex-col min-h-screen bg-[var(--color-background)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[var(--color-primary)] focus:text-black focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider"
        >
          Skip to main content
        </a>
        <Navbar />
        <CartNotificationPopup />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          <Outlet />
        </main>
        <Footer />
        <Watermark />
      </div>
    </IconContext.Provider>
  );
}
