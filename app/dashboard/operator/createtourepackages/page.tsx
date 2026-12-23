"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  FiAlertCircle,
  FiArrowLeft,
  FiCheckCircle,
  FiPackage,
  FiPlus,
  FiSave,
} from "react-icons/fi";
import { API_URL, getAccessToken } from "../../../lib/auth-client";

interface DestinationOption {
  id: string;
  name: string;
}

interface ItineraryDraft {
  dayNumber: number;
  title: string;
  description: string;
  meals: string;
  accommodation: string;
}

function getAuthHeaders(): HeadersInit {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export default function CreateTourPackagePage() {
  const router = useRouter();
  const [destinations, setDestinations] = useState<DestinationOption[]>([]);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const [form, setForm] = useState({
    destinationId: "",
    title: "",
    summary: "",
    description: "",
    price: "",
    durationDays: "3",
    maxSeats: "20",
    availableSeat: "20",
    imageUrl: "",
    isActive: true,
    itineraries: [
      {
        dayNumber: 1,
        title: "Arrival & Check-in",
        description: "",
        meals: "Lunch, Dinner",
        accommodation: "",
      },
    ] as ItineraryDraft[],
  });

  useEffect(() => {
    const loadDestinations = async () => {
      try {
        const res = await fetch(`${API_URL}/packages/destinations`, {
          credentials: "include",
          cache: "no-store",
          headers: getAuthHeaders(),
        });
        const json = await res.json();
        if (res.ok) {
          const list: DestinationOption[] = json.data || [];
          setDestinations(list);
          if (list.length > 0) {
            setForm((prev) => ({ ...prev, destinationId: list[0].id }));
          }
        }
      } catch {
        // ignore destination fetch error until submit
      }
    };
    loadDestinations();
  }, []);

  const addDay = () => {
    setForm((prev) => ({
      ...prev,
      itineraries: [
        ...prev.itineraries,
        {
          dayNumber: prev.itineraries.length + 1,
          title: "",
          description: "",
          meals: "",
          accommodation: "",
        },
      ],
    }));
  };

  const removeDay = (index: number) => {
    setForm((prev) => ({
      ...prev,
      itineraries: prev.itineraries
        .filter((_, idx) => idx !== index)
        .map((item, idx) => ({ ...item, dayNumber: idx + 1 })),
    }));
  };

  const updateDay = (
    index: number,
    field: keyof ItineraryDraft,
    value: string | number
  ) => {
    setForm((prev) => {
      const next = [...prev.itineraries];
      next[index] = { ...next[index], [field]: value };
      return { ...prev, itineraries: next };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg({ type: "idle", text: "" });

    const payload = {
      destinationId: form.destinationId,
      title: form.title.trim(),
      summary: form.summary.trim() || undefined,
      description: form.description.trim() || undefined,
      price: Number(form.price),
      durationDays: Number(form.durationDays),
      maxSeats: Number(form.maxSeats),
      availableSeat: Number(form.availableSeat),
      isActive: form.isActive,
      images: form.imageUrl.trim()
        ? [
            {
              url: form.imageUrl.trim(),
              altText: form.title.trim(),
              isPrimary: true,
            },
          ]
        : [],
      itineraries: form.itineraries.filter((item) => item.title.trim()),
    };

    try {
      const res = await fetch(`${API_URL}/packages`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok) {
        setStatusMsg({
          type: "error",
          text: json.message || "Failed to create tour package.",
        });
        return;
      }

      setStatusMsg({
        type: "success",
        text: "নতুন ট্যুর প্যাকেজ তৈরি হয়েছে! My Tour Packages-এ পাঠানো হচ্ছে...",
      });
      setTimeout(() => {
        router.push("/dashboard/operator/packages");
      }, 800);
    } catch {
      setStatusMsg({
        type: "error",
        text: "Server error while creating package.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#161d1d] p-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/10 px-3 py-1 text-xs font-semibold text-[#00b87c]">
            <FiPackage className="h-3.5 w-3.5" />
            Create Tour Package
          </span>
          <h2 className="mt-3 text-2xl font-bold text-white">
            Create New Tour Package
          </h2>
          <p className="mt-1 text-sm text-white/65">
            প্যাকেজের তথ্য, কভার ছবি ও দিনভিত্তিক আইটিনারারি যুক্ত করে পাবলিশের জন্য পাঠান।
          </p>
        </div>

        <Link
          href="/dashboard/operator/packages"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#121717] px-4 py-2 text-xs font-semibold text-white/80 hover:text-white"
        >
          <FiArrowLeft className="h-4 w-4" />
          Back to My Tour Packages
        </Link>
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

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border border-white/10 bg-[#161d1d] p-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <label className="mb-1.5 block text-xs font-medium text-white/75">
              Package Title
            </label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Cox's Bazar & Saint Martin 3D/2N"
              className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/75">
              Destination
            </label>
            <select
              required
              value={form.destinationId}
              onChange={(e) =>
                setForm({ ...form, destinationId: e.target.value })
              }
              className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c]"
            >
              <option value="">Select destination</option>
              {destinations.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/75">
              Price (BDT)
            </label>
            <input
              required
              type="number"
              min="1"
              step="0.01"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="8500"
              className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/75">
              Duration (Days)
            </label>
            <input
              required
              type="number"
              min="1"
              value={form.durationDays}
              onChange={(e) =>
                setForm({ ...form, durationDays: e.target.value })
              }
              className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/75">
                Max Seats
              </label>
              <input
                required
                type="number"
                min="1"
                value={form.maxSeats}
                onChange={(e) => setForm({ ...form, maxSeats: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/75">
                Available
              </label>
              <input
                required
                type="number"
                min="0"
                value={form.availableSeat}
                onChange={(e) =>
                  setForm({ ...form, availableSeat: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c]"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/75">
              Cover Image URL (Optional)
            </label>
            <input
              type="url"
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/75">
              Short Summary
            </label>
            <input
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              placeholder="Beach resort, transport & breakfast included"
              className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c]"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-white/75">
            Description
          </label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="প্যাকেজের বিস্তারিত তথ্য..."
            className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c]"
          />
        </div>

        {/* Day-wise Itinerary Builder */}
        <div className="space-y-3 border-t border-white/10 pt-5">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-white">
              Day-wise Itinerary
            </h4>
            <button
              type="button"
              onClick={addDay}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#00b87c]/40 bg-[#00b87c]/10 px-3 py-1.5 text-xs font-semibold text-[#00b87c] hover:bg-[#00b87c]/20"
            >
              <FiPlus className="h-3.5 w-3.5" />
              Add Day
            </button>
          </div>

          <div className="space-y-3">
            {form.itineraries.map((day, index) => (
              <div
                key={index}
                className="space-y-3 rounded-xl border border-white/10 bg-[#121717] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#00b87c]">
                    Day {day.dayNumber}
                  </span>
                  {form.itineraries.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeDay(index)}
                      className="text-xs text-rose-400 hover:text-rose-300"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    value={day.title}
                    onChange={(e) => updateDay(index, "title", e.target.value)}
                    placeholder="Day title (e.g., Beach & Sunset)"
                    className="rounded-xl border border-white/10 bg-[#161d1d] px-3 py-2 text-xs text-white outline-none focus:border-[#00b87c]"
                  />
                  <input
                    value={day.meals}
                    onChange={(e) => updateDay(index, "meals", e.target.value)}
                    placeholder="Meals (e.g., Breakfast, Lunch)"
                    className="rounded-xl border border-white/10 bg-[#161d1d] px-3 py-2 text-xs text-white outline-none focus:border-[#00b87c]"
                  />
                  <input
                    value={day.accommodation}
                    onChange={(e) =>
                      updateDay(index, "accommodation", e.target.value)
                    }
                    placeholder="Hotel / Resort"
                    className="rounded-xl border border-white/10 bg-[#161d1d] px-3 py-2 text-xs text-white outline-none focus:border-[#00b87c]"
                  />
                </div>

                <textarea
                  rows={2}
                  value={day.description}
                  onChange={(e) =>
                    updateDay(index, "description", e.target.value)
                  }
                  placeholder="Day activities & notes..."
                  className="w-full rounded-xl border border-white/10 bg-[#161d1d] px-3 py-2 text-xs text-white outline-none focus:border-[#00b87c]"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <label className="flex items-center gap-2 text-xs text-white/75">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="rounded accent-[#00b87c]"
            />
            Active Package
          </label>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#00b87c] px-5 py-2.5 text-sm font-semibold text-[#0b1010] hover:bg-[#00ca88] disabled:opacity-50"
          >
            <FiSave className="h-4 w-4" />
            <span>{saving ? "Creating..." : "Create Package"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}