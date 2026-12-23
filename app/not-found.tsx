import Link from "next/link";
import { FiCompass, FiHome, FiMap } from "react-icons/fi";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-[#121717] px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-xl rounded-xl border border-white/10 bg-white/5 p-8 text-center shadow-2xl backdrop-blur-md sm:p-12">
        {/* Icon Badge */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-[#00b87c]/15 text-[#00b87c]">
          <FiCompass className="h-8 w-8" />
        </div>

        {/* 404 Code */}
        <p className="text-sm font-semibold uppercase tracking-widest text-[#00b87c]">
          Error 404
        </p>

        {/* Heading */}
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Oops! Page Not Found
        </h1>

        {/* Subtitle */}
        <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
          মনে হচ্ছে আপনি ভুল কোনো রুটে চলে এসেছেন অথবা এই পেজটি সরিয়ে ফেলা হয়েছে।
          চিন্তা নেই, নিচের বাটনগুলো থেকে আবার যাত্রা শুরু করুন।
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#00b87c] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#00a06c] active:scale-95 sm:w-auto"
          >
            <FiHome className="h-4 w-4" />
            Back to Home
          </Link>

          <Link
            href="/destinations"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#00b87c] hover:text-[#00b87c] sm:w-auto"
          >
            <FiMap className="h-4 w-4" />
            Explore Destinations
          </Link>
        </div>
      </div>
    </section>
  );
}