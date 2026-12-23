import Link from "next/link";
import {
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiCompass,
  FiCreditCard,
  FiSearch,
} from "react-icons/fi";

const steps = [
  {
    step: "01",
    title: "Explore Destinations",
    description:
      "বাংলাদেশের জনপ্রিয় দর্শনীয় স্থান ও ভেরিফায়েড ট্যুর অপারেটরদের প্যাকেজ খুঁজুন এবং দাম ও সুবিধা তুলনা করুন।",
    icon: FiSearch,
  },
  {
    step: "02",
    title: "Select Date & Seats",
    description:
      "পছন্দের প্যাকেজে ক্লিক করে ভ্রমণের তারিখ, ভ্রমণকারীর সংখ্যা ও দিনভিত্তিক ইটিনারারি দেখে সিট নির্বাচন করুন।",
    icon: FiCalendar,
  },
  {
    step: "03",
    title: "Secure Booking & Pay",
    description:
      "কুপন কোড থাকলে প্রয়োগ করুন এবং SSLCommerz বা bKash-এর মাধ্যমে নিরাপদে অনলাইন পেমেন্ট সম্পন্ন করুন।",
    icon: FiCreditCard,
  },
  {
    step: "04",
    title: "Enjoy Your Trip",
    description:
      "অপারেটর বুকিং কনফার্ম ও গাইড অ্যাসাইন করলে নির্ধারিত দিনে নিশ্চিন্তে ভ্রমণ করুন এবং শেষে রিভিউ দিন।",
    icon: FiCheckCircle,
  },
];

export default function HowItWorks() {
  return (
    <section className=" bg-[#121717] px-4 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#00b87c]/30 bg-[#00b87c]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00b87c]">
            <FiCompass className="h-3.5 w-3.5" />
            Simple Process
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            How <span className="text-[#00b87c]">TourMate BD</span> Works
          </h2>
          <p className="mt-3 text-sm text-white/70 sm:text-base">
            মাত্র ৪টি সহজ ধাপে পরিকল্পনা থেকে শুরু করে বুকিং ও পেমেন্ট—সবকিছুই এখন এক
            প্ল্যাটফর্মে।
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="group relative rounded-xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00b87c]/50 hover:shadow-xl hover:shadow-[#00b87c]/10"
              >
                {/* Step Number */}
                <span className="absolute right-5 top-5 text-3xl font-bold text-white/10 transition-colors group-hover:text-[#00b87c]/25">
                  {item.step}
                </span>

                {/* Icon Badge */}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#00b87c]/15 text-[#00b87c] transition-colors group-hover:bg-[#00b87c] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>

                {/* Title & Description */}
                <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-[#00b87c]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 rounded-full bg-[#00b87c] px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-[#00a06c] active:scale-95"
          >
            Start Exploring Tours
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}