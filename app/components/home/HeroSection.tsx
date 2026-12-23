"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  FiCalendar,
  FiCompass,
  FiMapPin,
  FiSearch,
  FiUsers,
} from "react-icons/fi";

export default function HeroSection() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState("2");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination.trim()) params.set("search", destination.trim());
    if (date) params.set("date", date);
    if (travelers) params.set("travelers", travelers);

    router.push(`/packages?${params.toString()}`);
  };

  return (
   <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#121717] px-4 pt-28 pb-20 text-white sm:px-6 lg:px-8">
      {/* Background Image with Dark Gradient Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#121717]/85 via-[#121717]/65 to-[#121717]" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00b87c]/30 bg-[#00b87c]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#00b87c] backdrop-blur-sm">
          <FiCompass className="h-4 w-4" />
          Explore Bangladesh Like Never Before
        </div>

        {/* Heading */}
        <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          Discover Hidden Gems with{" "}
          <span className="text-[#00b87c]">TourMate BD</span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          কক্সবাজার, সাজেক, সেন্ট মার্টিন কিংবা সুন্দরবন—বিশ্বস্ত ট্যুর অপারেটর,
          ভেরিফায়েড গাইড এবং AI ট্রাভেল প্ল্যানারের সাথে সহজেই পরিকল্পনা ও বুক করুন আপনার পরবর্তী ভ্রমণ।
        </p>

        {/* Search Bar Card */}
        <form
          onSubmit={handleSearch}
          className="mx-auto mt-10 max-w-4xl rounded-xl border border-white/15 bg-[#121717]/80 p-3 shadow-2xl backdrop-blur-md sm:p-4"
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            {/* Destination */}
            <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-left">
              <FiMapPin className="h-5 w-5 shrink-0 text-[#00b87c]" />
              <div className="w-full">
                <label className="block text-[11px] font-medium uppercase tracking-wider text-white/50">
                  Destination
                </label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Cox's Bazar, Sajek..."
                  className="w-full bg-transparent text-sm text-white placeholder-white/40 outline-none"
                />
              </div>
            </div>

            {/* Date */}
            <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-left">
              <FiCalendar className="h-5 w-5 shrink-0 text-[#00b87c]" />
              <div className="w-full">
                <label className="block text-[11px] font-medium uppercase tracking-wider text-white/50">
                  Travel Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-transparent text-sm text-white outline-none [color-scheme:dark]"
                />
              </div>
            </div>

            {/* Travelers */}
            <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-left">
              <FiUsers className="h-5 w-5 shrink-0 text-[#00b87c]" />
              <div className="w-full">
                <label className="block text-[11px] font-medium uppercase tracking-wider text-white/50">
                  Travelers
                </label>
                <select
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                  className="w-full bg-transparent text-sm text-white outline-none"
                >
                  <option value="1" className="bg-[#121717] text-white">
                    1 Person
                  </option>
                  <option value="2" className="bg-[#121717] text-white">
                    2 Persons
                  </option>
                  <option value="4" className="bg-[#121717] text-white">
                    4 Persons
                  </option>
                  <option value="6" className="bg-[#121717] text-white">
                    6+ Group
                  </option>
                </select>
              </div>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="flex h-full min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#00b87c] px-6 text-sm font-semibold text-white transition-all hover:bg-[#00a06c] active:scale-95"
            >
              <FiSearch className="h-4 w-4" />
              Search Tours
            </button>
          </div>
        </form>

        {/* Secondary CTA */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm">
          <Link
            href="/destinations"
            className="text-white/80 underline-offset-4 transition-colors hover:text-[#00b87c] hover:underline"
          >
            Browse All Destinations
          </Link>
          <span className="text-white/30">•</span>
          <Link
            href="/ai-planner"
            className="font-medium text-[#00b87c] underline-offset-4 transition-colors hover:underline"
          >
            Try AI Travel Planner →
          </Link>
        </div>
      </div>
    </section>
  );
}