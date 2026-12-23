"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FiArrowLeft,
  FiCompass,
  FiLogOut,
  FiMenu,
  FiX,
} from "react-icons/fi";
import {
  AuthUser,
  clearAuthSession,
  fetchCurrentUser,
  getDashboardPath,
  getStoredUser,
  logoutRequest,
} from "../lib/auth-client";
import { DASHBOARD_NAV, ROLE_LABELS } from "../lib/dashboard-nav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const cached = getStoredUser();
    if (cached) setUser(cached);

    fetchCurrentUser()
      .then((me) => {
        if (!me) {
          clearAuthSession();
          router.replace("/login");
          return;
        }
        setUser(me);

        // ভুল রোলের ড্যাশবোর্ডে ঢুকলে নিজের রোলে রিডাইরেক্ট
        const expectedPrefix = getDashboardPath(me.role);
        if (!pathname.startsWith(expectedPrefix)) {
          router.replace(expectedPrefix);
        }
      })
      .finally(() => setLoading(false));
  }, [pathname, router]);

  const handleLogout = async () => {
    await logoutRequest();
    setUser(null);
    router.push("/login");
    router.refresh();
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#121717] text-sm text-white/70">
        Loading dashboard...
      </div>
    );
  }

  if (!user) return null;

  const navItems = DASHBOARD_NAV[user.role] || [];

  return (
    <div className="flex min-h-screen bg-[#121717] text-white">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-[#161d1d] transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Link
            href="/"
            className="flex items-center gap-2 text-base font-bold text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00b87c]/15 text-[#00b87c]">
              <FiCompass className="h-5 w-5" />
            </span>
            <span>
              TourMate <span className="text-[#00b87c]">BD</span>
            </span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-xl p-1.5 text-white/60 hover:bg-white/5 hover:text-white lg:hidden"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        {/* Role Badge */}
        <div className="border-b border-white/10 px-5 py-4">
          <p className="truncate text-sm font-semibold text-white">
            {user.fullName}
          </p>
          <p className="truncate text-xs text-white/55">{user.email}</p>
          <span className="mt-2 inline-flex rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/10 px-2.5 py-1 text-[11px] font-semibold text-[#00b87c]">
            {ROLE_LABELS[user.role]}
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navItems.map(({ label, href, icon: Icon }) => {
            const isOverview = href === getDashboardPath(user.role);
            const active = isOverview
              ? pathname === href
              : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-[#00b87c] text-[#0b1010]"
                    : "text-white/75 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="space-y-2 border-t border-white/10 p-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-medium text-white/70 transition hover:bg-white/5 hover:text-white"
          >
            <FiArrowLeft className="h-4 w-4" />
            Back to Website
          </Link>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl border border-rose-500/25 bg-rose-500/10 px-3.5 py-2.5 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20"
          >
            <FiLogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-[#121717]/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-white/10 bg-[#161d1d] p-2 text-white/80 hover:border-[#00b87c]/40 lg:hidden"
            >
              <FiMenu className="h-5 w-5" />
            </button>
            <h1 className="text-sm font-semibold text-white sm:text-base">
              {ROLE_LABELS[user.role]} Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden rounded-xl border border-white/10 bg-[#161d1d] px-3 py-1.5 text-xs text-white/70 sm:inline-block">
              {user.email}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}