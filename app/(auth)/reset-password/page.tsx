"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FiKey, FiLock, FiMail } from "react-icons/fi";
import { API_URL, clearAuthSession, getStoredUser } from "../../lib/auth-client";

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialEmail =
    searchParams.get("email") || getStoredUser()?.email || "";

  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (otp.trim().length < 4) {
      setStatus({ type: "err", text: "Please enter the valid OTP sent to email." });
      return;
    }

    if (newPassword.length < 6) {
      setStatus({ type: "err", text: "Password must be at least 6 characters." });
      return;
    }

    if (newPassword !== confirmPassword) {
      setStatus({ type: "err", text: "New password and confirm password do not match." });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          otp: otp.trim(),
          newPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "err", text: data.message || "OTP verification or reset failed" });
        return;
      }

      clearAuthSession();
      setStatus({
        type: "ok",
        text: "New password set successfully! Redirecting to login...",
      });
      setTimeout(() => router.push("/login"), 1300);
    } catch {
      setStatus({ type: "err", text: "Server error. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-[#121717] px-4 pt-24 text-white">
      <div className="w-full max-w-md rounded-xl border border-white/10 bg-white/5 p-7 shadow-2xl">
        <h1 className="text-2xl font-bold">
          Verify OTP & <span className="text-[#00b87c]">New Password</span>
        </h1>
        <p className="mt-1.5 text-sm text-white/70">
          ইমেইলে পাওয়া OTP বসিয়ে নতুন পাসওয়ার্ড সেট করুন।
        </p>

        <form onSubmit={handleReset} className="mt-6 space-y-4">
          <div className="relative">
            <FiMail className="absolute left-3.5 top-3.5 h-4 w-4 text-[#00b87c]" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full rounded-xl border border-white/10 bg-[#121717] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-[#00b87c]"
            />
          </div>

          <div className="relative">
            <FiKey className="absolute left-3.5 top-3.5 h-4 w-4 text-[#00b87c]" />
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="6-digit OTP code"
              className="w-full rounded-xl border border-white/10 bg-[#121717] py-3 pl-10 pr-4 text-sm tracking-widest text-white outline-none focus:border-[#00b87c]"
            />
          </div>

          <div className="relative">
            <FiLock className="absolute left-3.5 top-3.5 h-4 w-4 text-[#00b87c]" />
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password (min 6 chars)"
              className="w-full rounded-xl border border-white/10 bg-[#121717] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-[#00b87c]"
            />
          </div>

          <div className="relative">
            <FiLock className="absolute left-3.5 top-3.5 h-4 w-4 text-[#00b87c]" />
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              className="w-full rounded-xl border border-white/10 bg-[#121717] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-[#00b87c]"
            />
          </div>

          {status && (
            <p
              className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                status.type === "ok"
                  ? "border-[#00b87c]/30 bg-[#00b87c]/10 text-[#00b87c]"
                  : "border-rose-500/30 bg-rose-500/10 text-rose-400"
              }`}
            >
              {status.text}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#00b87c] py-3 text-sm font-semibold text-white transition hover:bg-[#00a06c] disabled:opacity-50"
          >
            {loading ? "Updating..." : "Verify OTP & Set Password"}
          </button>
        </form>

        <div className="mt-5 flex items-center justify-between text-xs text-white/60">
          <Link
            href={`/forgot-password${email ? `?email=${encodeURIComponent(email)}` : ""}`}
            className="hover:text-[#00b87c]"
          >
            Resend OTP
          </Link>
          <Link href="/login" className="hover:text-[#00b87c]">
            Back to Login
          </Link>
        </div>
      </div>
    </section>
  );
}