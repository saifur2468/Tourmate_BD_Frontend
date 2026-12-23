import Link from "next/link";
import {
  FiArrowRight,
  FiAward,
  FiBriefcase,
  FiCompass,
  FiCpu,
  FiMapPin,
  FiShield,
  FiUsers,
} from "react-icons/fi";

const stats = [
  { value: "64+", label: "Districts Covered" },
  { value: "4 Roles", label: "Traveler, Operator, Guide, Admin" },
  { value: "24/7", label: "AI Trip Planning" },
  { value: "100%", label: "Verified Booking Flow" },
];

const pillars = [
  {
    title: "Verified Tour Operators",
    description:
      "লাইসেন্স ও প্রোফাইল যাচাইকৃত অপারেটরদের কাছ থেকে সরাসরি প্যাকেজ তৈরি, ম্যানেজ ও বুক করার সুবিধা।",
    icon: FiBriefcase,
  },
  {
    title: "Trusted Local Guides",
    description:
      "অভিজ্ঞতা ও ভাষা অনুযায়ী লোকাল গাইড যুক্ত হয়ে পাহাড়, হাওর, উপকূল বা হেরিটেজ ট্রিপকে করে তোলে নিরাপদ।",
    icon: FiUsers,
  },
  {
    title: "AI-Powered Itinerary",
    description:
      "বাজেট, সময় ও পছন্দের গন্তব্য অনুযায়ী স্মার্ট ভ্রমণ পরিকল্পনা—যাতে বুকিংয়ের আগেই পরিষ্কার ধারণা পাওয়া যায়।",
    icon: FiCpu,
  },
  {
    title: "Role-Based Security",
    description:
      "JWT অথেন্টিকেশন, OTP পাসওয়ার্ড রিসেট এবং আলাদা ড্যাশবোর্ডের মাধ্যমে প্রতিটি রোলের ডেটা সুরক্ষিত।",
    icon: FiShield,
  },
];

const destinations = [
  "Cox's Bazar",
  "Sajek Valley",
  "Saint Martin's Island",
  "Sundarbans",
  "Sylhet & Sreemangal",
  "Bandarban",
];

export default function AboutPage() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#121717] px-4 pb-20 pt-28 text-white sm:px-6 lg:px-8">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-[#00b87c]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 rounded-full bg-[#00b87c]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-14">
        {/* Hero Split */}
        <div className="grid grid-cols-1 items-center gap-8 rounded-xl border border-white/10 bg-[#161d1d]/95 p-6 shadow-2xl sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/10 px-3.5 py-1.5 text-xs font-semibold text-[#00b87c]">
              <FiCompass className="h-4 w-4" />
              About TourMate BD
            </span>

            <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              বাংলাদেশ ঘোরার{" "}
              <span className="text-[#00b87c]">সবচেয়ে নির্ভরযোগ্য</span> প্ল্যাটফর্ম
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
              TourMate BD ভ্রমণকারী, ট্যুর অপারেটর এবং লোকাল গাইডদের একটি
              সমন্বিত ইকোসিস্টেমে নিয়ে আসে। সহজ বুকিং, স্বচ্ছ প্যাকেজ তথ্য আর
              AI-সহায়ক পরিকল্পনা দিয়ে দেশের প্রতিটি প্রান্তের ভ্রমণকে আরও
              গোছানো করাই আমাদের লক্ষ্য।
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-[#00b87c] px-5 py-3 text-sm font-semibold text-[#0b1010] transition hover:bg-[#00ca88]"
              >
                <span>Get Started</span>
                <FiArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#121717] px-5 py-3 text-sm font-semibold text-white transition hover:border-[#00b87c]/50 hover:text-[#00b87c]"
              >
                <span>Contact Team</span>
              </Link>
            </div>
          </div>

          {/* Mission Highlight Card */}
          <div className="rounded-xl border border-white/10 bg-gradient-to-b from-[#00b87c]/15 via-[#121717] to-[#121717] p-6 lg:col-span-5">
            <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#00b87c]">
              <FiAward className="h-4 w-4" />
              Our Mission
            </div>
            <h2 className="mt-3 text-xl font-bold text-white">
              নিরাপদ, স্বচ্ছ ও স্মার্ট ভ্রমণ অভিজ্ঞতা
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-white/70">
              হঠাৎ ট্যুর প্ল্যান থেকে শুরু করে গ্রুপ এক্সপিডিশন—সব ক্ষেত্রেই
              ভ্রমণকারীরা যেন সঠিক গাইড ও অপারেটর খুঁজে পান, সেটাই আমাদের মূল
              ফোকাস।
            </p>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-xs font-medium text-white/60">
                Popular Destinations
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {destinations.map((spot) => (
                  <span
                    key={spot}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/80"
                  >
                    <FiMapPin className="h-3.5 w-3.5 text-[#00b87c]" />
                    {spot}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/10 bg-[#161d1d] p-5 shadow-xl"
            >
              <p className="text-2xl font-bold text-[#00b87c] sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-white/70 sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Core Pillars */}
        <div>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#00b87c]">
                Why TourMate BD
              </p>
              <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
                আমাদের মূল ভিত্তি
              </h2>
            </div>
            <p className="max-w-md text-xs text-white/65 sm:text-sm">
              প্রতিটি রোলের কাজের ধরন মাথায় রেখে ড্যাশবোর্ড ও বুকিং ফ্লো সাজানো
              হয়েছে।
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {pillars.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="rounded-xl border border-white/10 bg-[#161d1d]/95 p-6 transition hover:border-[#00b87c]/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/10 text-[#00b87c]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}