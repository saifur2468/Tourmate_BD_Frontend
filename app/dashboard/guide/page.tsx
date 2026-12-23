"use client";

import { FiBell, FiCalendar, FiCompass, FiToggleRight, FiUser } from "react-icons/fi";
import RoleOverview from "../../components/RoleOverview";

export default function GuideOverviewPage() {
  return (
    <RoleOverview
      badge="Tour Guide Panel"
      title="Your Assigned Tours"
      subtitle="নির্ধারিত ট্যুর শিডিউল দেখুন, অগ্রগতি আপডেট করুন এবং Availability ম্যানেজ করুন।"
      stats={[
        { label: "Assigned Tours", value: "0", hint: "Current assignments", icon: FiCompass },
        { label: "Upcoming Schedule", value: "0", hint: "Next 30 days", icon: FiCalendar },
        { label: "Availability", value: "Available", hint: "Toggle anytime", icon: FiToggleRight },
        { label: "Notifications", value: "0", hint: "Unread updates", icon: FiBell },
      ]}
      actions={[
        {
          title: "Assigned Tours",
          desc: "চলমান ও আসন্ন ট্যুরের অগ্রগতি আপডেট করুন।",
          href: "/dashboard/guide/tours",
          icon: FiCompass,
        },
        {
          title: "Availability Management",
          desc: "নতুন ট্যুরের জন্য নিজের স্ট্যাটাস অন/অফ করুন।",
          href: "/dashboard/guide/availability",
          icon: FiToggleRight,
        },
        {
          title: "Guide Profile",
          desc: "অভিজ্ঞতা, বায়ো ও ভাষার দক্ষতা আপডেট করুন।",
          href: "/dashboard/guide/profile",
          icon: FiUser,
        },
      ]}
    />
  );
}