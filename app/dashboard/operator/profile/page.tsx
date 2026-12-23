"use client";

import { useEffect, useState } from "react";
import {
  FiAlertCircle,
  FiBriefcase,
  FiCheckCircle,
  FiClock,
  FiFileText,
  FiGlobe,
  FiLock,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSave,
  FiShield,
  FiUser,
} from "react-icons/fi";
import { API_URL, getAccessToken } from "../../../lib/auth-client";

interface OperatorProfileData {
  id: string;
  userId: string;
  companyName: string;
  licenseNo: string | null;
  description?: string | null;
  address?: string | null;
  website?: string | null;
  isApproved?: boolean;
  isVerified?: boolean;
  user: {
    id: string;
    fullName: string;
    email: string;
    phone: string | null;
    avatarUrl: string | null;
    isVerified: boolean;
    createdAt: string;
  };
}

function getAuthHeaders(): HeadersInit {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export default function OperatorProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<OperatorProfileData | null>(null);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const [form, setForm] = useState({
    address: "",
    website: "",
    description: "",
  });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await fetch(`${API_URL}/operator/profile`, {
          method: "GET",
          credentials: "include",
          cache: "no-store",
          headers: {
            ...getAuthHeaders(),
          },
        });

        const json = await res.json();

        if (!res.ok) {
          setStatus({
            type: "error",
            text: json.message || "Could not load operator profile.",
          });
          return;
        }

        const data: OperatorProfileData = json.data?.operator || json.data;
        setProfile(data);
        setForm({
          address: data.address || "",
          website: data.website || "",
          description: data.description || "",
        });
      } catch {
        setStatus({
          type: "error",
          text: "Server error while loading profile.",
        });
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: "idle", text: "" });

    try {
      const res = await fetch(`${API_URL}/operator/profile`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify({
          address: form.address.trim(),
          website: form.website.trim(),
          description: form.description.trim(),
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        setStatus({
          type: "error",
          text: json.message || "Failed to update profile.",
        });
        return;
      }

      const updatedData: OperatorProfileData = json.data?.operator || json.data;
      setProfile(updatedData);
      setForm({
        address: updatedData.address || "",
        website: updatedData.website || "",
        description: updatedData.description || "",
      });
      setStatus({
        type: "success",
        text: "অপারেটর প্রোফাইল সফলভাবে আপডেট হয়েছে।",
      });
    } catch {
      setStatus({
        type: "error",
        text: "Server error. Please try again.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center rounded-xl border border-white/10 bg-[#161d1d] text-sm text-white/65">
        Loading operator profile...
      </div>
    );
  }

  const isApproved = Boolean(
    profile?.isApproved ?? profile?.isVerified ?? profile?.user?.isVerified
  );
  const fullName = profile?.user?.fullName || "Not provided";
  const phone = profile?.user?.phone || "Not provided";
  const companyName = profile?.companyName || "Your Tour Company";
  const licenseNo = profile?.licenseNo || "Not provided";

  return (
    <div className="space-y-6">
      {/* Header & Verification Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#161d1d] p-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/10 px-3 py-1 text-xs font-semibold text-[#00b87c]">
            <FiBriefcase className="h-3.5 w-3.5" />
            Operator Profile
          </span>
          <h2 className="mt-3 text-2xl font-bold text-white">{companyName}</h2>
          <p className="mt-1 text-sm text-white/65">
            রেজিস্ট্রেশনের তথ্য নিচে প্রদর্শিত হচ্ছে। অফিস ঠিকানা, ওয়েবসাইট ও কোম্পানির বিবরণ এখানে আপডেট করুন।
          </p>
        </div>

        <div
          className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-semibold ${
            isApproved
              ? "border-[#00b87c]/40 bg-[#00b87c]/10 text-[#00b87c]"
              : "border-amber-500/35 bg-amber-500/10 text-amber-300"
          }`}
        >
          {isApproved ? (
            <>
              <FiCheckCircle className="h-4 w-4 shrink-0" />
              <span>Admin Verified Operator</span>
            </>
          ) : (
            <>
              <FiClock className="h-4 w-4 shrink-0" />
              <span>Verification Pending</span>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Summary Card */}
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-xl border border-white/10 bg-[#161d1d] p-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/15 text-xl font-bold text-[#00b87c]">
              {(companyName || "TM").slice(0, 2).toUpperCase()}
            </div>
            <h3 className="mt-4 text-base font-bold text-white">
              {companyName}
            </h3>
            <p className="mt-0.5 text-xs text-white/60">{fullName}</p>

            <div className="mt-5 space-y-3 border-t border-white/10 pt-4 text-xs text-white/75">
              <div className="flex items-center gap-2.5">
                <FiMail className="h-4 w-4 shrink-0 text-[#00b87c]" />
                <span className="truncate">{profile?.user?.email || "—"}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiFileText className="h-4 w-4 shrink-0 text-[#00b87c]" />
                <span>License: {licenseNo}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiShield className="h-4 w-4 shrink-0 text-[#00b87c]" />
                <span>Status: {isApproved ? "Verified" : "Under Review"}</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#161d1d] p-5 text-xs leading-relaxed text-white/65">
            <p className="font-semibold text-white">ভেরিফিকেশন টিপস</p>
            <p className="mt-1.5">
              সঠিক অফিস ঠিকানা ও কোম্পানির বিবরণ আপডেট রাখলে অ্যাডমিন দ্রুত আপনার অপারেটর অ্যাকাউন্ট ভেরিফাই করতে পারবেন।
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-xl border border-white/10 bg-[#161d1d] p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-white">
                Registration Information
              </h3>
              <span className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/55">
                <FiLock className="h-3 w-3" />
                Read-only
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-1.5 text-xs font-medium text-white/55">
                  Representative Name
                </p>
                <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#121717]/70 px-3.5 py-2.5 text-sm text-white/85">
                  <FiUser className="h-4 w-4 shrink-0 text-[#00b87c]" />
                  <span className="truncate">{fullName}</span>
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-xs font-medium text-white/55">
                  Phone Number
                </p>
                <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#121717]/70 px-3.5 py-2.5 text-sm text-white/85">
                  <FiPhone className="h-4 w-4 shrink-0 text-[#00b87c]" />
                  <span className="truncate">{phone}</span>
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-xs font-medium text-white/55">
                  Company Name
                </p>
                <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#121717]/70 px-3.5 py-2.5 text-sm text-white/85">
                  <FiBriefcase className="h-4 w-4 shrink-0 text-[#00b87c]" />
                  <span className="truncate">{companyName}</span>
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-xs font-medium text-white/55">
                  License Number
                </p>
                <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#121717]/70 px-3.5 py-2.5 text-sm text-white/85">
                  <FiFileText className="h-4 w-4 shrink-0 text-[#00b87c]" />
                  <span className="truncate">{licenseNo}</span>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-xl border border-white/10 bg-[#161d1d] p-6"
          >
            <div>
              <h3 className="text-sm font-semibold text-white">
                Additional Company Details
              </h3>
              <p className="mt-0.5 text-xs text-white/55">
                নিচের তথ্যগুলো নতুন করে পূরণ বা আপডেট করতে পারবেন।
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/75">
                  Office Address
                </label>
                <div className="relative">
                  <FiMapPin className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#00b87c]" />
                  <input
                    required
                    placeholder="Banani, Dhaka 1213"
                    value={form.address}
                    onChange={(e) =>
                      setForm({ ...form, address: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#121717] py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#00b87c] focus:ring-2 focus:ring-[#00b87c]/20"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/75">
                  Website <span className="text-white/40">(Optional)</span>
                </label>
                <div className="relative">
                  <FiGlobe className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#00b87c]" />
                  <input
                    type="url"
                    placeholder="https://yourcompany.com"
                    value={form.website}
                    onChange={(e) =>
                      setForm({ ...form, website: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#121717] py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#00b87c] focus:ring-2 focus:ring-[#00b87c]/20"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/75">
                Company Description
              </label>
              <textarea
                rows={4}
                placeholder="আপনার ট্যুর কোম্পানি, অভিজ্ঞতা ও বিশেষ সার্ভিস সম্পর্কে লিখুন..."
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="w-full resize-y rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#00b87c] focus:ring-2 focus:ring-[#00b87c]/20"
              />
            </div>

            {status.type !== "idle" && (
              <div
                className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs ${
                  status.type === "success"
                    ? "border-[#00b87c]/35 bg-[#00b87c]/10 text-[#6ee7b7]"
                    : "border-rose-500/30 bg-rose-500/10 text-rose-300"
                }`}
              >
                {status.type === "success" ? (
                  <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#00b87c]" />
                ) : (
                  <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#00b87c] px-5 py-2.5 text-sm font-semibold text-[#0b1010] transition hover:bg-[#00ca88] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FiSave className="h-4 w-4" />
                <span>{saving ? "Saving..." : "Save Changes"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}