"use client";

import {
  FiBriefcase,
  FiCalendar,
  FiCheckSquare,
  FiCreditCard,
  FiMapPin,
  FiUsers,
} from "react-icons/fi";
import RoleOverview from "../../components/RoleOverview";

export default function AdminOverviewPage() {
  return (
    <RoleOverview
      badge="Admin Control Panel"
      title="Platform Overview"
      subtitle="ইউজার ভেরিফিকেশন, প্যাকেজ অ্যাপ্রুভাল, বুকিং, পেমেন্ট ও অ্যানালিটিক্স নিয়ন্ত্রণ করুন।"
      stats={[
        { label: "Total Users", value: "0", hint: "All active roles", icon: FiUsers },
        { label: "Pending Packages", value: "0", hint: "Need approval", icon: FiCheckSquare },
        { label: "Total Bookings", value: "0", hint: "Platform-wide", icon: FiCalendar },
        { label: "Transactions", value: "৳0", hint: "Verified payments", icon: FiCreditCard },
      ]}
      actions={[
        {
          title: "Package Approval",
          desc: "অপারেটরদের পাঠানো ট্যুর প্যাকেজ Approve বা Reject করুন।",
          href: "/dashboard/admin/packages",
          icon: FiCheckSquare,
        },
        {
          title: "Operator Management",
          desc: "ট্যুর অপারেটর ভেরিফাই, অনুমোদন বা ব্লক করুন।",
          href: "/dashboard/admin/operators",
          icon: FiBriefcase,
        },
        {
          title: "Destination Management",
          desc: "ডেস্টিনেশন ও ক্যাটাগরি CRUD পরিচালনা করুন।",
          href: "/dashboard/admin/destinations",
          icon: FiMapPin,
        },
      ]}
    />
  );
}