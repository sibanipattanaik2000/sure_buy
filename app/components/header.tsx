"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Heart,
  ShoppingBag,
  UserRound,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import BrandLogo from "../admin/components/BrandLogo";

const NAV_ITEMS = [
  { href: "/buy", label: "Buy", hasDropdown: true },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blogs" },
  { href: "/wishlist", label: "Wishlist", isWishlist: true },
];

function isActiveRoute(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { wishlistCount } = useWishlist();
  const { cartCount } = useCart();
  const [buyOpen, setBuyOpen] = useState(false);
  const { user, loading: authLoading } = useAuth();
  const isAuthPage = [
    "/login",
    "/register",
    "/verify-user",
    "/reset-password",
  ].includes(pathname);
  const accountHref = authLoading ? "/account" : user ? "/account" : "/login";
  return (
    <>
      {/* ========== DESKTOP + MOBILE TOP HEADER ========== */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* LOGO */}
          <div className="flex min-w-0 items-center gap-1">
            {pathname !== "/" && (
              <button
                type="button"
                onClick={() => {
                  if (window.history.length > 1) {
                    router.back();
                  } else {
                    router.push("/");
                  }
                }}
                aria-label="Go back"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-50 active:scale-95 lg:hidden"
              >
                <ArrowLeft size={22} strokeWidth={2.2} />
              </button>
            )}
            <BrandLogo />
          </div>{" "}
          {/* DESKTOP CENTER NAV */}
          {!isAuthPage && (
            <nav className="hidden items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) => {
                const active = isActiveRoute(pathname, item.href);

                if (item.hasDropdown) {
                  return (
                    <div
                      key={item.href}
                      className="relative"
                      onMouseEnter={() => setBuyOpen(true)}
                      onMouseLeave={() => setBuyOpen(false)}
                    >
                      <Link
                        href={item.href}
                        className={`flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-bold transition-colors ${
                          active
                            ? "text-black"
                            : "text-black hover:text-gray-400"
                        }`}
                      >
                        {item.label}
                        <ChevronDown size={14} className="opacity-70" />
                      </Link>

                      {buyOpen && (
                        <div className="absolute left-0 top-full z-50 mt-1 w-44 overflow-hidden rounded-xl border border-gray-200 bg-white py-1.5 shadow-lg">
                          <Link
                            href="/buy"
                            className="block px-4 py-2.5 text-sm font-bold text-black transition-colors hover:bg-gray-100 hover:text-gray-500"
                          >
                            All Phones
                          </Link>

                          <Link
                            href="/buy?condition=LIKE_NEW"
                            className="block px-4 py-2.5 text-sm font-bold text-black transition-colors hover:bg-gray-100 hover:text-gray-500"
                          >
                            Like New
                          </Link>

                          <Link
                            href="/buy?condition=EXCELLENT"
                            className="block px-4 py-2.5 text-sm font-bold text-black transition-colors hover:bg-gray-100 hover:text-gray-500"
                          >
                            Excellent
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-bold transition-colors ${
                      active ? "text-black" : "text-black hover:text-gray-400"
                    }`}
                  >
                    {item.label}

                    {item.isWishlist && (
                      <Heart
                        size={15}
                        className={
                          wishlistCount > 0
                            ? "fill-red-500 text-red-500"
                            : "text-gray-400"
                        }
                      />
                    )}

                    {item.isWishlist && wishlistCount > 0 && (
                      <span className="ml-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold text-white">
                        {wishlistCount > 99 ? "99+" : wishlistCount}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          )}
          {/* RIGHT ICONS (Desktop + Mobile) */}
          {!isAuthPage && (
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Cart */}
              <Link
                href="/cart"
                aria-label={`Cart${cartCount > 0 ? `, ${cartCount} items` : ""}`}
                className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-50 hover:text-indigo-600"
              >
                <ShoppingBag size={20} strokeWidth={1.8} />
                {cartCount > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold text-white">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </Link>

              {/* Account */}
              <Link
                href={accountHref}
                aria-label="Account"
                className="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-50 hover:text-indigo-600"
              >
                <UserRound size={20} strokeWidth={1.8} />
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* ========== MOBILE BOTTOM TAB BAR ========== */}
      {!isAuthPage && (
        <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white lg:hidden">
          {" "}
          <div className="mx-auto flex h-16 max-w-lg items-center justify-around px-2">
            {/* Home */}
            <Link
              href="/"
              className={`flex flex-1 flex-col items-center justify-center gap-1 py-2 ${
                pathname === "/" ? "text-black" : "text-gray-500"
              }`}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              <span className="text-[10px] font-medium">Home</span>
            </Link>

            {/* Buy */}
            <Link
              href="/buy"
              className={`flex flex-1 flex-col items-center justify-center gap-1 py-2 ${
                pathname === "/buy" ? "text-black" : "text-gray-500"
              }`}
            >
              <ShoppingBag size={22} strokeWidth={1.8} />
              <span className="text-[10px] font-medium">Buy</span>
            </Link>

            {/* Wishlist */}

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className={`relative flex flex-1 flex-col items-center justify-center gap-1 py-2 ${
                pathname === "/wishlist" ? "text-black" : "text-gray-500"
              }`}
            >
              <div className="relative">
                <Heart
                  size={22}
                  strokeWidth={1.8}
                  className={
                    wishlistCount > 0 ? "fill-red-500 text-red-500" : ""
                  }
                />

                {wishlistCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-black px-1 text-[9px] font-bold leading-none text-white ring-2 ring-white">
                    {wishlistCount > 99 ? "99+" : wishlistCount}
                  </span>
                )}
              </div>

              <span className="text-[10px] font-medium">Wishlist</span>
            </Link>

            {/* Account */}
            <Link
              href={accountHref}
              className={`flex flex-1 flex-col items-center justify-center gap-1 py-2 ${
                pathname.startsWith("/account") ? "text-black" : "text-gray-500"
              }`}
            >
              <UserRound size={22} strokeWidth={1.8} />
              <span className="text-[10px] font-medium">Account</span>
            </Link>
          </div>
        </nav>
      )}
    </>
  );
}
