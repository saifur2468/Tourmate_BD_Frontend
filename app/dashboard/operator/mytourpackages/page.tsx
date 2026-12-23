"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FiAlertCircle,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiEdit2,
  FiMapPin,
  FiPackage,
  FiPlus,
  FiSave,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import { API_URL, getAccessToken } from "../../../lib/auth-client";

interface ItineraryDraft {
  dayNumber: number;
  title: string;
  description: string;
  meals: string;
  accommodation: string;
}

interface TourPackageItem {
  id: string;
  destinationId: string;
  title: string;
  slug: string;
  summary: string | null;
  description: string | null;
  price: string | number;
  durationDays: number;
  maxSeats: number;
  availableSeat: number;
  isApproved: boolean;
  isActive: boolean;
  destination?: { id: string; name: string };
  images?: { id: string; url: string; altText?: string | null; isPrimary: boolean }[];
  itineraries?: ItineraryDraft[];
  _count?: { bookings: number; itineraries: number };
}

function getAuthHeaders(): HeadersInit {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export default function MyTourPackagesPage() {
  const [packages, setPackages] = useState<TourPackageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingPkg, setEditingPkg] = useState<TourPackageItem | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [statusMsg, setStatusMsg] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const loadPackages = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/packages/my`, {
        credentials: "include",
        cache: "no-store",
        headers: getAuthHeaders(),
      });
      const json = await res.json();

      if (res.ok) {
        setPackages(json.data || []);
      } else {
        setStatusMsg({
          type: "error",
          text: json.message || "Failed to load tour packages.",
        });
      }
    } catch {
      setStatusMsg({
        type: "error",
        text: "Server error while loading packages.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPackages();
  }, []);

  const handleDeletePackage = async (id: string) => {
    setDeletingId(id);
    setStatusMsg({ type: "idle", text: "" });
    try {
      const res = await fetch(`${API_URL}/packages/${id}`, {
        method: "DELETE",
        credentials: "include",
        headers: getAuthHeaders(),
      });
      const json = await res.json();

      if (!res.ok) {
        setStatusMsg({
          type: "error",
          text: json.message || "Failed to delete package.",
        });
        return;
      }

      setPackages((prev) => prev.filter((p) => p.id !== id));
      if (editingPkg?.id === id) setEditingPkg(null);
      setStatusMsg({ type: "success", text: "প্যাকেজ ডিলিট করা হয়েছে।" });
    } catch {
      setStatusMsg({ type: "error", text: "Server error while deleting." });
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPkg) return;
    setSavingEdit(true);
    setStatusMsg({ type: "idle", text: "" });

    try {
      const res = await fetch(`${API_URL}/packages/${editingPkg.id}`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify({
          title: editingPkg.title.trim(),
          summary: editingPkg.summary?.trim() || "",
          description: editingPkg.description?.trim() || "",
          price: Number(editingPkg.price),
          durationDays: Number(editingPkg.durationDays),
          maxSeats: Number(editingPkg.maxSeats),
          availableSeat: Number(editingPkg.availableSeat),
          isActive: editingPkg.isActive,
        }),
      });
      const json = await res.json();

      if (!res.ok) {
        setStatusMsg({
          type: "error",
          text: json.message || "Failed to update package.",
        });
        return;
      }

      setPackages((prev) =>
        prev.map((p) => (p.id === editingPkg.id ? json.data : p))
      );
      setEditingPkg(null);
      setStatusMsg({ type: "success", text: "প্যাকেজ আপডেট হয়েছে।" });
    } catch {
      setStatusMsg({ type: "error", text: "Server error while updating." });
    } finally {
      setSavingEdit(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#161d1d] p-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/10 px-3 py-1 text-xs font-semibold text-[#00b87c]">
            <FiPackage className="h-3.5 w-3.5" />
            My Tour Packages
          </span>
          <h2 className="mt-3 text-2xl font-bold text-white">
            Your Tour Packages
          </h2>
          <p className="mt-1 text-sm text-white/65">
            আপনার তৈরি করা ট্যুর প্যাকেজগুলো দেখুন, আপডেট করুন বা ডিলিট করুন।
          </p>
        </div>

        <Link
          href="/dashboard/operator/createtourepackages"
          className="inline-flex items-center gap-2 rounded-xl bg-[#00b87c] px-4 py-2.5 text-sm font-semibold text-[#0b1010] hover:bg-[#00ca88]"
        >
          <FiPlus className="h-4 w-4" />
          Create Package
        </Link>
      </div>

      {/* Status Alert */}
      {statusMsg.type !== "idle" && (
        <div
          className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs ${
            statusMsg.type === "success"
              ? "border-[#00b87c]/35 bg-[#00b87c]/10 text-[#6ee7b7]"
              : "border-rose-500/30 bg-rose-500/10 text-rose-300"
          }`}
        >
          {statusMsg.type === "success" ? (
            <FiCheckCircle className="h-4 w-4 shrink-0 text-[#00b87c]" />
          ) : (
            <FiAlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Inline Edit Card */}
      {editingPkg && (
        <form
          onSubmit={handleSaveEdit}
          className="space-y-4 rounded-xl border border-[#00b87c]/35 bg-[#161d1d] p-6"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">
              Edit Package: {editingPkg.title}
            </h3>
            <button
              type="button"
              onClick={() => setEditingPkg(null)}
              className="rounded-xl border border-white/10 p-2 text-white/70 hover:text-white"
            >
              <FiX className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <label className="mb-1 block text-xs text-white/70">Title</label>
              <input
                required
                value={editingPkg.title}
                onChange={(e) =>
                  setEditingPkg({ ...editingPkg, title: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2 text-sm text-white outline-none focus:border-[#00b87c]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-white/70">
                Price (BDT)
              </label>
              <input
                required
                type="number"
                value={editingPkg.price}
                onChange={(e) =>
                  setEditingPkg({ ...editingPkg, price: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2 text-sm text-white outline-none focus:border-[#00b87c]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-white/70">
                Available Seats
              </label>
              <input
                required
                type="number"
                value={editingPkg.availableSeat}
                onChange={(e) =>
                  setEditingPkg({
                    ...editingPkg,
                    availableSeat: Number(e.target.value),
                  })
                }
                className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2 text-sm text-white outline-none focus:border-[#00b87c]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-white/70">Summary</label>
              <input
                value={editingPkg.summary || ""}
                onChange={(e) =>
                  setEditingPkg({ ...editingPkg, summary: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2 text-sm text-white outline-none focus:border-[#00b87c]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-white/70">
                Duration (Days)
              </label>
              <input
                required
                type="number"
                value={editingPkg.durationDays}
                onChange={(e) =>
                  setEditingPkg({
                    ...editingPkg,
                    durationDays: Number(e.target.value),
                  })
                }
                className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2 text-sm text-white outline-none focus:border-[#00b87c]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 text-xs text-white/75">
              <input
                type="checkbox"
                checked={editingPkg.isActive}
                onChange={(e) =>
                  setEditingPkg({ ...editingPkg, isActive: e.target.checked })
                }
                className="rounded accent-[#00b87c]"
              />
              Active Package
            </label>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setEditingPkg(null)}
                className="rounded-xl border border-white/15 px-4 py-2 text-xs text-white/75"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#00b87c] px-4 py-2 text-xs font-semibold text-[#0b1010] disabled:opacity-50"
              >
                <FiSave className="h-3.5 w-3.5" />
                {savingEdit ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Package Cards */}
      {loading ? (
        <div className="rounded-xl border border-white/10 bg-[#161d1d] p-10 text-center text-sm text-white/60">
          Loading packages...
        </div>
      ) : packages.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-[#161d1d] p-10 text-center text-sm text-white/60">
          এখনো কোনো ট্যুর প্যাকেজ নেই।{" "}
          <Link
            href="/dashboard/operator/createtourepackages"
            className="text-[#00b87c] underline"
          >
            Create Tour Package
          </Link>{" "}
          থেকে তৈরি করুন।
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#161d1d] p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {pkg.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-white/60">
                      <span className="inline-flex items-center gap-1">
                        <FiMapPin className="text-[#00b87c]" />
                        {pkg.destination?.name || "Destination"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <FiCalendar className="text-[#00b87c]" />
                        {pkg.durationDays} Days
                      </span>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-[11px] font-semibold ${
                      pkg.isApproved
                        ? "border-[#00b87c]/35 bg-[#00b87c]/10 text-[#00b87c]"
                        : "border-amber-500/35 bg-amber-500/10 text-amber-300"
                    }`}
                  >
                    <FiClock className="h-3 w-3" />
                    {pkg.isApproved ? "Approved" : "Pending"}
                  </span>
                </div>

                {pkg.summary && (
                  <p className="mt-3 text-xs text-white/70">{pkg.summary}</p>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-white/10 pt-3 text-xs text-white/75">
                  <span className="font-semibold text-[#00b87c]">
                    ৳{Number(pkg.price).toLocaleString()}
                  </span>
                  <span>
                    Seats: {pkg.availableSeat}/{pkg.maxSeats}
                  </span>
                  <span>Days: {pkg.itineraries?.length || 0}</span>
                  <span>Bookings: {pkg._count?.bookings ?? 0}</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingPkg(pkg)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:border-[#00b87c]/40 hover:text-[#00b87c]"
                >
                  <FiEdit2 className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  disabled={deletingId === pkg.id}
                  onClick={() => handleDeletePackage(pkg.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20 disabled:opacity-40"
                >
                  <FiTrash2 className="h-3.5 w-3.5" />
                  {deletingId === pkg.id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}