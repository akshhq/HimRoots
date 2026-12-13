import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Sparkle,
  User,
  Package,
  MapPin,
  SignOut,
  ArrowUpRight,
  CheckCircle,
} from "@phosphor-icons/react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { AnnouncementBar } from "../home/AnnouncementBar";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const { getTotals } = useCartStore();
  const { itemsCount } = getTotals();
  const { user, profile, signOut } = useAuthStore();

  // Close menus on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsUserMenuOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Lock body scroll while full-screen mobile overlay is open
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isMobileMenuOpen]);

  // Close menus on route change
  const [prevPath, setPrevPath] = useState(location.pathname);
  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname);
    setIsMobileMenuOpen(false);
    setIsUserMenuOpen(false);
  }

  const handleSignOut = async () => {
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
    await signOut();
    navigate("/");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Sea Buckthorn", path: "/about-sea-buckthorn" },
    { name: "About Story", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <>
      <AnnouncementBar />

      {/* Detached Fluid Island Sticky Header */}
      <header className="sticky top-3 z-50 px-3 sm:px-6 lg:px-10 pointer-events-none">
        <div className="pointer-events-auto mx-auto max-w-6xl rounded-full bg-[#0a0908]/80 backdrop-blur-2xl ring-1 ring-white/10 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] px-4 sm:px-6 lg:px-7 py-1.5 transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
          <div className="flex items-center justify-between gap-3 sm:gap-5">
            {/* Brand Emblem */}
            <Link
              to="/"
              aria-label="Himroots Home"
              className="flex items-center shrink-0 py-0.5 rounded-full focus-visible:outline-none"
            >
              <img
                src="/images/himroots-logo.png"
                alt="Himroots Wellness"
                className="h-[46px] sm:h-[52px] md:h-[56px] w-auto object-contain"
              />
            </Link>

            {/* Desktop Pill Navigation */}
            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative text-xs font-semibold uppercase tracking-[0.16em] py-2 px-1 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-[var(--color-primary)] ${
                      isActive ? "text-[var(--color-primary)]" : "text-[#e4dcd1]"
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-[var(--color-primary)] transition-[width,opacity] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                        isActive ? "w-5 opacity-100" : "w-0 opacity-0"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Right Island Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/himroots.wellness/"
                target="_blank"
                rel="noopener noreferrer"
                title="Follow Himroots on Instagram (@himroots.wellness)"
                aria-label="Follow Himroots on Instagram"
                className="w-10 h-10 flex items-center justify-center text-[#e4dcd1] hover:text-[var(--color-primary)] rounded-full hover:bg-white/[0.06] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
              >
                <InstagramIcon className="w-[18px] h-[18px]" />
              </a>

              {/* User Account Dropdown */}
              <div className="relative" ref={userMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsUserMenuOpen((prev) => !prev)}
                  title={user ? `My Account (${profile?.full_name || user.email})` : "Sign In / Account"}
                  aria-label="User Account"
                  aria-expanded={isUserMenuOpen}
                  aria-haspopup="true"
                  className={`relative w-10 h-10 flex items-center justify-center text-[#e4dcd1] hover:text-[var(--color-primary)] rounded-full hover:bg-white/[0.06] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    isUserMenuOpen ? "text-[var(--color-primary)] bg-white/[0.08]" : ""
                  }`}
                >
                  {user ? (
                    <div className="w-6 h-6 rounded-full bg-[var(--color-primary)] text-black font-bold text-xs flex items-center justify-center ring-1 ring-[var(--color-primary-light)]">
                      {(profile?.full_name || user.email || "U").charAt(0).toUpperCase()}
                    </div>
                  ) : (
                    <User weight="light" className="w-5 h-5" />
                  )}
                </button>

                {isUserMenuOpen && (
                  <div
                    className="absolute right-0 top-full mt-3 w-72 sm:w-80 bg-[#0b0a09]/95 backdrop-blur-2xl ring-1 ring-[rgba(223,183,108,0.3)] rounded-[1.5rem] p-4 sm:p-5 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.95)] z-50"
                    role="menu"
                    aria-orientation="vertical"
                  >
                    {user ? (
                      <div>
                        <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                          <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-black font-bold text-sm flex items-center justify-center shrink-0">
                            {(profile?.full_name || user.email || "U").charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs sm:text-sm font-bold text-white truncate">
                              {profile?.full_name || "Himroots Member"}
                            </p>
                            <p className="text-[11px] text-[#b2a290] truncate">
                              {user.email}
                            </p>
                            <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] mt-1">
                              Verified Member
                            </span>
                          </div>
                        </div>

                        <div className="py-2 space-y-1">
                          <Link
                            to="/account?tab=orders"
                            role="menuitem"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/[0.05] text-gray-200 hover:text-[var(--color-primary)] transition-colors duration-300 group"
                          >
                            <span className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider">
                              <Package weight="light" className="w-4 h-4 text-[var(--color-primary)]" />
                              My Orders
                            </span>
                            <ArrowUpRight weight="light" className="w-3.5 h-3.5 text-[#b2a290] group-hover:text-[var(--color-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]" />
                          </Link>

                          <Link
                            to="/account?tab=addresses"
                            role="menuitem"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/[0.05] text-gray-200 hover:text-[var(--color-primary)] transition-colors duration-300 group"
                          >
                            <span className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider">
                              <MapPin weight="light" className="w-4 h-4 text-[var(--color-primary)]" />
                              Saved Addresses
                            </span>
                            <ArrowUpRight weight="light" className="w-3.5 h-3.5 text-[#b2a290] group-hover:text-[var(--color-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]" />
                          </Link>

                          <Link
                            to="/account?tab=profile"
                            role="menuitem"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/[0.05] text-gray-200 hover:text-[var(--color-primary)] transition-colors duration-300 group"
                          >
                            <span className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider">
                              <User weight="light" className="w-4 h-4 text-[var(--color-primary)]" />
                              Profile Settings
                            </span>
                            <ArrowUpRight weight="light" className="w-3.5 h-3.5 text-[#b2a290] group-hover:text-[var(--color-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]" />
                          </Link>

                          <Link
                            to="/cart"
                            role="menuitem"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/[0.05] text-gray-200 hover:text-[var(--color-primary)] transition-colors duration-300 group"
                          >
                            <span className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider">
                              <ShoppingBag weight="light" className="w-4 h-4 text-[var(--color-primary)]" />
                              Cart &amp; Saved Items
                            </span>
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[var(--color-primary)] text-black tabular-nums">
                              {itemsCount}
                            </span>
                          </Link>
                        </div>

                        <div className="pt-2 border-t border-white/10">
                          <button
                            type="button"
                            role="menuitem"
                            onClick={handleSignOut}
                            className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold uppercase tracking-wider text-red-400 hover:text-red-300 hover:bg-red-950/30 rounded-full transition-colors"
                          >
                            <SignOut weight="light" className="w-4 h-4" />
                            Sign Out
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="text-center pb-3 border-b border-white/10">
                          <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--color-primary)]/10 ring-1 ring-[rgba(223,183,108,0.3)] text-[var(--color-primary)] mb-2">
                            <Sparkle weight="light" className="w-4 h-4" />
                          </div>
                          <h3 className="font-serif text-sm font-bold text-white">Welcome to Himroots</h3>
                          <p className="text-xs text-[#b2a290] mt-0.5">
                            Sign in to track orders, manage addresses, and access member benefits.
                          </p>
                        </div>

                        <div className="pt-3 space-y-2">
                          <Link
                            to="/account/login?mode=signin"
                            role="menuitem"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="group w-full h-10 bg-gold-gradient text-black font-bold uppercase tracking-wider text-xs rounded-full flex items-center justify-between pl-5 pr-2 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
                          >
                            <span>Sign In</span>
                            <span className="w-7 h-7 rounded-full bg-black/15 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                              <ArrowUpRight weight="light" className="w-3.5 h-3.5 text-black" />
                            </span>
                          </Link>

                          <Link
                            to="/account/login?mode=signup"
                            role="menuitem"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="w-full h-10 bg-white/[0.04] ring-1 ring-white/15 text-[var(--color-primary)] hover:bg-white/[0.08] font-bold uppercase tracking-wider text-xs rounded-full flex items-center justify-center transition-colors"
                          >
                            Create Account
                          </Link>
                        </div>

                        <div className="pt-3 mt-3 border-t border-white/10 text-[11px] text-[#b2a290] space-y-1.5">
                          <div className="flex items-center gap-1.5">
                            <CheckCircle weight="light" className="w-3.5 h-3.5 text-[var(--color-primary)] shrink-0" />
                            <span>Track live order delivery &amp; invoices</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <CheckCircle weight="light" className="w-3.5 h-3.5 text-[var(--color-primary)] shrink-0" />
                            <span>Save delivery addresses for fast checkout</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Cart */}
              <Link
                to="/cart"
                aria-label={itemsCount > 0 ? `Shopping Cart (${itemsCount} items)` : "Shopping Cart"}
                className="relative w-10 h-10 flex items-center justify-center text-[#e4dcd1] hover:text-[var(--color-primary)] rounded-full hover:bg-white/[0.06] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
              >
                <ShoppingBag weight="light" className="w-5 h-5" />
                {itemsCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 bg-[var(--color-primary)] text-black text-[11px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center tabular-nums">
                    {itemsCount}
                  </span>
                )}
              </Link>

              {/* Morphing Hamburger Button */}
              <button
                type="button"
                className="md:hidden relative w-10 h-10 flex items-center justify-center text-[#e4dcd1] hover:text-[var(--color-primary)] rounded-full hover:bg-white/[0.06]"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-nav-drawer"
              >
                <span className="sr-only">{isMobileMenuOpen ? "Close menu" : "Open menu"}</span>
                <span
                  aria-hidden="true"
                  className={`absolute w-5 h-[1.5px] bg-current rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    isMobileMenuOpen ? "translate-y-0 rotate-45" : "-translate-y-[4px] rotate-0"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute w-5 h-[1.5px] bg-current rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    isMobileMenuOpen ? "translate-y-0 -rotate-45" : "translate-y-[4px] rotate-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Staggered Glass Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!isMobileMenuOpen}
        className={`md:hidden fixed inset-0 z-40 bg-black/88 backdrop-blur-3xl flex flex-col justify-between px-6 pt-28 pb-10 overflow-y-auto transition-[opacity,visibility] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
          {navLinks.map((link, idx) => {
            const isActive = location.pathname === link.path;
            return (
              <div key={link.path} className="overflow-hidden border-b border-white/10">
                <Link
                  to={link.path}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ transitionDelay: isMobileMenuOpen ? `${75 + idx * 45}ms` : "0ms" }}
                  className={`flex items-center justify-between py-4 text-xl font-serif transition-[transform,opacity,color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                  } ${
                    isActive ? "text-[var(--color-primary)] font-bold" : "text-[#f6f1ea] hover:text-[var(--color-primary)]"
                  }`}
                >
                  <span>{link.name}</span>
                  <ArrowUpRight weight="light" className="w-5 h-5 text-[var(--color-primary)]" />
                </Link>
              </div>
            );
          })}

          <div
            style={{ transitionDelay: isMobileMenuOpen ? "320ms" : "0ms" }}
            className={`pt-4 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {user ? (
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between text-xs text-[#b2a290]">
                  <span className="font-semibold text-white uppercase tracking-wider">{profile?.full_name || "My Account"}</span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">
                    Active
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/account?tab=orders"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="py-2.5 px-4 rounded-full bg-white/[0.04] ring-1 ring-white/10 text-xs uppercase tracking-wider text-[#e4dcd1] text-center"
                  >
                    My Orders
                  </Link>
                  <Link
                    to="/account?tab=profile"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="py-2.5 px-4 rounded-full bg-white/[0.04] ring-1 ring-white/10 text-xs uppercase tracking-wider text-[#e4dcd1] text-center"
                  >
                    Account Info
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="w-full py-2.5 text-xs uppercase tracking-wider text-red-400 hover:text-red-300"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                to="/account/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex items-center justify-between w-full rounded-full bg-gold-gradient text-black font-bold uppercase text-xs tracking-widest pl-6 pr-2 py-2.5 mt-2"
              >
                <span>Sign In / Register</span>
                <span className="w-8 h-8 rounded-full bg-black/15 flex items-center justify-center">
                  <ArrowUpRight weight="light" className="w-4 h-4 text-black" />
                </span>
              </Link>
            )}
          </div>
        </nav>

        <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs text-[#b2a290]">
          <a
            href="https://www.instagram.com/himroots.wellness/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#e4dcd1] hover:text-[var(--color-primary)] py-1"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>@himroots.wellness</span>
          </a>
          <span className="text-[11px] uppercase tracking-widest text-[var(--color-muted-foreground)]">12,000+ Ft</span>
        </div>
      </div>
    </>
  );
}
