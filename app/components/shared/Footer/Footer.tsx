import Link from "next/link";
import {
  FiCompass,
  FiMail,
  FiMapPin,
  FiPhone,
  FiFacebook,
  FiInstagram,
  FiYoutube,
  FiLinkedin,
} from "react-icons/fi";

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-white/10 bg-[#121717] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-xl font-bold tracking-tight text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00b87c] text-white">
                <FiCompass className="h-5 w-5" />
              </span>
              <span>
                TourMate <span className="text-[#00b87c]">BD</span>
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-white/70">
              Discover Bangladesh with trusted tour operators, verified local
              guides, seamless online booking, and AI-powered trip planning.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-[#00b87c] hover:text-[#00b87c]"
              >
                <FiFacebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-[#00b87c] hover:text-[#00b87c]"
              >
                <FiInstagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-[#00b87c] hover:text-[#00b87c]"
              >
                <FiYoutube className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-[#00b87c] hover:text-[#00b87c]"
              >
                <FiLinkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link href="/destinations" className="transition-colors hover:text-[#00b87c]">
                  All Destinations
                </Link>
              </li>
              <li>
                <Link href="/packages" className="transition-colors hover:text-[#00b87c]">
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link href="/ai-planner" className="transition-colors hover:text-[#00b87c]">
                  AI Travel Planner
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-[#00b87c]">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Top Spots
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link href="/destinations?search=Cox's+Bazar" className="transition-colors hover:text-[#00b87c]">
                  Cox&apos;s Bazar
                </Link>
              </li>
              <li>
                <Link href="/destinations?search=Sajek+Valley" className="transition-colors hover:text-[#00b87c]">
                  Sajek Valley
                </Link>
              </li>
              <li>
                <Link href="/destinations?search=Saint+Martin" className="transition-colors hover:text-[#00b87c]">
                  Saint Martin
                </Link>
              </li>
              <li>
                <Link href="/destinations?search=Sundarbans" className="transition-colors hover:text-[#00b87c]">
                  Sundarbans
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00b87c]" />
                <span>Banani, Dhaka 1213, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiPhone className="h-4 w-4 shrink-0 text-[#00b87c]" />
                <span>+880 1700-000000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiMail className="h-4 w-4 shrink-0 text-[#00b87c]" />
                <span>support@tourmatebd.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {currentYear} TourMate BD. All rights reserved.</p>

          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-[#00b87c]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#00b87c]">
              Terms of Service
            </Link>
            <Link href="/contact" className="transition-colors hover:text-[#00b87c]">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}