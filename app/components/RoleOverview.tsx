import Link from "next/link";
import type { IconType } from "react-icons";
import { FiArrowRight } from "react-icons/fi";

export interface StatCardItem {
  label: string;
  value: string;
  hint: string;
  icon: IconType;
}

export interface QuickActionItem {
  title: string;
  desc: string;
  href: string;
  icon: IconType;
}

export default function RoleOverview({
  badge,
  title,
  subtitle,
  stats,
  actions,
}: {
  badge: string;
  title: string;
  subtitle: string;
  stats: StatCardItem[];
  actions: QuickActionItem[];
}) {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-white/10 bg-[#161d1d] p-6">
        <span className="inline-flex rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/10 px-3 py-1 text-xs font-semibold text-[#00b87c]">
          {badge}
        </span>
        <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
          {title}
        </h2>
        <p className="mt-1.5 text-sm text-white/65">{subtitle}</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, hint, icon: Icon }) => (
          <div
            key={label}
            className="rounded-xl border border-white/10 bg-[#161d1d] p-5 transition hover:border-[#00b87c]/40"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-white/65">{label}</p>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00b87c]/10 text-[#00b87c]">
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-2xl font-bold text-white">{value}</p>
            <p className="mt-1 text-xs text-white/50">{hint}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-white/80">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {actions.map(({ title: aTitle, desc, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#161d1d] p-5 transition hover:border-[#00b87c]/50"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00b87c]/25 bg-[#00b87c]/10 text-[#00b87c]">
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="mt-4 text-base font-semibold text-white">
                  {aTitle}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-white/65">
                  {desc}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00b87c]">
                Open
                <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}