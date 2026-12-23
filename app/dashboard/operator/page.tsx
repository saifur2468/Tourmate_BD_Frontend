"use client";

import {
  FiBarChart2,
  FiBriefcase,
  FiCalendar,
  FiPlusCircle,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import RoleOverview from "../../components/RoleOverview";

export default function OperatorOverviewPage() {
  return (
    <RoleOverview
      badge="Tour Operator Panel"
      title="Welcome back, Operator"
      subtitle="প্যাকেজ তৈরি, বুকিং অনুমোদন, গাইড নিয়োগ এবং রেভিনিউ রিপোর্ট এখান থেকে ম্যানেজ করুন।"
      stats={[
        { label: "Total Packages", value: "0", hint: "Published & pending", icon: FiBriefcase },
        { label: "Booking Requests", value: "0", hint: "Awaiting confirmation", icon: FiCalendar },
        { label: "Assigned Guides", value: "0", hint: "Active tour guides", icon: FiUsers },
        { label: "Total Revenue", value: "৳0", hint: "Confirmed bookings", icon: FiBarChart2 },
      ]}
      actions={[
        {
          title: "Create Tour Package",
          desc: "দাম, আসন, তারিখ, Cloudinary ছবি ও দিনভিত্তিক Itinerary যুক্ত করুন।",
          href: "/dashboard/operator/packages/create",
          icon: FiPlusCircle,
        },
        {
          title: "Manage Bookings",
          desc: "নতুন বুকিং রিকোয়েস্ট Confirm বা Reject করুন।",
          href: "/dashboard/operator/bookings",
          icon: FiCalendar,
        },
        {
          title: "Operator Profile",
          desc: "কোম্পানির তথ্য, লাইসেন্স ও ভেরিফিকেশন স্ট্যাটাস আপডেট করুন।",
          href: "/dashboard/operator/profile",
          icon: FiUser,
        },
      ]}
    />
  );
}