"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FiArrowLeft, FiMail, FiSend } from "react-icons/fi";
import { API_URL, fetchCurrentUser, getStoredUser } from "../../lib/auth-client";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState("");
  const [isLoggedInEmail, setIsLoggedInEmail] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  useEffect(() => {
    const queryEmail = searchParams.get("email");
    const cached = getStoredUser();

    if (cached?.email) {
      setEmail(cached.email);
      setIsLoggedInEmail(true);
    } else if (queryEmail) {
      setEmail(queryEmail);
    }

    fetchCurrentUser().then((me) => {
      if (me?.email) {
        setEmail(me.email);
        setIsLoggedInEmail(true);
      }
    });
  }, [searchParams]);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch(`${API_URL}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "err", text: data.message || "Failed to send OTP" });
        return;
      }

      setStatus({
        type: "ok",
        text: data.message || "OTP sent to your email. Redirecting...",
      });

      setTimeout(() => {
        router.push(`/reset-password?email=${encodeURIComponent(email.trim())}`);
      }, 900);
    } catch {
      setStatus({ type: "err", text: "Server error. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-[#121717] px-4 pt-24 text-white">
      <div className="w-full max-w-md rounded-xl border border-white/10 bg-white/5 p-7 shadow-2xl">
        <Link
          href="/login"
          className="mb-5 inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-[#00b87c]"
        >
          <FiArrowLeft className="h-3.5 w-3.5" />
          Back to Login
        </Link>

        <h1 className="text-2xl font-bold">
          Forgot <span className="text-[#00b87c]">Password</span>
        </h1>
        <p className="mt-1.5 text-sm text-white/70">
          {isLoggedInEmail
            ? "আপনার লগইন করা ইমেইলে ৬-ডিজিটের OTP পাঠানো হবে।"
            : "আপনার অ্যাকাউন্টের ইমেইলে ৬-ডিজিটের OTP পাঠানো হবে।"}
        </p>

        <form onSubmit={handleSendOtp} className="mt-6 space-y-4">
          <div className="relative">
            <FiMail className="absolute left-3.5 top-3.5 h-4 w-4 text-[#00b87c]" />
            <input
              type="email"
              required
              readOnly={isLoggedInEmail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter registered email"
              className={`w-full rounded-xl border border-white/10 bg-[#121717] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#00b87c] ${
                isLoggedInEmail ? "text-white/75" : "text-white"
              }`}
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
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#00b87c] py-3 text-sm font-semibold text-white transition hover:bg-[#00a06c] disabled:opacity-50"
          >
            <FiSend className="h-4 w-4" />
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>
      </div>
    </section>
  );
}