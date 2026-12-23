"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiArrowRight,
  FiBriefcase,
  FiCompass,
  FiEye,
  FiEyeOff,
  FiFileText,
  FiLock,
  FiMail,
  FiMapPin,
  FiPhone,
  FiShield,
  FiUser,
} from "react-icons/fi";
import {
  API_URL,
  UserRole,
  getDashboardPath,
  saveAuthSession,
} from "../../lib/auth-client";

const roleOptions: {
  value: UserRole;
  label: string;
  desc: string;
}[] = [
  {
    value: "TRAVELER",
    label: "Traveler",
    desc: "ট্যুর বুকিং ও AI প্ল্যানার",
  },
  {
    value: "OPERATOR",
    label: "Tour Operator",
    desc: "প্যাকেজ তৈরি ও ম্যানেজ",
  },
  {
    value: "GUIDE",
    label: "Tour Guide",
    desc: "লোকাল গাইড ও ট্রিপ লিড",
  },
];

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    role: "TRAVELER" as UserRole,
    companyName: "",
    licenseNo: "",
    bio: "",
    experienceYrs: 1,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload: Record<string, unknown> = {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
        phone: form.phone.trim() || undefined,
        role: form.role,
      };

      if (form.role === "OPERATOR") {
        payload.companyName = form.companyName.trim();
        payload.licenseNo = form.licenseNo.trim() || undefined;
      }

      if (form.role === "GUIDE") {
        payload.bio = form.bio.trim() || undefined;
        payload.experienceYrs = Number(form.experienceYrs) || 0;
      }

      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Registration failed");
        return;
      }

      const token = data.data?.accessToken || data.data?.token || "";
      const user = data.data?.user || {
        id: data.data?.id || "",
        fullName: form.fullName,
        email: form.email,
        role: form.role,
      };

      if (token) {
        saveAuthSession(token, user);
        router.push(getDashboardPath(user.role));
      } else {
        router.push("/login?registered=1");
      }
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
              আপনার রোল অনুযায়ী{" "}
              <span className="text-[#00b87c]">যাত্রা শুরু</span> করুন
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              ভ্রমণকারী হিসেবে সেরা প্যাকেজ বুক করুন, অথবা অপারেটর ও গাইড হিসেবে
              নিজের ট্যুর সার্ভিস লাইভ করুন।
            </p>
          </div>

          <div className="space-y-2.5">
            {roleOptions.map((item) => (
              <div
                key={item.value}
                className={`rounded-xl border px-4 py-3 transition ${
                  form.role === item.value
                    ? "border-[#00b87c]/50 bg-[#00b87c]/10"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <p className="text-xs font-semibold text-white">{item.label}</p>
                <p className="mt-0.5 text-[11px] text-white/60">{item.desc}</p>
              </div>
            ))}

            <div className="mt-4 flex items-center gap-2 pt-2 text-xs text-white/60">
              <FiShield className="h-4 w-4 text-[#00b87c]" />
              Verified profiles & role-based dashboards
            </div>
          </div>
        </div>

        {/* Right Register Form */}
        <div className="p-6 sm:p-9 lg:col-span-7">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#00b87c]">
              New Account
            </p>
            <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
              Create <span className="text-[#00b87c]">TourMate BD</span> Account
            </h1>
            <p className="mt-1.5 text-sm text-white/70">
              Traveler, Tour Operator বা Guide হিসেবে অ্যাকাউন্ট খুলুন।
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Selector Pills */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/75">
                Select Account Role
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {roleOptions.map((option) => {
                  const active = form.role === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() =>
                        setForm({ ...form, role: option.value })
                      }
                      className={`rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition ${
                        active
                          ? "border-[#00b87c] bg-[#00b87c]/15 text-[#00b87c]"
                          : "border-white/10 bg-[#121717] text-white/70 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/75">
                  Full Name
                </label>
                <div className="relative">
                  <FiUser className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#00b87c]" />
                  <input
                    required
                    placeholder="Saifur Rahman"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#121717] py-3 pl-10 pr-3.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#00b87c] focus:ring-2 focus:ring-[#00b87c]/20"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/75">
                  Phone <span className="text-white/40">(Optional)</span>
                </label>
                <div className="relative">
                  <FiPhone className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#00b87c]" />
                  <input
                    placeholder="+880 17XX-XXXXXX"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#121717] py-3 pl-10 pr-3.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#00b87c] focus:ring-2 focus:ring-[#00b87c]/20"
                  />
                </div>
              </div>
            </div>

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
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#121717] py-3 pl-10 pr-3.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#00b87c] focus:ring-2 focus:ring-[#00b87c]/20"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/75">
                Password
              </label>
              <div className="relative">
                <FiLock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#00b87c]" />
                <input
                  type={showPassword ? "text" : "password"}
                  minLength={6}
                  required
                  placeholder="At least 6 characters"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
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

            {form.role === "OPERATOR" && (
              <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#00b87c]/25 bg-[#121717]/80 p-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/75">
                    Company Name
                  </label>
                  <div className="relative">
                    <FiBriefcase className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#00b87c]" />
                    <input
                      required
                      placeholder="Bengal Trails Ltd."
                      value={form.companyName}
                      onChange={(e) =>
                        setForm({ ...form, companyName: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#00b87c]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/75">
                    License No <span className="text-white/40">(Optional)</span>
                  </label>
                  <div className="relative">
                    <FiFileText className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#00b87c]" />
                    <input
                      placeholder="TOAB-2026-01"
                      value={form.licenseNo}
                      onChange={(e) =>
                        setForm({ ...form, licenseNo: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#00b87c]"
                    />
                  </div>
                </div>
              </div>
            )}

            {form.role === "GUIDE" && (
              <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#00b87c]/25 bg-[#121717]/80 p-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/75">
                    Short Bio
                  </label>
                  <div className="relative">
                    <FiMapPin className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#00b87c]" />
                    <input
                      placeholder="Sylhet & Bandarban specialist"
                      value={form.bio}
                      onChange={(e) =>
                        setForm({ ...form, bio: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#00b87c]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/75">
                    Experience (Years)
                  </label>
                  <input
                    type="number"
                    min={0}
                    placeholder="Experience (Years)"
                    value={form.experienceYrs}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        experienceYrs: Number(e.target.value),
                      })
                    }
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#00b87c]"
                  />
                </div>
              </div>
            )}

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
              {loading ? "Creating account..." : "Create Account"}
              {!loading && (
                <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              )}
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-5 text-xs text-white/65">
            <span>
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-[#00b87c] hover:underline"
              >
                Login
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