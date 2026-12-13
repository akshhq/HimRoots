import { useState, useEffect, useMemo, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import { addressService } from "@/services/addressService";
import { userOrderService, type UserOrderWithItems } from "@/services/userOrderService";
import type { AddressRow, AddressInsert } from "@/types/database.types";
import { Button } from "@/components/ui/Button";
import { BezelCard } from "@/components/ui/BezelCard";
import {
  DashboardSkeleton,
  OrdersListSkeleton,
  AddressesGridSkeleton,
} from "@/components/ui/Skeleton";
import { SEO } from "@/components/common/SEO";
import {
  User as UserIcon,
  Package,
  MapPin,
  ShoppingBag,
  SignOut as LogOut,
  Plus,
  Trash as Trash2,
  PencilSimple as Edit2,
  CheckCircle as CheckCircle2,
  WarningCircle as AlertCircle,
  FileText,
  X,
  Sparkle as Sparkles,
} from "@phosphor-icons/react";

export default function Account() {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const tabFromUrl = searchParams.get("tab") as "orders" | "addresses" | "profile" | "cart" | null;
  const [selectedTab, setSelectedTab] = useState<"orders" | "addresses" | "profile" | "cart" | null>(null);

  const { user, profile, signOut, updateProfile, isLoading: authLoading } = useAuthStore();
  const { items: cartItems, getTotals } = useCartStore();
  const { subtotal } = getTotals();

  // Active tab state: user's clicked tab takes precedence, followed by URL param, defaulting to 'orders'
  const activeTab = selectedTab || (tabFromUrl && ["orders", "addresses", "profile", "cart"].includes(tabFromUrl) ? tabFromUrl : "orders");
  const setActiveTab = (tab: "orders" | "addresses" | "profile" | "cart") => {
    setSelectedTab(tab);
  };

  // Orders state
  const [orders, setOrders] = useState<UserOrderWithItems[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [selectedReceiptOrder, setSelectedReceiptOrder] = useState<UserOrderWithItems | null>(null);

  // Addresses state
  const [addresses, setAddresses] = useState<AddressRow[]>([]);
  const [loadingAddresses, setLoadingAddresses] = useState(true);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState<AddressRow | null>(null);
  const [addressForm, setAddressForm] = useState<Omit<AddressInsert, "user_id">>({
    label: "Home",
    name: "",
    phone: "",
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
    is_default: false,
  });

  // Profile form state: local user edits override profile from store
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [editedName, setEditedName] = useState<string | null>(null);
  const [editedPhone, setEditedPhone] = useState<string | null>(null);
  const profileName = editedName ?? (profile?.full_name || user?.user_metadata?.full_name || "");
  const profilePhone = editedPhone ?? (profile?.phone || user?.user_metadata?.phone || "");
  const [profileStatus, setProfileStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);

  // Load user data
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/account/login?redirect=/account");
      return;
    }

    if (user) {
      // Load orders
      userOrderService
        .fetchUserOrders(user.id, user.email)
        .then((data) => setOrders(data))
        .finally(() => setLoadingOrders(false));

      // Load addresses
      addressService
        .fetchUserAddresses(user.id)
        .then((data) => setAddresses(data))
        .finally(() => setLoadingAddresses(false));
    }
  }, [user, authLoading, navigate]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileStatus(null);

    const res = await updateProfile({
      full_name: profileName.trim(),
      phone: profilePhone.trim(),
    });

    setSavingProfile(false);
    if (res.error) {
      setProfileStatus({ type: "error", message: res.error });
    } else {
      setEditedName(null);
      setEditedPhone(null);
      setProfileStatus({ type: "success", message: "Profile updated successfully." });
      setTimeout(() => setProfileStatus(null), 3000);
    }
  };

  const handleOpenAddressModal = (addressToEdit?: AddressRow) => {
    if (addressToEdit) {
      setEditingAddress(addressToEdit);
      setAddressForm({
        label: addressToEdit.label,
        name: addressToEdit.name,
        phone: addressToEdit.phone,
        address_line1: addressToEdit.address_line1,
        address_line2: addressToEdit.address_line2 || "",
        city: addressToEdit.city,
        state: addressToEdit.state,
        pincode: addressToEdit.pincode,
        country: addressToEdit.country,
        is_default: addressToEdit.is_default,
      });
    } else {
      setEditingAddress(null);
      setAddressForm({
        label: "Home",
        name: profile?.full_name || "",
        phone: profile?.phone || "",
        address_line1: "",
        address_line2: "",
        city: "",
        state: "",
        pincode: "",
        country: "India",
        is_default: addresses.length === 0,
      });
    }
    setShowAddressModal(true);
  };

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (editingAddress) {
      const res = await addressService.updateUserAddress(editingAddress.id, addressForm);
      if (res.data) {
        setAddresses((prev) =>
          prev.map((a) => (a.id === editingAddress.id ? res.data! : addressForm.is_default ? { ...a, is_default: false } : a))
        );
        setShowAddressModal(false);
      }
    } else {
      const res = await addressService.createUserAddress({
        ...addressForm,
        user_id: user.id,
      });
      if (res.data) {
        setAddresses((prev) => [
          res.data!,
          ...(addressForm.is_default ? prev.map((a) => ({ ...a, is_default: false })) : prev),
        ]);
        setShowAddressModal(false);
      }
    }
  };

  const handleDeleteAddress = async (addressId: string) => {
    const res = await addressService.deleteUserAddress(addressId);
    if (res.success) {
      setAddresses((prev) => prev.filter((a) => a.id !== addressId));
      setConfirmDeleteId(null);
    }
  };

  const addressDialogRef = useRef<HTMLDivElement>(null);
  const receiptDialogRef = useRef<HTMLDivElement>(null);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const isDialogOpen = showAddressModal || Boolean(selectedReceiptOrder);
    if (isDialogOpen) {
      lastFocusedElementRef.current = document.activeElement as HTMLElement | null;
      if (showAddressModal) {
        addressDialogRef.current?.focus();
      } else if (selectedReceiptOrder) {
        receiptDialogRef.current?.focus();
      }
    } else if (lastFocusedElementRef.current) {
      lastFocusedElementRef.current.focus();
      lastFocusedElementRef.current = null;
    }
  }, [showAddressModal, selectedReceiptOrder]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowAddressModal(false);
        setSelectedReceiptOrder(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSetDefaultAddress = async (addressId: string) => {
    if (!user) return;
    const res = await addressService.setDefaultAddress(addressId, user.id);
    if (res.success) {
      setAddresses((prev) =>
        prev.map((a) => ({
          ...a,
          is_default: a.id === addressId,
        }))
      );
    }
  };

  if (authLoading || !user) {
    return (
      <div className="ui-technical bg-[var(--color-background)] min-h-[100dvh]">
        <DashboardSkeleton />
      </div>
    );
  }

  const memberSince = user.created_at
    ? new Date(user.created_at).toLocaleDateString("en-IN", { month: "short", year: "numeric" })
    : "Recent";

  return (
    <>
      <SEO
        title="My Account | Himroots Wellness"
        description="Manage your Himroots customer profile, saved delivery addresses, order history, and synced shopping cart."
        canonical="/account"
        noindex={true}
      />

      <div className="ui-technical py-12 sm:py-16 md:py-20 bg-[var(--color-background)] min-h-[100dvh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          
          {/* Header Banner */}
          <BezelCard variant="gold" className="mb-8">
            <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#1a1a1a] to-black border border-[var(--color-border-gold)] flex items-center justify-center text-[var(--color-primary)] font-serif text-2xl sm:text-3xl font-bold shadow-lg">
                {(profile?.full_name || user.email || "H").charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    {profile?.full_name || "Himroots Patron"}
                  </h1>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
                    Verified
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#c7baa9] mt-0.5">{user.email}</p>
                <p className="text-[11px] text-[#b2a290] mt-1">
                  Patron since {memberSince} • Encrypted Supabase Profile
                </p>
              </div>
            </div>

            {/* Quick Action / Sign Out */}
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleSignOut}
                className="text-xs uppercase tracking-wider text-gray-300 hover:text-white rounded-full"
              >
                <LogOut className="w-3.5 h-3.5 mr-1.5" /> Sign Out
              </Button>
            </div>
            </div>
          </BezelCard>

          {/* Hairline Divided Metrics Strip (Visual Density Dashboard Hardening — Anti-Card Overuse) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] mb-10">
            <button
              type="button"
              onClick={() => setActiveTab("orders")}
              className="py-5 sm:px-6 first:sm:pl-0 text-left hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center justify-between text-xs text-[#b2a290] uppercase tracking-wider mb-1">
                <span>Orders</span>
                <Package className="w-4 h-4 text-[var(--color-primary)]" aria-hidden="true" />
              </div>
              <div className="text-2xl font-mono font-bold text-white tabular-nums">
                {orders.length}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("addresses")}
              className="py-5 sm:px-6 text-left hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center justify-between text-xs text-[#b2a290] uppercase tracking-wider mb-1">
                <span>Addresses</span>
                <MapPin className="w-4 h-4 text-[var(--color-primary)]" aria-hidden="true" />
              </div>
              <div className="text-2xl font-mono font-bold text-white tabular-nums">
                {addresses.length}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("cart")}
              className="py-5 sm:px-6 last:sm:pr-0 text-left hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center justify-between text-xs text-[#b2a290] uppercase tracking-wider mb-1">
                <span>Cart Items</span>
                <ShoppingBag className="w-4 h-4 text-[var(--color-primary)]" aria-hidden="true" />
              </div>
              <div className="text-2xl font-mono font-bold text-[var(--color-primary)] tabular-nums">
                {cartItems.reduce((acc, i) => acc + i.quantity, 0)}
              </div>
            </button>
          </div>

          {/* Dashboard Navigation Tabs */}
          <div role="tablist" aria-label="Account sections" className="flex items-center border-b border-[var(--color-border)] mb-8 overflow-x-auto">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "orders"}
              onClick={() => setActiveTab("orders")}
              className={`flex items-center gap-2 py-3 px-4 sm:px-6 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 transition-colors shrink-0 ${
                activeTab === "orders"
                  ? "border-[var(--color-primary)] text-[var(--color-primary)]"
                  : "border-transparent text-[#b2a290] hover:text-white"
              }`}
            >
              <Package className="w-4 h-4" aria-hidden="true" /> Order History ({orders.length})
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "addresses"}
              onClick={() => setActiveTab("addresses")}
              className={`flex items-center gap-2 py-3 px-4 sm:px-6 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 transition-colors shrink-0 ${
                activeTab === "addresses"
                  ? "border-[var(--color-primary)] text-[var(--color-primary)]"
                  : "border-transparent text-[#b2a290] hover:text-white"
              }`}
            >
              <MapPin className="w-4 h-4" aria-hidden="true" /> Saved Addresses ({addresses.length})
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "profile"}
              onClick={() => setActiveTab("profile")}
              className={`flex items-center gap-2 py-3 px-4 sm:px-6 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 transition-colors shrink-0 ${
                activeTab === "profile"
                  ? "border-[var(--color-primary)] text-[var(--color-primary)]"
                  : "border-transparent text-[#b2a290] hover:text-white"
              }`}
            >
              <UserIcon className="w-4 h-4" aria-hidden="true" /> Account Info
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "cart"}
              onClick={() => setActiveTab("cart")}
              className={`flex items-center gap-2 py-3 px-4 sm:px-6 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 transition-colors shrink-0 ${
                activeTab === "cart"
                  ? "border-[var(--color-primary)] text-[var(--color-primary)]"
                  : "border-transparent text-[#b2a290] hover:text-white"
              }`}
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" /> Synced Cart
            </button>
          </div>

          {/* TAB 1: ORDER HISTORY */}
          {activeTab === "orders" && (
            <div className="space-y-6">
              {loadingOrders ? (
                <OrdersListSkeleton />
              ) : orders.length === 0 ? (
                <div className="bg-[#0a0a0a] border border-[var(--color-border)] rounded-2xl p-8 sm:p-12 text-center max-w-lg mx-auto">
                  <div className="w-14 h-14 rounded-full bg-[var(--color-secondary)] text-[var(--color-primary)] mx-auto flex items-center justify-center mb-4">
                    <Package className="w-7 h-7" />
                  </div>
                  <h2 className="font-serif text-lg font-bold text-white mb-2">No Orders Placed Yet</h2>
                  <p className="text-xs sm:text-sm text-[#b2a290] mb-6">
                    Your wild-harvested Himalayan wellness journey begins here. Experience authentic sea buckthorn pulp and berry oils.
                  </p>
                  <Button asChild className="bg-gold-gradient text-black font-bold uppercase tracking-wider text-xs">
                    <Link to="/shop">Explore Catalog</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => {
                    const orderDate = new Date(order.created_at).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    });

                    return (
                      <div
                        key={order.id}
                        className="bg-[#0a0a0a] border border-[var(--color-border)] hover:border-[var(--color-border-gold)] rounded-2xl p-5 sm:p-6 transition-all shadow-lg"
                      >
                        {/* Top bar: Order No, Date, Status */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--color-border)]/60">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-serif font-bold text-white text-sm sm:text-base">
                                {order.order_number}
                              </span>
                              <span className="text-xs text-[#b2a290]">• {orderDate}</span>
                            </div>
                            <p className="text-[11px] text-[#b2a290] mt-0.5">
                              Shipping to {order.city}, {order.state}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            {/* Payment Status Pill */}
                            <span
                              className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                                order.payment_status === "paid"
                                  ? "bg-emerald-950/60 text-emerald-400 border border-emerald-500/40"
                                  : order.payment_status === "failed"
                                  ? "bg-red-950/60 text-red-400 border border-red-500/40"
                                  : "bg-amber-950/60 text-amber-400 border border-amber-500/40"
                              }`}
                            >
                              Payment: {order.payment_status}
                            </span>

                            {/* Order Fulfillment Status */}
                            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary-light)] border border-[var(--color-primary)]/30">
                              Status: {order.order_status}
                            </span>
                          </div>
                        </div>

                        {/* Line Items Preview */}
                        <div className="py-4 space-y-3">
                          {order.order_items && order.order_items.length > 0 ? (
                            order.order_items.map((item) => (
                              <div key={item.id} className="flex items-center justify-between text-xs sm:text-sm">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-lg bg-black border border-[var(--color-border)] flex items-center justify-center text-[var(--color-primary)] shrink-0">
                                    <Sparkles className="w-4 h-4" />
                                  </div>
                                  <div>
                                    <span className="text-white font-medium">{item.product_name}</span>
                                    <span className="text-gray-400 ml-2">x {item.quantity}</span>
                                  </div>
                                </div>
                                <span className="text-gray-300 font-semibold tabular-nums">
                                  ₹{Number(item.subtotal).toLocaleString("en-IN")}
                                </span>
                              </div>
                            ))
                          ) : (
                            <p className="text-xs text-[#b2a290]">Item details secured on transaction record.</p>
                          )}
                        </div>

                        {/* Bottom Total & Receipt Action */}
                        <div className="flex items-center justify-between pt-4 border-t border-[var(--color-border)]/60 text-xs sm:text-sm">
                          <div className="flex items-baseline gap-2">
                            <span className="text-[#b2a290]">Total Paid:</span>
                            <span className="font-bold text-[var(--color-primary)] text-base sm:text-lg tabular-nums">
                              ₹{Number(order.total).toLocaleString("en-IN")}
                            </span>
                          </div>

                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedReceiptOrder(order)}
                            className="text-xs uppercase tracking-wider border-[var(--color-border-gold)] text-gray-300 hover:text-white"
                          >
                            <FileText className="w-3.5 h-3.5 mr-1 text-[var(--color-primary)]" />
                            View Receipt
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: SAVED ADDRESSES */}
          {activeTab === "addresses" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-lg font-bold text-white">Delivery Destinations</h2>
                  <p className="text-xs text-[#b2a290]">
                    Saved shipping destinations used for quick 1-click checkout.
                  </p>
                </div>
                <Button
                  onClick={() => handleOpenAddressModal()}
                  className="bg-gold-gradient text-black font-bold uppercase tracking-wider text-xs"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" /> Add Address
                </Button>
              </div>

              {loadingAddresses ? (
                <AddressesGridSkeleton />
              ) : addresses.length === 0 ? (
                <div className="bg-[#0a0a0a] border border-[var(--color-border)] rounded-2xl p-8 sm:p-12 text-center max-w-lg mx-auto">
                  <MapPin className="w-10 h-10 text-[var(--color-primary)] mx-auto mb-3 opacity-80" />
                  <h3 className="font-serif text-base font-bold text-white mb-2">No Saved Addresses</h3>
                  <p className="text-xs text-[#b2a290] mb-6">
                    Add your home or office address to expedite your orders and delivery coordination.
                  </p>
                  <Button
                    onClick={() => handleOpenAddressModal()}
                    className="bg-gold-gradient text-black font-bold uppercase tracking-wider text-xs"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" /> Add First Address
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((address) => (
                    <div
                      key={address.id}
                      className={`bg-[#0a0a0a] border rounded-2xl p-5 sm:p-6 relative transition-all shadow-md ${
                        address.is_default
                          ? "border-[var(--color-primary)] shadow-[var(--color-primary)]/10"
                          : "border-[var(--color-border)] hover:border-gray-600"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--color-secondary)] text-[var(--color-primary)] border border-[var(--color-border-gold)]">
                            {address.label}
                          </span>
                          {address.is_default && (
                            <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-500/40">
                              DEFAULT
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleOpenAddressModal(address)}
                            className="w-9 h-9 flex items-center justify-center text-[#b2a290] hover:text-white rounded-lg hover:bg-white/5"
                            aria-label={`Edit ${address.label} address`}
                          >
                            <Edit2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                          {confirmDeleteId === address.id ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleDeleteAddress(address.id)}
                                className="px-2.5 py-1.5 text-[11px] font-bold uppercase bg-red-600 hover:bg-red-500 text-white rounded-lg"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2.5 py-1.5 text-[11px] font-semibold text-[#b2a290] hover:text-white rounded-lg border border-[var(--color-border)]"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(address.id)}
                              className="w-9 h-9 flex items-center justify-center text-[#b2a290] hover:text-red-400 rounded-lg hover:bg-red-950/20"
                              aria-label={`Delete ${address.label} address`}
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>

                      <h3 className="text-sm font-bold text-white mb-1">{address.name}</h3>
                      <p className="text-xs text-[#b2a290] mb-2 tabular-nums">{address.phone}</p>
                      
                      <div className="text-xs text-gray-300 leading-relaxed mb-4">
                        <p>{address.address_line1}</p>
                        {address.address_line2 && <p>{address.address_line2}</p>}
                        <p>
                          {address.city}, {address.state} - {address.pincode}
                        </p>
                        <p>{address.country}</p>
                      </div>

                      {!address.is_default && (
                        <button
                          onClick={() => handleSetDefaultAddress(address.id)}
                          className="text-[11px] text-[var(--color-primary)] hover:underline uppercase tracking-wider font-semibold"
                        >
                          Set as Default Address
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: ACCOUNT & PROFILE INFO */}
          {activeTab === "profile" && (
            <div className="max-w-2xl bg-[#0a0a0a] border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 shadow-xl">
              <h2 className="font-serif text-lg font-bold text-white mb-1">Personal Profile Details</h2>
              <p className="text-xs text-[#b2a290] mb-6">
                Update your contact information linked to your orders and invoices.
              </p>

              {profileStatus && (
                <div
                  role={profileStatus.type === "error" ? "alert" : "status"}
                  className={`mb-6 p-3.5 rounded-lg flex items-center gap-3 text-xs sm:text-sm ${
                    profileStatus.type === "success"
                      ? "bg-emerald-950/40 border border-emerald-500/50 text-emerald-200"
                      : "bg-red-950/40 border border-red-500/50 text-red-200"
                  }`}
                >
                  {profileStatus.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0" aria-hidden="true" />
                  )}
                  <span>{profileStatus.message}</span>
                </div>
              )}

              <form onSubmit={handleSaveProfile} className="space-y-5">
                <div>
                  <label htmlFor="profile-full-name" className="block text-xs font-medium text-gray-300 mb-1.5 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    id="profile-full-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={profileName}
                    onChange={(e) => setEditedName(e.target.value)}
                    className="w-full bg-black border border-[var(--color-border)] focus:border-[var(--color-primary)] text-white text-sm px-4 py-2.5 rounded-lg focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="profile-phone" className="block text-xs font-medium text-gray-300 mb-1.5 uppercase tracking-wider">
                    Phone Number
                  </label>
                  <input
                    id="profile-phone"
                    type="tel"
                    autoComplete="tel"
                    value={profilePhone}
                    onChange={(e) => setEditedPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-black border border-[var(--color-border)] focus:border-[var(--color-primary)] text-white text-sm px-4 py-2.5 rounded-lg focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="profile-email" className="block text-xs font-medium text-[#b2a290] mb-1.5 uppercase tracking-wider">
                    Email Address (Account Identifier)
                  </label>
                  <input
                    id="profile-email"
                    type="email"
                    disabled
                    value={user.email || ""}
                    className="w-full bg-black/50 border border-[var(--color-border)] text-[#b2a290] text-sm px-4 py-2.5 rounded-lg cursor-not-allowed"
                  />
                  <span className="text-[11px] text-[#b2a290] mt-1 block">
                    Email address is securely authenticated with Supabase.
                  </span>
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    disabled={savingProfile}
                    className="bg-gold-gradient text-black font-bold uppercase tracking-wider text-xs shadow-md"
                  >
                    {savingProfile ? "Saving..." : "Save Profile Details"}
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 4: SYNCED CART */}
          {activeTab === "cart" && (
            <div className="max-w-3xl bg-[#0a0a0a] border border-[var(--color-border)] rounded-2xl p-6 sm:p-8 shadow-xl">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--color-border)]">
                <div>
                  <h2 className="font-serif text-lg font-bold text-white">Active Synced Cart</h2>
                  <p className="text-xs text-[#b2a290]">
                    This cart is synced to your Supabase account across all devices.
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#b2a290] block">Subtotal</span>
                  <span className="text-lg font-serif font-bold text-[var(--color-primary)] tabular-nums">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag className="w-10 h-10 text-gray-600 mx-auto mb-3" />
                  <p className="text-sm text-gray-400 mb-4">Your synced shopping cart is currently empty.</p>
                  <Button asChild className="bg-gold-gradient text-black text-xs font-bold uppercase tracking-wider">
                    <Link to="/shop">Shop Now</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 p-3 bg-black/60 border border-[var(--color-border)] rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.images?.[0] || "/images/himroots-harvest-berries.jpg"}
                          alt={item.name}
                          className="w-12 h-12 rounded-lg object-cover border border-[var(--color-border)]"
                        />
                        <div>
                          <h4 className="text-sm font-bold text-white">{item.name}</h4>
                          <span className="text-xs text-gray-400">
                            Qty: {item.quantity} • ₹{item.price.toLocaleString("en-IN")} each
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-white">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  ))}

                  <div className="pt-4 flex items-center justify-end gap-3">
                    <Button asChild variant="outline" size="sm">
                      <Link to="/cart">Modify Cart</Link>
                    </Button>
                    <Button asChild size="sm" className="bg-gold-gradient text-black font-bold uppercase tracking-wider">
                      <Link to="/checkout">Proceed to Checkout</Link>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* MODAL: ADD / EDIT ADDRESS */}
      {showAddressModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="address-modal-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            ref={addressDialogRef}
            tabIndex={-1}
            className="bg-[#0f0f0f] border border-[var(--color-border-gold)] rounded-2xl w-full max-w-lg p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setShowAddressModal(false)}
              aria-label="Close address dialog"
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-lg text-[#b2a290] hover:text-white hover:bg-white/5"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <h2 id="address-modal-title" className="font-serif text-xl font-bold text-white mb-2">
              {editingAddress ? "Edit Delivery Address" : "Add Delivery Address"}
            </h2>
            <p className="text-xs text-gray-400 mb-6">
              Saved destinations are encrypted and available across checkout sessions.
            </p>

            <form onSubmit={handleSaveAddress} className="space-y-4">
              <div className="grid grid-cols-3 gap-2 mb-2">
                {(["Home", "Office", "Other"] as const).map((label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setAddressForm((prev) => ({ ...prev, label }))}
                    className={`py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all ${
                      addressForm.label === label
                        ? "bg-[var(--color-primary)] text-black border-[var(--color-primary)]"
                        : "bg-black text-gray-400 border-[var(--color-border)] hover:border-gray-500"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="addr-name" className="block text-[11px] font-medium text-gray-300 mb-1 uppercase tracking-wider">
                    Recipient Name *
                  </label>
                  <input
                    id="addr-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={addressForm.name}
                    onChange={(e) => setAddressForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Full name"
                    className="w-full bg-black border border-[var(--color-border)] text-white text-xs px-3 py-2 rounded focus:outline-none focus:border-[var(--color-primary)]"
                  />
                </div>

                <div>
                  <label htmlFor="addr-phone" className="block text-[11px] font-medium text-gray-300 mb-1 uppercase tracking-wider">
                    Phone Number *
                  </label>
                  <input
                    id="addr-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={addressForm.phone}
                    onChange={(e) => setAddressForm((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="+91 98765 43210"
                    className="w-full bg-black border border-[var(--color-border)] text-white text-xs px-3 py-2 rounded focus:outline-none focus:border-[var(--color-primary)]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="addr-line1" className="block text-[11px] font-medium text-gray-300 mb-1 uppercase tracking-wider">
                  Street Address (Line 1) *
                </label>
                <input
                  id="addr-line1"
                  type="text"
                  required
                  autoComplete="address-line1"
                  value={addressForm.address_line1}
                  onChange={(e) => setAddressForm((prev) => ({ ...prev, address_line1: e.target.value }))}
                  placeholder="House/Flat No., Building, Street"
                  className="w-full bg-black border border-[var(--color-border)] text-white text-xs px-3 py-2 rounded focus:outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <div>
                <label htmlFor="addr-line2" className="block text-[11px] font-medium text-gray-300 mb-1 uppercase tracking-wider">
                  Landmark / Line 2 (Optional)
                </label>
                <input
                  id="addr-line2"
                  type="text"
                  autoComplete="address-line2"
                  value={addressForm.address_line2 || ""}
                  onChange={(e) => setAddressForm((prev) => ({ ...prev, address_line2: e.target.value }))}
                  placeholder="Near Mall Road, Opposite Post Office"
                  className="w-full bg-black border border-[var(--color-border)] text-white text-xs px-3 py-2 rounded focus:outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="addr-city" className="block text-[11px] font-medium text-gray-300 mb-1 uppercase tracking-wider">
                    City *
                  </label>
                  <input
                    id="addr-city"
                    type="text"
                    required
                    autoComplete="address-level2"
                    value={addressForm.city}
                    onChange={(e) => setAddressForm((prev) => ({ ...prev, city: e.target.value }))}
                    placeholder="Shimla"
                    className="w-full bg-black border border-[var(--color-border)] text-white text-xs px-3 py-2 rounded focus:outline-none focus:border-[var(--color-primary)]"
                  />
                </div>

                <div>
                  <label htmlFor="addr-state" className="block text-[11px] font-medium text-gray-300 mb-1 uppercase tracking-wider">
                    State *
                  </label>
                  <input
                    id="addr-state"
                    type="text"
                    required
                    autoComplete="address-level1"
                    value={addressForm.state}
                    onChange={(e) => setAddressForm((prev) => ({ ...prev, state: e.target.value }))}
                    placeholder="Himachal Pradesh"
                    className="w-full bg-black border border-[var(--color-border)] text-white text-xs px-3 py-2 rounded focus:outline-none focus:border-[var(--color-primary)]"
                  />
                </div>

                <div>
                  <label htmlFor="addr-pincode" className="block text-[11px] font-medium text-gray-300 mb-1 uppercase tracking-wider">
                    PIN Code *
                  </label>
                  <input
                    id="addr-pincode"
                    type="text"
                    required
                    autoComplete="postal-code"
                    value={addressForm.pincode}
                    onChange={(e) => setAddressForm((prev) => ({ ...prev, pincode: e.target.value }))}
                    placeholder="171001"
                    className="w-full bg-black border border-[var(--color-border)] text-white text-xs px-3 py-2 rounded focus:outline-none focus:border-[var(--color-primary)]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="is_default"
                  checked={addressForm.is_default}
                  onChange={(e) => setAddressForm((prev) => ({ ...prev, is_default: e.target.checked }))}
                  className="rounded border-[var(--color-border)] text-[var(--color-primary)] focus:ring-[var(--color-primary)]"
                />
                <label htmlFor="is_default" className="text-xs text-gray-300">
                  Set as default delivery address
                </label>
              </div>

              <div className="pt-4 flex items-center justify-end gap-2.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAddressModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  className="bg-gold-gradient text-black font-bold uppercase tracking-wider text-xs"
                >
                  {editingAddress ? "Save Changes" : "Save Address"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ORDER RECEIPT */}
      {selectedReceiptOrder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="receipt-modal-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            ref={receiptDialogRef}
            tabIndex={-1}
            className="bg-[#0f0f0f] border border-[var(--color-border-gold)] rounded-2xl w-full max-w-xl p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setSelectedReceiptOrder(null)}
              aria-label="Close receipt dialog"
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-lg text-[#b2a290] hover:text-white hover:bg-white/5"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="text-center pb-6 border-b border-[var(--color-border)]">
              <h2 id="receipt-modal-title" className="font-serif text-2xl font-bold text-[var(--color-primary)]">HIMROOTS</h2>
              <p className="text-[11px] uppercase tracking-widest text-gray-400 mt-0.5">
                High-Altitude Himalayan Botanicals
              </p>
              <div className="mt-3 inline-block px-3 py-1 rounded-full bg-black border border-[var(--color-border-gold)] text-xs text-gray-200">
                Receipt: {selectedReceiptOrder.order_number}
              </div>
            </div>

            <div className="py-4 space-y-4">
              <div className="grid grid-cols-2 text-xs gap-3">
                <div>
                  <span className="text-[#b2a290] uppercase tracking-wider block">Customer</span>
                  <span className="text-white font-medium">{selectedReceiptOrder.customer_name}</span>
                  <span className="text-[#c7baa9] block">{selectedReceiptOrder.email}</span>
                  <span className="text-[#c7baa9] block tabular-nums">{selectedReceiptOrder.phone}</span>
                </div>
                <div>
                  <span className="text-[#b2a290] uppercase tracking-wider block">Delivering To</span>
                  <span className="text-gray-300 block">{selectedReceiptOrder.shipping_address}</span>
                  <span className="text-gray-300 block">
                    {selectedReceiptOrder.city}, {selectedReceiptOrder.state} {selectedReceiptOrder.pincode}
                  </span>
                </div>
              </div>

              {/* Items Table */}
              <div className="border border-[var(--color-border)] rounded-xl overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-black/80 text-[#b2a290] uppercase tracking-wider">
                    <tr>
                      <th scope="col" className="py-2.5 px-3">Item</th>
                      <th scope="col" className="py-2.5 px-3 text-center">Qty</th>
                      <th scope="col" className="py-2.5 px-3 text-right">Price</th>
                      <th scope="col" className="py-2.5 px-3 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border)] text-gray-200 tabular-nums">
                    {selectedReceiptOrder.order_items?.map((item) => (
                      <tr key={item.id}>
                        <td className="py-2.5 px-3 font-medium text-white">{item.product_name}</td>
                        <td className="py-2.5 px-3 text-center">{item.quantity}</td>
                        <td className="py-2.5 px-3 text-right">₹{Number(item.price).toLocaleString("en-IN")}</td>
                        <td className="py-2.5 px-3 text-right font-semibold">
                          ₹{Number(item.subtotal).toLocaleString("en-IN")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Financial Totals */}
              <div className="space-y-1.5 text-xs text-gray-300 pt-2 border-t border-[var(--color-border)] tabular-nums">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{Number(selectedReceiptOrder.subtotal).toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  <span>
                    {Number(selectedReceiptOrder.shipping_fee) === 0 ? "FREE" : `₹${selectedReceiptOrder.shipping_fee}`}
                  </span>
                </div>
                {Number(selectedReceiptOrder.discount) > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount</span>
                    <span>-₹{selectedReceiptOrder.discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-[var(--color-border)]">
                  <span>Total Amount Paid</span>
                  <span className="text-[var(--color-primary)]">
                    ₹{Number(selectedReceiptOrder.total).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {selectedReceiptOrder.razorpay_payment_id && (
                <div className="bg-black/60 p-2.5 rounded text-[11px] text-gray-400 font-mono">
                  Razorpay Transaction Ref: {selectedReceiptOrder.razorpay_payment_id}
                </div>
              )}
            </div>

            <div className="pt-4 text-center">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.print()}
                className="text-xs uppercase tracking-wider"
              >
                Print / Save PDF
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
