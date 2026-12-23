"use client";

import type { IconType } from "react-icons";
import {
  FiAnchor,
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCompass,
  FiCpu,
  FiFeather,
  FiGlobe,
  FiMap,
  FiNavigation,
  FiShield,
  FiSun,
} from "react-icons/fi";

interface PartnerItem {
  name: string;
  icon: IconType;
  badgeBg: string;
  badgeText: string;
}

const topRowPartners: PartnerItem[] = [
  { name: "Swan Group", icon: FiFeather, badgeBg: "bg-sky-500/15", badgeText: "text-sky-300" },
  { name: "ACI Motors Limited", icon: FiCompass, badgeBg: "bg-[#00b87c]/15", badgeText: "text-[#00b87c]" },
  { name: "Banglalink", icon: FiGlobe, badgeBg: "bg-amber-500/15", badgeText: "text-amber-300" },
  { name: "National Academy for Planning", icon: FiBookOpen, badgeBg: "bg-indigo-500/15", badgeText: "text-indigo-300" },
  { name: "Bangladesh Institute of Admin", icon: FiAward, badgeBg: "bg-blue-500/15", badgeText: "text-blue-300" },
  { name: "Madina Group", icon: FiBriefcase, badgeBg: "bg-emerald-500/15", badgeText: "text-emerald-300" },
];

const bottomRowPartners: PartnerItem[] = [
  { name: "Bangladesh University of Eng", icon: FiCpu, badgeBg: "bg-rose-500/15", badgeText: "text-rose-300" },
  { name: "Bangladesh Lions Foundation", icon: FiShield, badgeBg: "bg-yellow-500/15", badgeText: "text-yellow-300" },
  { name: "LYCRA Brand", icon: FiSun, badgeBg: "bg-red-500/15", badgeText: "text-red-300" },
  { name: "Akij Group", icon: FiMap, badgeBg: "bg-teal-500/15", badgeText: "text-teal-300" },
  { name: "Sundarban Cruises", icon: FiAnchor, badgeBg: "bg-cyan-500/15", badgeText: "text-cyan-300" },
  { name: "Padma Voyages", icon: FiNavigation, badgeBg: "bg-purple-500/15", badgeText: "text-purple-300" },
];

function PartnerCard({ item }: { item: PartnerItem }) {
  const Icon = item.icon;

  return (
    <div className="group flex h-28 w-44 shrink-0 flex-col items-center justify-center rounded-xl border border-white/10 bg-[#161d1d] px-4 py-3 text-center transition duration-200 hover:border-[#00b87c]/50 hover:bg-[#1a2323] sm:h-32 sm:w-52">
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 ${item.badgeBg} ${item.badgeText} transition group-hover:scale-105`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <p className="mt-2.5 line-clamp-1 text-xs font-medium text-white/80 transition group-hover:text-white">
        {item.name}
      </p>
    </div>
  );
}

export default function PartnersSection() {
  const topLoop = [...topRowPartners, ...topRowPartners];
  const bottomLoop = [...bottomRowPartners, ...bottomRowPartners];

  return (
    <section className="overflow-hidden bg-[#121717] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        {/* <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#00b87c]" /> */}
        <h1 className="text-4xl font-serif text-green-400">Our Clients & partners </h1>
        <p className="text-sm text-white/70 sm:text-base mt-2">
          The teams, brands and institutions that hand us their travel — and keep coming back.
        </p>
      </div>

      <div className="relative mt-10 space-y-4">
        {/* Left & Right Fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#121717] to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#121717] to-transparent sm:w-28" />

        {/* Row 1: Left to Right */}
        <div className="overflow-hidden">
          <div className="flex w-max animate-marquee-left gap-4 px-2 hover:[animation-play-state:paused]">
            {topLoop.map((item, idx) => (
              <PartnerCard key={`top-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2: Right to Left */}
        <div className="overflow-hidden">
          <div className="flex w-max animate-marquee-right gap-4 px-2 hover:[animation-play-state:paused]">
            {bottomLoop.map((item, idx) => (
              <PartnerCard key={`bottom-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marqueeLeft {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes marqueeRight {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        .animate-marquee-left {
          animation: marqueeLeft 30s linear infinite;
        }
        .animate-marquee-right {
          animation: marqueeRight 34s linear infinite;
        }
      `}</style>
    </section>
  );
}