
"use client";

import { useState } from "react";
import { FiMapPin, FiMinus, FiPlus } from "react-icons/fi";

const faqs = [
  {
    q: "TourMate BD থেকে কীভাবে ট্যুর প্যাকেজ বুক করব?",
    a: "পছন্দের প্যাকেজ সিলেক্ট করে তারিখ ও ভ্রমণকারীর সংখ্যা দিন, কুপন থাকলে প্রয়োগ করুন এবং অনলাইন পেমেন্ট সম্পন্ন করলেই আপনার বুকিং কনফার্ম হবে।",
  },
  {
    q: "ট্যুর অপারেটর ও লোকাল গাইডরা কি ভেরিফায়েড?",
    a: "হ্যাঁ, প্রতিটি Tour Operator ও Tour Guide অ্যাডমিন প্যানেল থেকে লাইসেন্স ও প্রোফাইল যাচাইয়ের পর প্ল্যাটফর্মে অনুমোদন পান।",
  },
  {
    q: "বুকিং ক্যান্সেল বা রিফান্ড পলিসি কী?",
    a: "ট্যুর শুরুর নির্দিষ্ট সময় আগে আপনার Traveler Dashboard থেকে নিয়ম অনুযায়ী বুকিং ক্যান্সেল করতে পারবেন। রিফান্ড পেমেন্ট মাধ্যম অনুযায়ী প্রসেস হয়।",
  },
  {
    q: "AI Travel Planner কীভাবে কাজ করে?",
    a: "আপনার বাজেট, গন্তব্য ও দিনের সংখ্যা দিলে আমাদের AI প্ল্যানার আপনাকে দিনভিত্তিক ট্রিপ আইটিনারারি ও খরচের আনুমানিক ধারণা তৈরি করে দেবে।",
  },
  {
    q: "পাসওয়ার্ড ভুলে গেলে কীভাবে অ্যাকাউন্ট রিকভার করব?",
    a: "Login পেজ থেকে Forgot Password-এ ক্লিক করে ইমেইল দিলে ৬-ডিজিটের OTP পাঠানো হবে, যা দিয়ে সহজেই নতুন পাসওয়ার্ড সেট করতে পারবেন।",
  },
  {
    q: "নতুন ট্যুর অপারেটর বা গাইড কীভাবে যুক্ত হতে পারে?",
    a: "Register পেজে গিয়ে Operator বা Guide রোল সিলেক্ট করে প্রয়োজনীয় তথ্য দিন; অ্যাডমিন ভেরিফিকেশনের পর ড্যাশবোর্ড থেকে প্যাকেজ বা শিডিউল পরিচালনা করা যাবে।",
  },
];

const TRAVEL_IMAGE_URL =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="bg-[#121717] px-4 py-16 text-white sm:px-6 sm:py-24 lg:px-8">

      {/* Professional FAQ Section Header */}
      <div className="mx-auto mb-12 max-w-3xl text-center">
        {/* <span className="inline-flex items-center rounded-full border border-[#00b87c]/30 bg-[#00b87c]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#00b87c]">
          Help Center
        </span> */}

        <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Frequently Asked{" "}
          <span className="text-[#00b87c]">Questions</span>
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">
          Everything you need to know about booking trips, verified tour
          guides, payments, and exploring Bangladesh with TourMate BD.
        </p>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">

        {/* Left Side: Travel Image */}
        <div className="lg:col-span-5">
          <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#161d1d] shadow-2xl">
            <img
              src={TRAVEL_IMAGE_URL}
              alt="Travelers exploring coastal and mountain destinations"
              className="h-[420px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[540px] lg:h-[620px]"
              loading="lazy"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121717]/85 via-transparent to-transparent" />

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#121717]/85 px-4 py-3 backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <FiMapPin className="h-4 w-4 shrink-0 text-[#00b87c]" />

                <div>
                  <p className="text-xs font-semibold text-white">
                    Guided Trips Across Bangladesh
                  </p>

                  <p className="text-[11px] text-white/60">
                    Verified operators, local guides & AI itineraries
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: FAQ Accordion */}
        <div className="lg:col-span-7 lg:pt-2">

          <div className="mt-4 border-t border-white/15">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div key={item.q} className="border-b border-white/15">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition hover:text-[#00b87c]"
                  >
                    <span className="text-base font-semibold text-white sm:text-lg">
                      {item.q}
                    </span>

                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-[#00b87c]">
                      {isOpen ? (
                        <FiMinus className="h-4 w-4" />
                      ) : (
                        <FiPlus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-white/70">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
