"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiArrowRight,
  FiCompass,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiShield,
} from "react-icons/fi";
import {
  API_URL,
  getDashboardPath,
  saveAuthSession,
} from "../../lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Invalid credentials");
        return;
      }

      const token = data.data?.accessToken || data.data?.token || "";
      const user = data.data?.user;

      if (!token || !user) {
        setError("Token or user missing in login response");
        return;
      }

      saveAuthSession(token, user);
      router.push(getDashboardPath(user.role));
    } catch {
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#121717] px-4 pb-16 pt-28 text-white">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#00b87c]/12 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-[#00b87c]/10 blur-3xl" />

      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-xl border border-white/10 bg-[#161d1d]/95 shadow-2xl lg:grid-cols-12">
        {/* Left Brand Panel */}
        <div className="hidden flex-col justify-between border-r border-white/10 bg-gradient-to-b from-[#00b87c]/15 via-[#121717] to-[#121717] p-8 lg:col-span-5 lg:flex">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/10 px-3.5 py-1.5 text-xs font-semibold text-[#00b87c]"
            >
              <FiCompass className="h-4 w-4" />
              TourMate BD
            </Link>

            <h2 className="mt-6 text-3xl font-bold leading-snug tracking-tight">
              বাংলাদেশ ঘোরার{" "}
              <span className="text-[#00b87c]">স্মার্ট ড্যাশবোর্ডে</span> ফিরে
              আসুন
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Traveler বুকিং, Tour Operator প্যাকেজ পাবলিশ, Guide শিডিউল বা
              Admin মনিটরিং—সবকিছু এক জায়গায়।
            </p>
          </div>

          <div className="space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center gap-2.5 text-xs font-semibold text-[#00b87c]">
              <FiShield className="h-4 w-4" />
              Role-Based Access & OTP Security
            </div>
            <p className="text-xs leading-relaxed text-white/60">
              পাসওয়ার্ড ভুলে গেলে লগইন করা ইমেইলে সরাসরি ৬-ডিজিটের OTP পাঠিয়ে
              নতুন পাসওয়ার্ড সেট করতে পারবেন।
            </p>
          </div>
        </div>

        {/* Right Login Form */}
        <div className="p-6 sm:p-9 lg:col-span-7">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#00b87c]">
              Account Sign In
            </p>
            <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
              Welcome <span className="text-[#00b87c]">Back</span>
            </h1>
            <p className="mt-1.5 text-sm text-white/70">
              আপনার রেজিস্টার্ড ইমেইল ও পাসওয়ার্ড দিয়ে লগইন করুন।
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/75">
                Email Address
              </label>
              <div className="relative">
                <FiMail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#00b87c]" />
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#121717] py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#00b87c] focus:ring-2 focus:ring-[#00b87c]/20"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-medium text-white/75">
                  Password
                </label>
                <Link
                  href={
                    email
                      ? `/forgot-password?email=${encodeURIComponent(email.trim())}`
                      : "/forgot-password"
                  }
                  className="text-xs font-medium text-[#00b87c] transition hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="relative">
                <FiLock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#00b87c]" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#121717] py-3 pl-10 pr-11 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#00b87c] focus:ring-2 focus:ring-[#00b87c]/20"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-2.5 rounded-xl p-1 text-white/55 transition hover:bg-white/5 hover:text-[#00b87c]"
                >
                  {showPassword ? (
                    <FiEyeOff className="h-4 w-4" />
                  ) : (
                    <FiEye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-300"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#00b87c] py-3 text-sm font-semibold text-[#0b1010] transition hover:bg-[#00ca88] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login to Dashboard"}
              {!loading && (
                <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              )}
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-5 text-xs text-white/65">
            <span>
              New to TourMate BD?{" "}
              <Link
                href="/register"
                className="font-semibold text-[#00b87c] hover:underline"
              >
                Create Account
              </Link>
            </span>
            <Link href="/" className="transition hover:text-white">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}