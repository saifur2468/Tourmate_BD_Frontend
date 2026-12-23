import Link from "next/link";
import {
  FiArrowRight,
  FiClock,
  FiMapPin,
  FiStar,
  FiUsers,
  FiTag,
} from "react-icons/fi";

interface TourPackageItem {
  id: string;
  title: string;
  slug: string;
  destination: string;
  durationDays: number;
  price: number;
  availableSeat: number;
  rating: number;
  reviewsCount: number;
  operatorName: string;
  imageUrl: string;
}

const popularPackages: TourPackageItem[] = [
  {
    id: "1",
    title: "Cox's Bazar Relax & Beach Escape",
    slug: "coxs-bazar-relax-beach-escape",
    destination: "Cox's Bazar",
    durationDays: 3,
    price: 6500,
    availableSeat: 8,
    rating: 4.8,
    reviewsCount: 42,
    operatorName: "WaveLine Tours BD",
    imageUrl:
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "2",
    title: "Sajek Valley Cloud Kingdom Trip",
    slug: "sajek-valley-cloud-kingdom-trip",
    destination: "Sajek Valley",
    durationDays: 2,
    price: 4990,
    availableSeat: 5,
    rating: 4.9,
    reviewsCount: 68,
    operatorName: "HillTrack Expeditions",
    imageUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "3",
    title: "Saint Martin Coral Island Adventure",
    slug: "saint-martin-coral-island-adventure",
    destination: "Saint Martin",
    durationDays: 3,
    price: 8200,
    availableSeat: 6,
    rating: 4.7,
    reviewsCount: 35,
    operatorName: "BlueCoral Travels",
    imageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "4",
    title: "Sundarbans Mangrove River Cruise",
    slug: "sundarbans-mangrove-river-cruise",
    destination: "Sundarbans",
    durationDays: 3,
    price: 11500,
    availableSeat: 10,
    rating: 4.8,
    reviewsCount: 29,
    operatorName: "Bengal Eco Cruises",
    imageUrl:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "5",
    title: "Sylhet & Sreemangal Tea Garden Tour",
    slug: "sylhet-sreemangal-tea-garden-tour",
    destination: "Sylhet",
    durationDays: 2,
    price: 4500,
    availableSeat: 12,
    rating: 4.6,
    reviewsCount: 51,
    operatorName: "GreenLeaf Holidays",
    imageUrl:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "6",
    title: "Bandarban Nilgiri & Nafakhum Trek",
    slug: "bandarban-nilgiri-nafakhum-trek",
    destination: "Bandarban",
    durationDays: 4,
    price: 7800,
    availableSeat: 4,
    rating: 4.9,
    reviewsCount: 38,
    operatorName: "Nomad Trails BD",
    imageUrl:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80",
  },
];

export default function PopularPackages() {
  return (
    <section className=" bg-[#121717] px-4 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#00b87c]/30 bg-[#00b87c]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00b87c]">
              <FiTag className="h-3.5 w-3.5" />
              Best Sellers
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Popular <span className="text-[#00b87c]">Tour Packages</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/70 sm:text-base">
              ভেরিফায়েড ট্যুর অপারেটরদের সবচেয়ে পছন্দের প্যাকেজগুলো দেখুন এবং সাশ্রয়ী
              মূল্যে আপনার সিট নিশ্চিত করুন।
            </p>
          </div>

          <Link
            href="/packages"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#00b87c] hover:text-[#00b87c]"
          >
            All Packages
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-[#00b87c]/50 hover:shadow-xl hover:shadow-[#00b87c]/10"
            >
              {/* Image */}
              <div className="relative h-52 w-full overflow-hidden">
                <img
                  src={pkg.imageUrl}
                  alt={pkg.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121717] via-transparent to-transparent" />

                {/* Rating Badge */}
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#121717]/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  <FiStar className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {pkg.rating}
                  <span className="font-normal text-white/60">
                    ({pkg.reviewsCount})
                  </span>
                </span>

                {/* Duration Badge */}
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#121717]/80 px-3 py-1 text-xs font-medium text-[#00b87c] backdrop-blur-md">
                  <FiClock className="h-3.5 w-3.5" />
                  {pkg.durationDays} Days / {Math.max(1, pkg.durationDays - 1)} Nights
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 flex items-center justify-between text-xs text-white/60">
                  <span className="inline-flex items-center gap-1">
                    <FiMapPin className="h-3.5 w-3.5 text-[#00b87c]" />
                    {pkg.destination}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FiUsers className="h-3.5 w-3.5 text-[#00b87c]" />
                    {pkg.availableSeat} seats left
                  </span>
                </div>

                <h3 className="text-lg font-semibold leading-snug text-white transition-colors group-hover:text-[#00b87c]">
                  {pkg.title}
                </h3>

                <p className="mt-1 text-xs text-white/50">
                  By {pkg.operatorName}
                </p>

                {/* Price & Action */}
                <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-white/50">
                      Starting from
                    </p>
                    <p className="text-xl font-bold text-[#00b87c]">
                      ৳{pkg.price.toLocaleString("en-BD")}
                      <span className="text-xs font-normal text-white/60">
                        {" "}
                        /person
                      </span>
                    </p>
                  </div>

                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#00b87c] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#00a06c] active:scale-95"
                  >
                    Details
                    <FiArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}