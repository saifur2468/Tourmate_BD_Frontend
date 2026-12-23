"use client";

import { FiCalendar, FiCpu, FiCreditCard, FiHeart, FiStar } from "react-icons/fi";
import RoleOverview from "../../components/RoleOverview";

export default function TravelerOverviewPage() {
  return (
    <RoleOverview
      badge="Traveler Panel"
      title="Plan Your Next Adventure"
      subtitle="আপনার বুকিং, উইশলিস্ট, পেমেন্ট হিস্ট্রি এবং AI Travel Planner এক জায়গায়।"
      stats={[
        { label: "My Bookings", value: "0", hint: "Upcoming & completed", icon: FiCalendar },
        { label: "Wishlist Items", value: "0", hint: "Saved packages", icon: FiHeart },
        { label: "Total Paid", value: "৳0", hint: "SSLCommerz / bKash", icon: FiCreditCard },
        { label: "My Reviews", value: "0", hint: "1–5 star ratings", icon: FiStar },
      ]}
      actions={[
        {
          title: "My Bookings",
          desc: "বুকিং ডিটেইলস, ইনভয়েস ও ক্যান্সেলেশন ম্যানেজ করুন।",
          href: "/dashboard/traveler/bookings",
          icon: FiCalendar,
        },
        {
          title: "AI Travel Planner",
          desc: "বাজেট ও সময় অনুযায়ী স্মার্ট ট্যুর প্ল্যান তৈরি করুন।",
          href: "/dashboard/traveler/ai-planner",
          icon: FiCpu,
        },
        {
          title: "My Wishlist",
          desc: "পছন্দের প্যাকেজ ও ডেস্টিনেশন দেখুন।",
          href: "/dashboard/traveler/wishlist",
          icon: FiHeart,
        },
      ]}
    />
  );
}