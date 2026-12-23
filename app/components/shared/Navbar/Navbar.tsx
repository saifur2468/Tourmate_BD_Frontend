"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FiChevronDown,
  FiGrid,
  FiKey,
  FiLogOut,
  FiMenu,
  FiUser,
  FiX,
} from "react-icons/fi";
import {
  AuthUser,
  clearAuthSession,
  fetchCurrentUser,
  getDashboardPath,
  getStoredUser,
  logoutRequest,
} from "../../../lib/auth-client";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Tour Packages", href: "/packages" },
  { label: "AI Planner", href: "/ai-planner" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentUser(getStoredUser());
    fetchCurrentUser().then((me) => {
      setCurrentUser(me);
    });
  }, [pathname]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logoutRequest();
      clearAuthSession();
      setCurrentUser(null);
      setDropdownOpen(false);
      setMobileOpen(false);
      router.push("/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const dashboardHref = currentUser
    ? getDashboardPath(currentUser.role)
    : "/dashboard/traveler";

  const forgotPasswordHref = currentUser?.email
    ? `/forgot-password?email=${encodeURIComponent(currentUser.email)}`
    : "/forgot-password";

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-3 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-xl border border-white/10 bg-[#121717]/90 px-4 py-3 text-white shadow-xl backdrop-blur-md sm:px-6">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold tracking-tight"
        >
          <span>
            TourMate<span className="text-[#00b87c]">BD</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-[#00b87c]"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Auth / User Menu */}
        <div className="hidden items-center gap-3 md:flex">
          {currentUser ? (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-white transition hover:border-[#00b87c]/60"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#00b87c]/20 text-[#00b87c]">
                  <FiUser className="h-3.5 w-3.5" />
                </span>
                <span className="max-w-[120px] truncate">
                  {currentUser.fullName}
                </span>
                <span className="rounded-full bg-[#00b87c]/15 px-2 py-0.5 text-[10px] font-semibold text-[#00b87c]">
                  {currentUser.role}
                </span>
                <FiChevronDown
                  className={`h-4 w-4 text-white/60 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-xl border border-white/10 bg-[#121717] p-2 shadow-2xl">
                  <div className="border-b border-white/10 px-3 py-2">
                    <p className="truncate text-sm font-semibold text-white">
                      {currentUser.fullName}
                    </p>
                    <p className="truncate text-xs text-white/55">
                      {currentUser.email}
                    </p>
                  </div>

                  <div className="mt-1 space-y-1">
                    <Link
                      href={dashboardHref}
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-white/85 transition hover:bg-white/5 hover:text-[#00b87c]"
                    >
                      <FiGrid className="h-4 w-4 text-[#00b87c]" />
                      Dashboard
                    </Link>

                    <Link
                      href={forgotPasswordHref}
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-white/85 transition hover:bg-white/5 hover:text-[#00b87c]"
                    >
                      <FiKey className="h-4 w-4 text-[#00b87c]" />
                      Forgot Password (OTP)
                    </Link>

                    <button
                      type="button"
                      disabled={loggingOut}
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-rose-400 transition hover:bg-rose-500/10 disabled:opacity-50"
                    >
                      <FiLogOut className="h-4 w-4" />
                      {loggingOut ? "Logging out..." : "Logout"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full px-4 py-2 text-sm font-medium text-white/85 transition hover:text-[#00b87c]"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-[#00b87c] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#00a06c] active:scale-95"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white md:hidden"
        >
          {mobileOpen ? (
            <FiX className="h-5 w-5" />
          ) : (
            <FiMenu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-xl border border-white/10 bg-[#121717]/95 p-4 text-white shadow-2xl backdrop-blur-md md:hidden">
          <div className="flex flex-col space-y-1">
            {navLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-[#00b87c]/15 text-[#00b87c]"
                      : "text-white/80 hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-4 border-t border-white/10 pt-4">
            {currentUser ? (
              <div className="space-y-2">
                <div className="px-2">
                  <p className="text-sm font-semibold">{currentUser.fullName}</p>
                  <p className="text-xs text-white/60">
                    {currentUser.email} • {currentUser.role}
                  </p>
                </div>

                <Link
                  href={dashboardHref}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-sm text-white hover:text-[#00b87c]"
                >
                  <FiGrid className="h-4 w-4 text-[#00b87c]" />
                  Dashboard
                </Link>

                <Link
                  href={forgotPasswordHref}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-sm text-white hover:text-[#00b87c]"
                >
                  <FiKey className="h-4 w-4 text-[#00b87c]" />
                  Forgot Password (OTP)
                </Link>

                <button
                  type="button"
                  disabled={loggingOut}
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500/15 px-3 py-2.5 text-sm font-medium text-rose-400"
                >
                  <FiLogOut className="h-4 w-4" />
                  {loggingOut ? "Logging out..." : "Logout"}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full border border-white/15 py-2.5 text-center text-sm font-medium text-white"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full bg-[#00b87c] py-2.5 text-center text-sm font-semibold text-white"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}