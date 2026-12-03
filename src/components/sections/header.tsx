"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Search,
  User,
  ShoppingBag,
  MessageCircle,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import { useState, useEffect, useMemo, useRef } from "react";

import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart-provider";
import { RazorpayCheckoutButton } from "@/components/razorpay-checkout-button";
import { homepageCopy } from "@/lib/homepage-copy";
import { formatINR, products } from "@/lib/products";
import { site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [query, setQuery] = useState("");
  const cartBtnRef = useRef<HTMLButtonElement>(null);

  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    clearCart,
    totalItems,
    subtotal,
    getProduct,
    whatsappCheckoutUrl,
  } = useCart();

  // Smooth transparent-to-ivory transition on scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Small scale response on cart icon when items are added
  useEffect(() => {
    if (totalItems === 0) return;
    cartBtnRef.current?.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.22)" },
        { transform: "scale(1)" },
      ],
      { duration: 300, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    );
  }, [totalItems]);

  // Lock body scroll when any overlay/drawer is open
  useEffect(() => {
    const anyOpen = menuOpen || searchOpen || accountOpen || isCartOpen;
    document.body.style.overflow = anyOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, searchOpen, accountOpen, isCartOpen]);

  // Close overlays on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
        setAccountOpen(false);
        setIsCartOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setIsCartOpen]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.ingredients.toLowerCase().includes(q),
    );
  }, [query]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#101114]/10 shadow-xs"
            : "bg-[#F5F0E8]/90 backdrop-blur-xs border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-[72px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Left: Logo with generous spacing */}
          <Link
            href="/"
            aria-label={`${site.name} home`}
            className="flex items-center gap-2 transition-opacity hover:opacity-80 shrink-0 pr-2"
          >
            <Image
              src="/images/wordmark.png"
              alt={site.name}
              width={472}
              height={130}
              className="h-6 w-auto sm:h-7 object-contain brightness-0"
              priority
            />
          </Link>

          {/* Center: Primary Navigation with subtle underline animation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center justify-center gap-7 text-sm font-medium tracking-wide"
          >
            {homepageCopy.navigation.links.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap py-1.5 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:bg-[#183A63] after:transition-transform after:duration-300 ${
                    active
                      ? "text-[#183A63] after:scale-x-100"
                      : "text-[#101114]/80 hover:text-[#183A63] after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Search, Account, Cart & Shop Now CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              aria-label="Search products"
              onClick={() => setSearchOpen(true)}
              className="hidden md:flex h-10 w-10 items-center justify-center rounded-full text-[#101114]/80 hover:text-[#183A63] hover:bg-[#183A63]/8 transition-colors cursor-pointer"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <button
              type="button"
              aria-label="Account and orders"
              onClick={() => setAccountOpen(true)}
              className="hidden md:flex h-10 w-10 items-center justify-center rounded-full text-[#101114]/80 hover:text-[#183A63] hover:bg-[#183A63]/8 transition-colors cursor-pointer"
            >
              <User className="h-[18px] w-[18px]" />
            </button>

            <button
              ref={cartBtnRef}
              type="button"
              aria-label={`Open cart (${totalItems} items)`}
              onClick={() => setIsCartOpen(true)}
              className="relative flex h-11 w-11 md:h-10 md:w-10 items-center justify-center rounded-full text-[#101114] hover:text-[#183A63] hover:bg-[#183A63]/8 transition-colors duration-200 cursor-pointer"
            >
              <ShoppingBag className="h-5 w-5 md:h-[18px] md:w-[18px]" />
              {totalItems > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#183A63] px-1 text-[10px] font-semibold text-white">
                  {totalItems}
                </span>
              )}
            </button>

            <Button
              asChild
              variant="navy"
              size="sm"
              className="hidden sm:inline-flex ml-1 px-5"
            >
              <Link href={homepageCopy.navigation.cta.href}>
                {homepageCopy.navigation.cta.label}
              </Link>
            </Button>

            {/* Mobile Menu Drawer Trigger */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#101114]/20 text-[#101114] hover:bg-[#101114]/5 active:scale-95 lg:hidden cursor-pointer"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#101114] text-[#F5F0E8] lg:hidden overflow-y-auto animate-hero-text"
        >
          <div className="flex h-16 items-center justify-between border-b border-white/10 px-5 shrink-0">
            <Link href="/" onClick={() => setMenuOpen(false)}>
              <Image
                src="/images/wordmark.png"
                alt={site.name}
                width={472}
                height={130}
                className="h-6 w-auto object-contain"
              />
            </Link>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Search products"
                onClick={() => {
                  setMenuOpen(false);
                  setSearchOpen(true);
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full text-[#DCE7F2] hover:bg-white/10 cursor-pointer"
              >
                <Search className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE7F2]/30 text-[#DCE7F2] hover:bg-[#DCE7F2]/10 active:scale-95 cursor-pointer"
                onClick={() => setMenuOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 px-5 py-6 space-y-6">
            <nav aria-label="Mobile primary" className="flex flex-col gap-1">
              {homepageCopy.navigation.links.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`font-display text-2xl font-semibold tracking-tight py-2 transition-colors flex items-center justify-between ${
                      active
                        ? "text-[#DCE7F2]"
                        : "text-[#F5F0E8] hover:text-[#DCE7F2]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 opacity-50" />
                  </Link>
                );
              })}
            </nav>

            {/* Prominent Product Discovery */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#DCE7F2]">
                  Discover Chocolate Jars
                </p>
                <Link
                  href="/shop"
                  onClick={() => setMenuOpen(false)}
                  className="text-xs font-medium text-[#DCE7F2] hover:underline"
                >
                  View all
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                {products.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] p-2.5 transition-colors"
                  >
                    <div className="h-11 w-11 rounded-lg bg-[#F5F0E8] p-1 shrink-0 flex items-center justify-center">
                      <Image
                        src={p.image}
                        alt={p.name}
                        width={44}
                        height={44}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-sm font-semibold text-[#F5F0E8] truncate">
                        {p.name}
                      </p>
                      <p className="text-xs text-[#DCE7F2]/80">
                        {formatINR(p.price)} · {p.weight}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#DCE7F2]/60 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 px-5 py-5 flex flex-col gap-3 shrink-0 bg-[#101114]">
            <Button asChild variant="navyOnDark" size="lg" className="w-full font-medium">
              <a
                href={site.catalogUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Support &amp; Orders</span>
              </a>
            </Button>
            <div className="flex items-center justify-between text-xs text-[#F5F0E8]/70 px-1">
              <Link
                href="/faq"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-1.5 hover:text-[#DCE7F2] transition-colors"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span>FAQs</span>
              </Link>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#DCE7F2] transition-colors"
              >
                Customer Support
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search D'nest"
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#101114]/70 backdrop-blur-xs p-4 pt-16 sm:pt-24"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-[#FFFFFF] text-[#101114] shadow-2xl border border-[#101114]/10 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[#101114]/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-[#183A63] shrink-0" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Peanut, Gulkand, Mix Fruit..."
                className="w-full bg-transparent text-sm sm:text-base text-[#101114] placeholder:text-[#101114]/45 focus:outline-none"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#101114]/60 hover:bg-[#F5F0E8] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4 space-y-2">
              {filteredProducts.length === 0 ? (
                <p className="py-6 text-center text-sm text-[#542D29]">
                  No chocolate jars matched &ldquo;{query}&rdquo;. Try Peanut, Gulkand, or Mix Fruit.
                </p>
              ) : (
                filteredProducts.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-3.5 rounded-xl p-2.5 hover:bg-[#F5F0E8] transition-colors"
                  >
                    <div className="h-12 w-12 rounded-lg bg-[#F5F0E8] p-1.5 shrink-0 flex items-center justify-center">
                      <Image
                        src={p.image}
                        alt={p.name}
                        width={48}
                        height={48}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-sm font-semibold text-[#101114]">
                        {p.name}
                      </p>
                      <p className="text-xs text-[#542D29] truncate">{p.tagline}</p>
                    </div>
                    <span className="font-price text-sm font-semibold text-[#183A63] shrink-0">
                      {formatINR(p.price)}
                    </span>
                  </Link>
                ))
              )}

              <div className="border-t border-[#101114]/10 pt-3 mt-3 flex flex-wrap gap-2">
                <Link
                  href="/gifting"
                  onClick={() => setSearchOpen(false)}
                  className="rounded-full bg-[#DCE7F2]/60 px-3 py-1.5 text-xs font-medium text-[#183A63] hover:bg-[#DCE7F2]"
                >
                  Occasion Gifting
                </Link>
                <Link
                  href="/bulk-orders"
                  onClick={() => setSearchOpen(false)}
                  className="rounded-full bg-[#DCE7F2]/60 px-3 py-1.5 text-xs font-medium text-[#183A63] hover:bg-[#DCE7F2]"
                >
                  Bulk &amp; Corporate Orders
                </Link>
                <Link
                  href="/faq"
                  onClick={() => setSearchOpen(false)}
                  className="rounded-full bg-[#F5F0E8] px-3 py-1.5 text-xs font-medium text-[#542D29] hover:bg-[#ECE4D8]"
                >
                  FAQs
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Account & Order Concierge Modal */}
      {accountOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Account and orders"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101114]/70 backdrop-blur-xs p-4"
          onClick={() => setAccountOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#FFFFFF] text-[#101114] shadow-2xl border border-[#101114]/10 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#101114]">
                  Orders &amp; Concierge
                </h2>
                <p className="mt-1 text-sm text-[#542D29]">
                  No passwords needed — D&apos;nest orders are managed personally on WhatsApp.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close account dialog"
                onClick={() => setAccountOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#101114]/60 hover:bg-[#F5F0E8] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              <Button asChild variant="navy" className="w-full">
                <a
                  href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
                    "Hi D'nest! I'd like to check my order status or place a repeat order.",
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Track or Repeat Order on WhatsApp</span>
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full"
                onClick={() => setAccountOpen(false)}
              >
                <Link href="/contact">Customer Support &amp; Enquiries</Link>
              </Button>
              <Button
                asChild
                variant="outlineCocoa"
                className="w-full"
                onClick={() => setAccountOpen(false)}
              >
                <Link href="/shipping-policy">Shipping &amp; Dispatch Details</Link>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Cart Drawer */}
      {isCartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
          className="fixed inset-0 z-50 flex justify-end bg-[#101114]/65 backdrop-blur-xs"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-[#FFFFFF] text-[#101114] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#101114]/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#183A63]" />
                <h2 className="font-display text-lg font-semibold">
                  Your Cart ({totalItems})
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close cart"
                onClick={() => setIsCartOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#101114]/70 hover:bg-[#F5F0E8] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-10">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#DCE7F2]/60 text-[#183A63] mb-4">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="font-display text-lg font-semibold text-[#101114]">
                    Your jar cart is empty
                  </p>
                  <p className="mt-1.5 text-sm text-[#542D29] max-w-[28ch]">
                    Explore our 500g handcrafted chocolate jars and add your favourites.
                  </p>
                  <Button
                    asChild
                    variant="navy"
                    className="mt-6"
                    onClick={() => setIsCartOpen(false)}
                  >
                    <Link href="/shop">Browse All Chocolates</Link>
                  </Button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => {
                    const product = getProduct(item.slug);
                    if (!product) return null;
                    return (
                      <li
                        key={item.slug}
                        className="flex items-center gap-3.5 rounded-xl border border-[#101114]/10 bg-[#F5F0E8]/60 p-3"
                      >
                        <div className="h-16 w-16 rounded-lg bg-[#FFFFFF] p-1.5 shrink-0 flex items-center justify-center">
                          <Image
                            src={product.image}
                            alt={product.name}
                            width={64}
                            height={64}
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={() => setIsCartOpen(false)}
                            className="font-display text-sm font-semibold text-[#101114] hover:text-[#183A63] block truncate"
                          >
                            {product.name}
                          </Link>
                          <p className="text-xs text-[#542D29]">
                            {formatINR(product.price)} · {product.weight}
                          </p>
                          <div className="mt-2 flex items-center gap-2">
                            <button
                              type="button"
                              aria-label={`Decrease ${product.name} quantity`}
                              onClick={() =>
                                updateQuantity(item.slug, item.quantity - 1)
                              }
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#101114]/15 bg-white text-[#101114] hover:bg-[#DCE7F2]/50 cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="font-price text-sm font-semibold w-5 text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase ${product.name} quantity`}
                              onClick={() =>
                                updateQuantity(item.slug, item.quantity + 1)
                              }
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#101114]/15 bg-white text-[#101114] hover:bg-[#DCE7F2]/50 cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                        <div className="flex flex-col items-end justify-between self-stretch">
                          <button
                            type="button"
                            aria-label={`Remove ${product.name}`}
                            onClick={() => removeItem(item.slug)}
                            className="text-[#542D29]/60 hover:text-[#542D29] p-1 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                          <span className="font-price text-sm font-semibold text-[#101114]">
                            {formatINR(product.price * item.quantity)}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#101114]/10 bg-[#F5F0E8] p-5 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#542D29]">Subtotal</span>
                  <span className="font-price text-lg font-semibold text-[#101114]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="text-xs text-[#542D29]/80">
                  Pay securely online with UPI, Cards, or Net Banking, or confirm directly on WhatsApp.
                </p>
                <RazorpayCheckoutButton
                  amountInRupees={subtotal}
                  description={`D'nest Chocolates (${totalItems} ${totalItems === 1 ? "jar" : "jars"})`}
                  label={`Pay ${formatINR(subtotal)} Online`}
                  onSuccess={() => clearCart()}
                />
                <Button asChild variant="outline" size="lg" className="w-full">
                  <a
                    href={whatsappCheckoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Order on WhatsApp</span>
                  </a>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
