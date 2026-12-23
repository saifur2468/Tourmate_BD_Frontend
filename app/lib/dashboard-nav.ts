import type { IconType } from "react-icons";
import {
  FiBarChart2,
  FiBell,
  FiBriefcase,
  FiCalendar,
  FiCheckSquare,
  FiCompass,
  FiCpu,
  FiCreditCard,
  FiGrid,
  FiHeart,
  FiLayers,
  FiMapPin,
  FiPlusCircle,
  FiSettings,
  FiStar,
  FiToggleRight,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import type { UserRole } from "./auth-client";

export interface DashboardNavItem {
  label: string;
  href: string;
  icon: IconType;
}

export const DASHBOARD_NAV: Record<UserRole, DashboardNavItem[]> = {
  OPERATOR: [
    { label: "Overview", href: "/dashboard/operator", icon: FiGrid },
    { label: "Operator Profile", href: "/dashboard/operator/profile", icon: FiUser },
    { label: "My Tour Packages", href: "/dashboard/operator/mytourpackages", icon: FiBriefcase },
    { label: "Create Tour Package", href: "/dashboard/operator/createtourepackages", icon: FiPlusCircle },
    { label: "Manage Destinations", href: "/dashboard/operator/destinations", icon: FiMapPin },
    { label: "Manage Bookings", href: "/dashboard/operator/managebooking", icon: FiCalendar },
    { label: "Manage Tour Guides", href: "/dashboard/operator/guides", icon: FiUsers },
    { label: "Revenue Reports", href: "/dashboard/operator/reports", icon: FiBarChart2 },
    { label: "Notifications", href: "/dashboard/operator/notifications", icon: FiBell },
  ],

  TRAVELER: [
    { label: "Overview", href: "/dashboard/traveler", icon: FiGrid },
    { label: "My Profile", href: "/dashboard/traveler/profile", icon: FiUser },
    { label: "My Bookings", href: "/dashboard/traveler/bookings", icon: FiCalendar },
    { label: "My Wishlist", href: "/dashboard/traveler/wishlist", icon: FiHeart },
    { label: "Payment History", href: "/dashboard/traveler/payments", icon: FiCreditCard },
    { label: "My Reviews", href: "/dashboard/traveler/reviews", icon: FiStar },
    { label: "AI Travel Planner", href: "/dashboard/traveler/ai-planner", icon: FiCpu },
    { label: "Notifications", href: "/dashboard/traveler/notifications", icon: FiBell },
  ],

  GUIDE: [
    { label: "Overview", href: "/dashboard/guide", icon: FiGrid },
    { label: "Guide Profile", href: "/dashboard/guide/profile", icon: FiUser },
    { label: "Assigned Tours", href: "/dashboard/guide/tours", icon: FiCompass },
    { label: "Tour Schedule", href: "/dashboard/guide/schedule", icon: FiCalendar },
    { label: "Availability", href: "/dashboard/guide/availability", icon: FiToggleRight },
    { label: "Notifications", href: "/dashboard/guide/notifications", icon: FiBell },
  ],

  ADMIN: [
    { label: "Overview", href: "/dashboard/admin", icon: FiGrid },
    { label: "User Management", href: "/dashboard/admin/users", icon: FiUsers },
    { label: "Operator Management", href: "/dashboard/admin/operators", icon: FiBriefcase },
    { label: "Guide Management", href: "/dashboard/admin/guides", icon: FiCompass },
    { label: "Destination Management", href: "/dashboard/admin/destinations", icon: FiMapPin },
    { label: "Package Approval", href: "/dashboard/admin/packages", icon: FiCheckSquare },
    { label: "Booking Management", href: "/dashboard/admin/bookings", icon: FiCalendar },
    { label: "Payment Management", href: "/dashboard/admin/payments", icon: FiCreditCard },
    { label: "Review Management", href: "/dashboard/admin/reviews", icon: FiStar },
    { label: "Reports & Analytics", href: "/dashboard/admin/reports", icon: FiLayers },
    { label: "System Settings", href: "/dashboard/admin/settings", icon: FiSettings },
  ],
};

export const ROLE_LABELS: Record<UserRole, string> = {
  OPERATOR: "Tour Operator",
  TRAVELER: "Traveler",
  GUIDE: "Tour Guide",
  ADMIN: "Administrator",
};