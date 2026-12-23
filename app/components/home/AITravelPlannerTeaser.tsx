import Link from "next/link";
import {
  FiArrowRight,
  FiCalendar,
  FiCheck,
  FiCompass,
  FiCpu,
  FiDollarSign,
  FiMapPin,
  FiUsers,
} from "react-icons/fi";

const features = [
  "আপনার বাজেট ও দিনের সংখ্যা অনুযায়ী দিনভিত্তিক ইটিনারারি তৈরি",
  "সম্ভাব্য খরচ (যাতায়াত, হোটেল, খাবার) এর স্বয়ংক্রিয় হিসাব",
  "পছন্দ অনুযায়ী সেরা দর্শনীয় স্থান ও উপযুক্ত ট্যুর প্যাকেজের সাজেশন",
  "এক ক্লিকেই প্রস্তাবিত প্ল্যান থেকে সরাসরি বুকিং করার সুবিধা",
];

export default function AITravelPlannerTeaser() {
  return (
    <section className=" bg-[#121717] px-4 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#00b87c]/10 via-white/5 to-[#121717] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            {/* Left: Copy & CTA */}
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#00b87c]/30 bg-[#00b87c]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00b87c]">
                <FiCpu className="h-3.5 w-3.5" />
                AI-Powered Smart Planning
              </div>

              <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                Plan Your Dream Trip in Seconds with{" "}
                <span className="text-[#00b87c]">AI Travel Planner</span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                কোথায় যাবেন আর কত খরচ হবে তা নিয়ে আর ভাবতে হবে না। শুধু গন্তব্য,
                বাজেট ও সময় বলে দিন—আমাদের AI আপনার জন্য সাজিয়ে দেবে পারফেক্ট
                ভ্রমণ পরিকল্পনা।
              </p>

              {/* Feature Checklist */}
              <ul className="mt-6 space-y-3">
                {features.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-white/85"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00b87c]/20 text-[#00b87c]">
                      <FiCheck className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/ai-planner"
                  className="inline-flex items-center gap-2 rounded-full bg-[#00b87c] px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-[#00a06c] active:scale-95"
                >
                  Try AI Planner Free
                  <FiArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#00b87c] hover:text-[#00b87c]"
                >
                  Browse Packages
                </Link>
              </div>
            </div>

            {/* Right: Mock AI Output Preview Card */}
            <div className="rounded-xl border border-white/15 bg-[#121717]/90 p-5 shadow-2xl backdrop-blur-md sm:p-6">
              {/* Prompt Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00b87c]/20 text-[#00b87c]">
                    <FiCompass className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      TourMate AI Preview
                    </p>
                    <p className="text-xs text-white/50">
                      Sample generated itinerary
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#00b87c]/15 px-3 py-1 text-[11px] font-semibold text-[#00b87c]">
                  Generated
                </span>
              </div>

              {/* Quick Input Tags */}
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white/80">
                  <FiMapPin className="h-3.5 w-3.5 text-[#00b87c]" />
                  Sajek Valley
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white/80">
                  <FiCalendar className="h-3.5 w-3.5 text-[#00b87c]" />
                  3 Days / 2 Nights
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white/80">
                  <FiUsers className="h-3.5 w-3.5 text-[#00b87c]" />
                  2 Persons
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white/80">
                  <FiDollarSign className="h-3.5 w-3.5 text-[#00b87c]" />
                  ৳12,000 Budget
                </span>
              </div>

              {/* Sample Days */}
              <div className="mt-5 space-y-3">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#00b87c]">
                    Day 01 — Journey & Sunset
                  </p>
                  <p className="mt-1 text-sm text-white/80">
                    খাগড়াছড়ি থেকে চান্দের গাড়িতে সাজেক পৌঁছানো, রিসোর্ট চেক-ইন এবং
                    হেলিপ্যাড থেকে সূর্যাস্ত উপভোগ।
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#00b87c]">
                    Day 02 — Konglak & Clouds
                  </p>
                  <p className="mt-1 text-sm text-white/80">
                    ভোরে মেঘের রাজ্য দর্শন, কংলাক পাহাড় ট্রেকিং, লুসাই হেরিটেজ ভিলেজ
                    এবং স্থানীয় আদিবাসী খাবার।
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/10 px-4 py-3 text-sm">
                  <span className="text-white/80">Estimated Total Cost</span>
                  <span className="font-bold text-[#00b87c]">
                    ৳10,800 – ৳11,500
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}