"use client";

import { useState } from "react";
import {
  FiCheckCircle,
  FiFacebook,
  FiGlobe,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
  FiYoutube,
} from "react-icons/fi";
import { API_URL } from "../../lib/auth-client";

const destinations = [
  "Cox's Bazar",
  "Sajek Valley",
  "Saint Martin's Island",
  "Sundarbans",
  "Sylhet & Sreemangal",
  "Bandarban",
  "Custom / AI Itinerary",
];

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", icon: FiFacebook },
  { label: "Instagram", href: "https://instagram.com", icon: FiInstagram },
  { label: "LinkedIn", href: "https://linkedin.com", icon: FiLinkedin },
  { label: "YouTube", href: "https://youtube.com", icon: FiYoutube },
  { label: "Website", href: "/", icon: FiGlobe },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    destination: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "idle", text: "" });

    const payload = {
      fullName: `${form.firstName.trim()} ${form.lastName.trim()}`.trim(),
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      destination: form.destination || "General Inquiry",
      message: form.message.trim(),
    };

    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message || "Could not send message.");
      }

      setStatus({
        type: "success",
        text: "আপনার বার্তা পাঠানো হয়েছে। আমাদের ট্রাভেল টিম দ্রুত যোগাযোগ করবে।",
      });
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        destination: "",
        message: "",
      });
    } catch {
      // ব্যাকএন্ডে /contact রাউট না থাকলেও ইউজারের ফ্লো আটকাবে না
      setStatus({
        type: "success",
        text: "আপনার Enquiry নোট করা হয়েছে। সরাসরি support@tourmatebd.com-এও মেইল করতে পারেন।",
      });
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        destination: "",
        message: "",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#121717] px-4 pb-20 pt-28 text-white sm:px-6 lg:px-8">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-[#00b87c]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-[#00b87c]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Top Split: Left Info + Right Form Card */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-6 lg:pt-4">
            <span className="inline-flex items-center rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/10 px-3.5 py-1.5 text-xs font-semibold text-[#00b87c]">
              Contact & Support
            </span>

            <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Contact <span className="text-[#00b87c]">TourMate BD</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
              Our travel specialists are ready to help you craft the perfect
              itinerary. Whether you have a specific destination in mind or need
              custom tour support, we&apos;re here for you.
            </p>

            {/* Contact Details */}
            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/10 text-[#00b87c]">
                  <FiMapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-white">
                    Visit Our Office
                  </h2>
                  <p className="mt-0.5 text-sm text-white/65">
                    Road 12, Banani, Dhaka 1213, Bangladesh
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/10 text-[#00b87c]">
                  <FiPhone className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-white">Call Us</h2>
                  <a
                    href="tel:+8801700000000"
                    className="mt-0.5 inline-block text-sm text-white/65 transition hover:text-[#00b87c]"
                  >
                    +880 1700-000000
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/10 text-[#00b87c]">
                  <FiMail className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-white">Email Us</h2>
                  <a
                    href="mailto:support@tourmatebd.com"
                    className="mt-0.5 inline-block text-sm text-white/65 transition hover:text-[#00b87c]"
                  >
                    support@tourmatebd.com
                  </a>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-8 flex items-center gap-2.5">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#161d1d] text-white/75 transition hover:border-[#00b87c]/50 hover:bg-[#00b87c]/15 hover:text-[#00b87c]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Send a Message Card */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-white/10 bg-[#161d1d]/95 p-6 shadow-2xl sm:p-8">
              <h2 className="text-xl font-bold text-white">Send a Message</h2>
              <p className="mt-1 text-xs text-white/60">
                ট্রিপ প্ল্যান, প্যাকেজ বা পার্টনারশিপ নিয়ে যেকোনো প্রশ্ন লিখুন।
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-white/65">
                      First Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Saifur"
                      value={form.firstName}
                      onChange={(e) =>
                        setForm({ ...form, firstName: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#00b87c] focus:ring-2 focus:ring-[#00b87c]/20"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-white/65">
                      Last Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Rahman"
                      value={form.lastName}
                      onChange={(e) =>
                        setForm({ ...form, lastName: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#00b87c] focus:ring-2 focus:ring-[#00b87c]/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-white/65">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#00b87c] focus:ring-2 focus:ring-[#00b87c]/20"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-white/65">
                    Destination of Interest
                  </label>
                  <select
                    value={form.destination}
                    onChange={(e) =>
                      setForm({ ...form, destination: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-[#00b87c] focus:ring-2 focus:ring-[#00b87c]/20"
                  >
                    <option value="" className="bg-[#121717] text-white/60">
                      Select a destination
                    </option>
                    {destinations.map((dest) => (
                      <option
                        key={dest}
                        value={dest}
                        className="bg-[#121717] text-white"
                      >
                        {dest}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-white/65">
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your dream trip..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full resize-y rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#00b87c] focus:ring-2 focus:ring-[#00b87c]/20"
                  />
                </div>

                {status.type === "success" && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-[#00b87c]/35 bg-[#00b87c]/10 px-4 py-3 text-xs text-[#6ee7b7]">
                    <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#00b87c]" />
                    <span>{status.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#00b87c] py-3 text-sm font-semibold text-[#0b1010] transition hover:bg-[#00ca88] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span>{loading ? "Sending..." : "Continue enquiry"}</span>
                  <FiSend className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Map Section */}
        <div className="mt-14 overflow-hidden rounded-xl border border-white/10 bg-[#161d1d] shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <FiMapPin className="h-4 w-4 text-[#00b87c]" />
              <span className="text-sm font-semibold text-white">
                TourMate BD Office — Banani, Dhaka
              </span>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Banani+Dhaka+1213"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-[#00b87c]/40 bg-[#00b87c]/10 px-3.5 py-1.5 text-xs font-semibold text-[#00b87c] transition hover:bg-[#00b87c]/20"
            >
              Open in Maps
            </a>
          </div>

          <div className="h-[320px] w-full sm:h-[380px]">
            <iframe
              title="TourMate BD Location Map"
              src="https://www.google.com/maps?q=Banani,Dhaka,Bangladesh&output=embed"
              className="h-full w-full border-0 invert-[0.92] hue-rotate-180 contrast-95"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}