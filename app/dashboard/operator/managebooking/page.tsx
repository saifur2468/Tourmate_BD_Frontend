"use client";

import { useEffect, useState } from "react";
import {
  FiAlertCircle,
  FiBookmark,
  FiCheck,
  FiCheckCircle,
  FiClock,
  FiX,
} from "react-icons/fi";
import { API_URL, getAccessToken } from "../../../lib/auth-client";

interface OperatorBookingRow {
  id: string;
  packageId: string;
  status: string;
  totalAmount?: number | string;
  seats?: number;
  guests?: number;
  travelDate?: string;
  createdAt: string;
  package: {
    id: string;
    title: string;
    price: number | string;
    durationDays: number;
    availableSeat: number;
    maxSeats: number;
  };
  user?: {
    id: string;
    fullName: string;
    email: string;
    phone?: string | null;
  };
  traveler?: {
    id: string;
    fullName: string;
    email: string;
    phone?: string | null;
  };
}

function getAuthHeaders(): HeadersInit {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export default function ManageBookingsPage() {
  const [bookings, setBookings] = useState<OperatorBookingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookingFilter, setBookingFilter] = useState<string>("ALL");
  const [busyBookingId, setBusyBookingId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const loadBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/bookings/operator`, {
        credentials: "include",
        cache: "no-store",
        headers: getAuthHeaders(),
      });
      const json = await res.json();

      if (res.ok) {
        setBookings(json.data || []);
      } else {
        setStatusMsg({
          type: "error",
          text: json.message || "Failed to load bookings.",
        });
      }
    } catch {
      setStatusMsg({
        type: "error",
        text: "Server error while loading bookings.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleBookingDecision = async (
    bookingId: string,
    action: "ACCEPT" | "REJECT"
  ) => {
    setBusyBookingId(bookingId);
    setStatusMsg({ type: "idle", text: "" });
    try {
      const res = await fetch(`${API_URL}/bookings/${bookingId}/decision`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ action }),
      });
      const json = await res.json();

      if (!res.ok) {
        setStatusMsg({
          type: "error",
          text: json.message || "Failed to update booking status.",
        });
        return;
      }

      await loadBookings();
      setStatusMsg({
        type: "success",
        text:
          action === "ACCEPT"
            ? "বুকিং Accept করা হয়েছে।"
            : "বুকিং Reject করা হয়েছে।",
      });
    } catch {
      setStatusMsg({
        type: "error",
        text: "Server error while updating booking.",
      });
    } finally {
      setBusyBookingId(null);
    }
  };

  const filteredBookings = bookings.filter(
    (b) => bookingFilter === "ALL" || b.status === bookingFilter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#161d1d] p-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/10 px-3 py-1 text-xs font-semibold text-[#00b87c]">
            <FiBookmark className="h-3.5 w-3.5" />
            Manage Bookings
          </span>
          <h2 className="mt-3 text-2xl font-bold text-white">
            Tour Bookings on Your Packages
          </h2>
          <p className="mt-1 text-sm text-white/65">
            ট্রাভেলারদের বুকিং রিকোয়েস্টগুলো Accept বা Reject করুন।
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {["ALL", "PENDING", "CONFIRMED", "CANCELLED"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setBookingFilter(tab)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                bookingFilter === tab
                  ? "border-[#00b87c] bg-[#00b87c] text-[#0b1010]"
                  : "border-white/10 bg-[#121717] text-white/70 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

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

      <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#161d1d]">
        <table className="w-full min-w-[780px] text-left text-xs">
          <thead className="border-b border-white/10 bg-[#121717] text-[11px] uppercase tracking-wider text-white/60">
            <tr>
              <th className="px-4 py-3.5">Traveler</th>
              <th className="px-4 py-3.5">Package</th>
              <th className="px-4 py-3.5">Seats</th>
              <th className="px-4 py-3.5">Amount</th>
              <th className="px-4 py-3.5">Date</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-white/85">
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-white/60">
                  Loading bookings...
                </td>
              </tr>
            ) : filteredBookings.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-white/60">
                  এই ফিল্টারে কোনো বুকিং পাওয়া যায়নি।
                </td>
              </tr>
            ) : (
              filteredBookings.map((b) => {
                const traveler = b.user || b.traveler;
                const seats = b.seats ?? b.guests ?? 1;
                const amount =
                  b.totalAmount ?? Number(b.package?.price || 0) * seats;
                const isBusy = busyBookingId === b.id;

                return (
                  <tr key={b.id} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-white">
                        {traveler?.fullName || "Traveler"}
                      </p>
                      <p className="text-[11px] text-white/55">
                        {traveler?.email || "—"}
                      </p>
                      {traveler?.phone && (
                        <p className="text-[11px] text-white/55">
                          {traveler.phone}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-white">
                        {b.package?.title}
                      </p>
                      <p className="text-[11px] text-white/55">
                        Seats Left: {b.package?.availableSeat}/
                        {b.package?.maxSeats}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 font-medium">{seats}</td>
                    <td className="px-4 py-3.5 font-semibold text-[#00b87c]">
                      ৳{Number(amount).toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5 text-white/70">
                      {new Date(
                        b.travelDate || b.createdAt
                      ).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-[11px] font-semibold ${
                          b.status === "CONFIRMED"
                            ? "border-[#00b87c]/35 bg-[#00b87c]/10 text-[#00b87c]"
                            : b.status === "CANCELLED"
                            ? "border-rose-500/35 bg-rose-500/10 text-rose-300"
                            : "border-amber-500/35 bg-amber-500/10 text-amber-300"
                        }`}
                      >
                        <FiClock className="h-3 w-3" />
                        {b.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          disabled={isBusy || b.status === "CONFIRMED"}
                          onClick={() => handleBookingDecision(b.id, "ACCEPT")}
                          className="inline-flex items-center gap-1 rounded-xl bg-[#00b87c] px-3 py-1.5 text-xs font-semibold text-[#0b1010] hover:bg-[#00ca88] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <FiCheck className="h-3.5 w-3.5" />
                          Accept
                        </button>
                        <button
                          type="button"
                          disabled={isBusy || b.status === "CANCELLED"}
                          onClick={() => handleBookingDecision(b.id, "REJECT")}
                          className="inline-flex items-center gap-1 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <FiX className="h-3.5 w-3.5" />
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
