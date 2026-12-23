"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FiArrowRight,
  FiCheck,
  FiClock,
  FiMapPin,
  FiStar,
  FiUsers,
} from "react-icons/fi";

interface PackageCardItem {
  id: string;
  title: string;
  slug: string;
  division: string;
  badgeType: string;
  isTopChoice?: boolean;
  duration: string;
  places: string;
  minPeople: number;
  price: number;
  imageUrl: string;
  highlights: string[];
}

const filterTabs = [
  "All",
  "Chattogram",
  "Sylhet",
  "Khulna",
  "Rangamati",
  "Bandarban",
  "Barishal",
];

const samplePackages: PackageCardItem[] = [
  {
    id: "1",
    title: "Cox's Bazar Classic",
    slug: "coxs-bazar-classic",
    division: "Chattogram",
    badgeType: "Beach",
    isTopChoice: true,
    duration: "3 Days 2 Nights",
    places: "Laboni, Himchari & Inani Beach",
    minPeople: 2,
    price: 6500,
    imageUrl:
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=900&q=80",
    highlights: [
      "AC Bus / Pick-up & Drop-off",
      "Daily Breakfast at Hotel",
      "Professional Tour Guide",
    ],
  },
  {
    id: "2",
    title: "Sajek Cloud Kingdom",
    slug: "sajek-cloud-kingdom",
    division: "Rangamati",
    badgeType: "Hill",
    isTopChoice: true,
    duration: "2 Days 1 Night",
    places: "Sajek, Konglak & Alutila Cave",
    minPeople: 2,
    price: 4990,
    imageUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
    highlights: [
      "Chander Gari Reserve Transfer",
      "Resort Accommodation & Meals",
      "Local Experienced Guide",
    ],
  },
  {
    id: "3",
    title: "Saint Martin Escape",
    slug: "saint-martin-escape",
    division: "Chattogram",
    badgeType: "Island",
    duration: "3 Days 2 Nights",
    places: "Teknaf, Saint Martin & Chera Dwip",
    minPeople: 2,
    price: 8200,
    imageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    highlights: [
      "Up-Down Ship Ticket Included",
      "Beachfront Resort Stay",
      "BBQ Dinner & Breakfast",
    ],
  },
  {
    id: "4",
    title: "Sundarbans Eco Cruise",
    slug: "sundarbans-eco-cruise",
    division: "Khulna",
    badgeType: "Forest",
    duration: "3 Days 2 Nights",
    places: "Kotka, Karamjal & Hiron Point",
    minPeople: 4,
    price: 11500,
    imageUrl:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80",
    highlights: [
      "3 Days Luxury Vessel Stay",
      "All Meals & Snacks Included",
      "Forest Permit & Armed Guard",
    ],
  },
];

export default function FeaturedDestinations() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredPackages =
    activeTab === "All"
      ? samplePackages
      : samplePackages.filter((pkg) => pkg.division === activeTab);

  return (
    <section className="bg-[#121717] px-4 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#00b87c] sm:text-4xl">
            Find Your Perfect Getaway
          </h2>
          <p className="mt-2.5 text-sm text-white/70 sm:text-base">
            Explore our ready-made Bangladesh tour packages or pick a destination
            to match your travel style and budget.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? "border-[#00b87c] bg-[#00b87c] text-white"
                    : "border-white/10 bg-white/5 text-white/75 hover:border-[#00b87c]/50 hover:text-white"
                }`}
              >
                {tab === "All" ? "All Destinations" : tab}
              </button>
            );
          })}
        </div>

        {/* 4-Column Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-[#00b87c]/50 hover:shadow-xl hover:shadow-[#00b87c]/10"
            >
              {/* Card Image */}
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src={pkg.imageUrl}
                  alt={pkg.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121717]/80 via-transparent to-transparent" />

                {/* Top Choice Badge */}
                {pkg.isTopChoice && (
                  <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[#00b87c] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                    <FiStar className="h-3 w-3 fill-white" />
                    Top Choice
                  </span>
                )}

                {/* Bottom Left Category Pill */}
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#121717]">
                  {pkg.badgeType}
                </span>

                {/* Bottom Right Duration Pill */}
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#121717]/85 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                  <FiClock className="h-3 w-3 text-[#00b87c]" />
                  {pkg.duration}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start gap-1.5 text-xs font-medium text-[#00b87c]">
                  <FiMapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span className="line-clamp-1">{pkg.places}</span>
                </div>

                <span className="mt-2 inline-flex w-fit items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-white/75">
                  <FiUsers className="h-3 w-3 text-[#00b87c]" />
                  Min {pkg.minPeople} people
                </span>

                <h3 className="mt-2.5 text-lg font-bold text-white transition-colors group-hover:text-[#00b87c]">
                  {pkg.title}
                </h3>

                {/* Highlights */}
                <ul className="mt-3 space-y-1.5 border-t border-white/10 pt-3">
                  {pkg.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-white/75"
                    >
                      <FiCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00b87c]" />
                      <span className="line-clamp-1">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Price & Details Button */}
                <div className="mt-auto flex items-end justify-between pt-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-white/50">
                      Starting From
                    </p>
                    <p className="text-base font-bold text-white">
                      BDT {pkg.price.toLocaleString("en-BD")}.00
                    </p>
                  </div>

                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[#00b87c]/30 bg-[#00b87c]/15 px-3.5 py-1.5 text-xs font-semibold text-[#00b87c] transition-all hover:bg-[#00b87c] hover:text-white"
                  >
                    Details
                    <FiArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPackages.length === 0 && (
          <div className="mt-8 rounded-xl border border-white/10 bg-white/5 py-12 text-center text-sm text-white/60">
            No packages found for {activeTab} yet.
          </div>
        )}
      </div>
    </section>
  );
}