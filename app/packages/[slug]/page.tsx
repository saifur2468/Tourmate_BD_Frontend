"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  FiArrowLeft,
  FiCalendar,
  FiCheck,
  FiClock,
  FiMapPin,
  FiUsers,
} from "react-icons/fi";

export default function PackageDetailsPage() {
  const params = useParams();
  const slug = String(params.slug || "");

  const [travelDate, setTravelDate] = useState("");
  const [travelerCount, setTravelerCount] = useState(2);
  const [specialNote, setSpecialNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // API রেডি হলে GET /api/v1/packages/${slug} থেকে ফেচ করবেন
  const pkg = {
    id: "pkg-1",
    title: slug.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    division: "Chattogram Division",
    duration: "3 Days / 2 Nights",
    price: 6500,
    availableSeats: 12,
    places: ["Laboni Beach", "Himchari Waterfall", "Inani Beach", "Marine Drive"],
    itinerary: [
      {
        day: "Day 01",
        title: "Arrival & Beach Sunset",
        details: "কক্সবাজার পৌঁছানো, হোটেলে চেক-ইন এবং লাবণী ও সুগন্ধা বিচে সূর্যাস্ত উপভোগ।",
      },
      {
        day: "Day 02",
        title: "Marine Drive, Himchari & Inani",
        details: "সকালের নাশতার পর মেরিন ড্রাইভ রোড ধরে হিমছড়ি ও ইনানী বিচ ভ্রমণ।",
      },
      {
        day: "Day 03",
        title: "Shopping & Return",
        details: "স্থানীয় মার্কেটে কেনাকাটা, চেক-আউট এবং ঢাকার উদ্দেশ্যে যাত্রা।",
      },
    ],
    includes: [
      "AC Bus Up-Down Ticket",
      "2 Nights 3-Star Hotel Stay",
      "Daily Breakfast",
      "Local Sightseeing Transport",
      "Verified Tour Guide",
    ],
  };

  const totalCost = pkg.price * travelerCount;

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1"}/bookings`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            packageId: pkg.id,
            travelDate,
            travelerCount,
            specialNote,
          }),
        }
      );
      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Please login as a Traveler to book.");
      } else {
        setMessage("Booking request submitted successfully! Status: PENDING");
      }
    } catch {
      setMessage("Unable to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#121717] px-4 pb-20 pt-28 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-[#00b87c]"
        >
          <FiArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left: Details & Places */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-xl border border-white/10 bg-white/5 p-6">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#00b87c]">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#00b87c]/15 px-3 py-1">
                  <FiMapPin className="h-3.5 w-3.5" />
                  {pkg.division}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-white/80">
                  <FiClock className="h-3.5 w-3.5 text-[#00b87c]" />
                  {pkg.duration}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-white/80">
                  <FiUsers className="h-3.5 w-3.5 text-[#00b87c]" />
                  {pkg.availableSeats} seats left
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-bold text-white">{pkg.title}</h1>

              {/* Places You Will Visit */}
              <div className="mt-6">
                <h2 className="text-lg font-semibold text-white">
                  Places You Will Visit
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {pkg.places.map((place) => (
                    <span
                      key={place}
                      className="rounded-full border border-[#00b87c]/30 bg-[#00b87c]/10 px-3.5 py-1.5 text-xs font-medium text-[#00b87c]"
                    >
                      {place}
                    </span>
                  ))}
                </div>
              </div>

              {/* Included */}
              <div className="mt-6">
                <h2 className="text-lg font-semibold text-white">
                  What&apos;s Included
                </h2>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {pkg.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-white/80"
                    >
                      <FiCheck className="h-4 w-4 shrink-0 text-[#00b87c]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Day-wise Itinerary */}
            <div className="rounded-xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold text-white">
                Tour Itinerary
              </h2>
              <div className="mt-4 space-y-4">
                {pkg.itinerary.map((step) => (
                  <div
                    key={step.day}
                    className="rounded-xl border border-white/10 bg-[#121717]/70 p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#00b87c]">
                      {step.day} — {step.title}
                    </p>
                    <p className="mt-1.5 text-sm text-white/75">
                      {step.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking Card */}
          <div className="lg:col-span-1">
            <form
              onSubmit={handleBooking}
              className="sticky top-28 rounded-xl border border-white/10 bg-white/5 p-6 shadow-2xl"
            >
              <p className="text-xs uppercase tracking-wider text-white/50">
                Price per person
              </p>
              <p className="mt-1 text-3xl font-bold text-[#00b87c]">
                BDT {pkg.price.toLocaleString("en-BD")}
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-white/80">
                    <FiCalendar className="h-3.5 w-3.5 text-[#00b87c]" />
                    Travel Date
                  </label>
                  <input
                    type="date"
                    required
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c] [color-scheme:dark]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-white/80">
                    <FiUsers className="h-3.5 w-3.5 text-[#00b87c]" />
                    Number of Travelers
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={pkg.availableSeats}
                    value={travelerCount}
                    onChange={(e) => setTravelerCount(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/80">
                    Special Note (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={specialNote}
                    onChange={(e) => setSpecialNote(e.target.value)}
                    placeholder="Room preference, pickup point..."
                    className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white placeholder-white/40 outline-none focus:border-[#00b87c]"
                  />
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                <span className="text-white/70">Total Amount</span>
                <span className="text-lg font-bold text-white">
                  BDT {totalCost.toLocaleString("en-BD")}
                </span>
              </div>

              {message && (
                <p className="mt-3 rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/10 px-3 py-2 text-xs text-[#00b87c]">
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-5 w-full rounded-full bg-[#00b87c] py-3 text-sm font-semibold text-white transition-all hover:bg-[#00a06c] active:scale-95 disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Confirm Booking Request"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}