"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  FaBath,
  FaBed,
  FaCar,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaSearch,
  FaSwimmingPool,
  FaTiktok,
  FaTree,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { HiArrowLeft, HiArrowRight, HiChevronDown } from "react-icons/hi2";
import Navbar from "../Navbar";
// import { ProjectCard, type Project } from "../ProjectCard";
// import NewsletterSection from "../NewsletterSection";
import FooterContent from "@/app/FooterContent";
import { PropertyModal } from "./PropertyModal";

const adImage = "/images/banners/ad.png";
const footerLogo = "/images/logos/L1.png";
const group = "/images/products/group.png";
const group1 = "/images/products/group1.png";
const group2 = "/images/products/group2.png";
const group3 = "/images/products/group3.png";
const group4 = "/images/products/group4.png";
const logo1 = "/images/logos/logo1.png";
const logo2 = "/images/logos/logo2.png";
const logo3 = "/images/logos/logo3.png";
const logo4 = "/images/logos/logo4.png";
const logo5 = "/images/logos/logo5.png";
const darkOverlay = "/images/banners/dark.png";
const show2 = "/images/banners/show2.png";
// const filterBg = "/images/banners/filterbg.png";
const bgSectionTwo = "/images/image112.png";

type FilterKey = "price" | "bedrooms" | "category" | "partner";

type Property = {
  img: string;
  logo: string;
  brand: string;
  title: string;
  location: [string, string];
  badge: string;
  features: string[];
};

const filterOptions: Record<FilterKey, string[]> = {
  price: ["CFA 265 000", "CFA 500 000", "CFA 1 000 000", "USD 50 000", "EUR 45 000"],
  bedrooms: ["1 Bed(s)", "2 Bed(s)", "3 Bed(s)", "4 Bed(s)", "5+ Bed(s)"],
  category: ["Homes", "Apartments", "Villas", "Offices", "Land"],
  partner: [
    "Strategic Partner 1",
    "Strategic Partner 2",
    "Strategic Partner 3",
    "Teyliom",
    "Sablux",
  ],
};

const properties: Property[] = [
  {
    img: group,
    logo: logo3,
    brand: "SPDI",
    title: "Modern Family Home With Spacious Living Area",
    location: ["Western Cape,", "Cape Town"],
    badge: "Sale",
    features: ["Open Space", "Green View", "3 Bedrooms", "2 Bathrooms"],
  },
  {
    img: group1,
    logo: logo5,
    brand: "SERTEM",
    title: "Elegant Villa Designed for Comfort and Style",
    location: ["Northern Cape,", "Kimberley"],
    badge: "Sale",
    features: ["Private Pool", "Large Garden", "6 Bedrooms", "4 Bathrooms"],
  },
  {
    img: group2,
    logo: "/images/logos/bella.png",
    brand: "BELEL IMMO",
    title: "Contemporary House Located Near City",
    location: ["KwaZulu-Natal,", "Durban"],
    badge: "Sale",
    features: ["Easy Access", "Garage Space", "4 Bedrooms", "3 Bathrooms"],
  },
  {
    img: group3,
    logo: logo1,
    brand: "Teyliom Properties",
    title: "Modern Family Home With Spacious Living Area",
    location: ["Western Cape,", "Cape Town"],
    badge: "Sale",
    features: ["Open Space", "Green View", "3 Bedrooms", "2 Bathrooms"],
  },
  {
    img: group4,
    logo: "/images/logos/logo11.png",
    brand: "SENEGINDIA SA",
    title: "Modern Family Home With Spacious Living Area",
    location: ["Western Cape,", "Cape Town"],
    badge: "Sale",
    features: ["Open Space", "Green View", "3 Bedrooms", "2 Bathrooms"],
  },
];

function getIcon(type: string) {
  switch (type) {
    case "3 Bedrooms":
    case "4 Bedrooms":
    case "6 Bedrooms":
      return <FaBed />;
    case "2 Bathrooms":
    case "3 Bathrooms":
    case "4 Bathrooms":
      return <FaBath />;
    case "Private Pool":
      return <FaSwimmingPool />;
    case "Garage Space":
    case "Easy Access":
      return <FaCar />;
    default:
      return <FaTree />;
  }
}

function PropertyCard({ property, onViewDetails }: { property: Property; onViewDetails: () => void }) {
  return (
    <article className="flex h-full flex-col rounded-[20px] bg-white shadow-[0_18px_45px_rgba(0,0,0,0.14)]">
      <div className="relative aspect-[1.28/1] overflow-hidden rounded-t-[20px]">
        <Image
          src={property.img}
          alt={property.title}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute left-0 top-8 rounded-r-full bg-[#40d000] px-6 py-2 text-[14px] font-medium text-white shadow-[0_10px_20px_rgba(64,208,0,0.25)]">
          {property.badge}
        </div>
      </div>

      <div className="relative z-10 -mt-10 flex flex-1 flex-col rounded-t-[22px] rounded-b-[20px] bg-white px-6 pb-6 pt-10">
        <h2 className="max-w-[310px] text-[24px] leading-[1.15] tracking-[-0.04em] text-[#4b4b4b]">
          {property.title}
        </h2>

        <div className="mt-4 flex h-[26px] items-center gap-3">
          <Image
            src={property.logo}
            alt={property.brand}
            width={property.brand === "Sablux" ? 95 : (property.brand === "BELEL IMMO" ? 56 : 100)}
            height={property.brand === "Sablux" ? 53 : (property.brand === "BELEL IMMO" ? 56 : 22)}
            className={`h-full w-auto object-contain object-left ${property.brand === "Sablux" ? "scale-[1.8] origin-left ml-2" : (property.brand === "BELEL IMMO" ? "invert opacity-80" : (property.brand === "SENEGINDIA SA" ? "scale-[1.8] origin-left ml-4" : ""))
              }`}
          />
          {property.brand === "BELEL IMMO" && (
            <span className="text-[18px] font-bold tracking-tight text-[#4b4b4b]">
              {property.brand}
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3">
          {property.features.map((feature) => (
            <div key={feature} className="flex items-center gap-2">
              <span className="text-[14px] text-[#40d000]">{getIcon(feature)}</span>
              <span className="text-[13px] font-medium text-[#4b4b4b]">{feature}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex w-full items-end justify-between gap-4 border-t border-black/8 pt-5">
          <div className="min-h-[2.9em] min-w-0 flex-1 text-[13px] leading-[1.45] text-[#505050]">
            <div>{property.location[0]}</div>
            <div>{property.location[1]}</div>
          </div>
          <button 
            onClick={onViewDetails}
            className="flex h-[48px] w-[166px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#40d000] text-[14px] font-bold text-white shadow-[0_18px_36px_rgba(64,208,0,0.45)] transition hover:translate-y-[-2px] hover:shadow-[0_22px_44px_rgba(64,208,0,0.55)]"
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}

export default function PropertiesPage() {
  const [activeDropdown, setActiveDropdown] = useState<FilterKey | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("Latest");
  const [filters, setFilters] = useState<Record<FilterKey, string>>({
    price: "CFA 265 000",
    bedrooms: "4 Bed(s)",
    category: "Homes",
    partner: "Strategic Partner 1",
  });

  const visibleProperties = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return properties;
    }

    return properties.filter((property) =>
      `${property.title} ${property.location.join(" ")} ${property.brand}`
        .toLowerCase()
        .includes(query),
    );
  }, [searchTerm]);

  const selectOption = (filter: FilterKey, value: string) => {
    setFilters((current) => ({ ...current, [filter]: value }));
    setActiveDropdown(null);
  };

  return (
    <main className="min-h-screen bg-[#f5f5f1]">
      <Navbar topBarWhite={true} />

      <div className="absolute inset-x-0 top-0 z-0 h-[420px] sm:h-[750px] lg:h-[920px]">
        <Image
          src={adImage}
          alt="Luxury property interior"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[300px] w-full max-w-[1680px] items-end justify-center px-4 pb-10 pt-8 text-center sm:min-h-[680px] sm:items-center sm:pb-24 sm:px-6 lg:min-h-[760px] lg:px-10">
        <div className="w-full max-w-[1400px]">
          <h1 className="text-[32px] leading-[1.1] sm:leading-[0.98] font-bold tracking-[-0.06em] text-white drop-shadow-[0_16px_40px_rgba(0,0,0,0.28)] sm:text-[52px] md:text-[48px] lg:text-[72px]">
            <span className="block">Own Your <span className="text-[#ffb400]">Dream Properties</span> In</span>
            <span className="block">Africa With Confidence</span>
          </h1>
        </div>
      </div>

      <section className="relative z-30 mt-8 pb-10 sm:mt-[80px] lg:mt-[100px]">
        <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-10">
          <div className="relative z-20 mx-auto max-w-[1150px] ">
            <div className="flex flex-wrap items-end gap-x-4 gap-y-0 px-2 translate-x-[2%] sm:gap-y-2">
              <p className="w-full pb-0 leading-none text-[11px] sm:w-auto sm:leading-normal sm:pb-2 sm:text-[12px] text-[#6d6d6d]">
                {visibleProperties.length} results for selected filters
              </p>

              <div className="flex w-full flex-nowrap items-center gap-2 sm:w-auto sm:items-end sm:gap-3">
                {/* Search Tab */}
                <div className="flex h-[38px] min-w-0 flex-1 items-center overflow-hidden rounded-t-[9px] border border-[#298B00] border-b-0 bg-[#298B00] shadow-[0_-8px_20px_rgba(0,0,0,0.06)] sm:w-[210px] sm:flex-none">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search Properties..."
                    className="h-full min-w-0 flex-1 bg-[#298B00] px-3 text-[12px] text-white placeholder:text-white/90 outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Search properties"
                    className="flex h-[38px] w-[38px] shrink-0 items-center justify-center bg-white text-[#298B00]"
                  >
                    <FaSearch size={14} />
                  </button>
                </div>

                {/* Sort Tab */}
                <div className="flex flex-row items-center gap-2 sm:items-end sm:gap-3">
                  <span className="whitespace-nowrap text-[12px] font-semibold text-[#2f2f2f] sm:pb-2 sm:text-[13px]">Sort by</span>
                  <button
                    type="button"
                    onClick={() =>
                      setSortBy((current) => (current === "Latest" ? "Featured" : "Latest"))
                    }
                    className="flex h-[38px] min-w-[96px] items-center justify-between rounded-t-[9px] border border-[#298B00] border-b-0 bg-white px-3 text-[12px] text-[#8a8a8a] shadow-[0_-8px_20px_rgba(0,0,0,0.04)] sm:min-w-[100px]"
                  >
                    <span>{sortBy}</span>
                    <HiChevronDown className="text-[15px] text-[#3a3a3a]" />
                  </button>
                </div>
              </div>
            </div>

            <div className="relative w-full h-auto flex items-center rounded-[24px] bg-[#40d000]/50 backdrop-blur-[10px] px-4 py-6 shadow-[0_20px_46px_rgba(64,208,0,0.24)] lg:h-[160px] lg:px-8 lg:py-0">
              <div className="relative z-10 flex w-full flex-col gap-6 lg:flex-row lg:items-end justify-between">
                <div className="grid flex-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                  {(
                    [
                      { key: "price", label: "Price" },
                      { key: "bedrooms", label: "Bedrooms" },
                      { key: "category", label: "Categories" },
                      { key: "partner", label: "Partners" },
                    ] as { key: FilterKey; label: string }[]
                  ).map((filter, index) => (
                    <div
                      key={filter.key}
                      className={`${index !== 3 ? "lg:border-r lg:border-[#E4E4E4]/50 lg:pr-6" : ""}`}
                    >
                      <label className="mb-2 block text-[18px] font-medium text-white">
                        {filter.label}
                      </label>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveDropdown((current) =>
                              current === filter.key ? null : filter.key,
                            )
                          }
                          className="flex h-[48px] w-full items-center justify-between rounded-[8px] border border-white/40 bg-white/10 px-4 text-left text-[14px] text-white outline-none transition-all hover:bg-white/20"
                        >
                          <span>{filters[filter.key]}</span>
                          <HiChevronDown className="text-[16px] opacity-80" />
                        </button>

                        {activeDropdown === filter.key && (
                          <div className="absolute left-0 top-full z-[120] mt-2 w-full overflow-hidden rounded-[12px] bg-white shadow-[0_16px_32px_rgba(0,0,0,0.18)]">
                            {filterOptions[filter.key].map((option) => (
                              <button
                                key={option}
                                type="button"
                                onClick={() => selectOption(filter.key, option)}
                                className="block w-full px-4 py-3 text-left text-[13px] text-[#252525] transition hover:bg-[#f3f8ef]"
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <button className="h-[52px] sm:h-[55px] w-full shrink-0 rounded-full bg-white px-10 text-[15px] sm:text-[16px] font-semibold text-[#40d000] shadow-[0_0_50px_rgba(255,255,255,0.7)] hover:translate-y-[-1px] transition-all lg:w-auto">
                  Search Now
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto mt-[-30px] sm:mt-[-25px] lg:mt-[-20px] w-full px-0">
          <div className="relative pb-6 pt-10">
            <div className="absolute left-1/2 top-[34.5%] z-0 h-[88%] w-[94%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[40px]">
              <Image
                src={show2}
                alt="Property showcase backdrop"
                fill
                sizes="100vw"
                className="object-cover"
              />
              <Image
                src={darkOverlay}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-10">
              <div
                className="pointer-events-none absolute left-1/2 top-[38.5%] z-0 hidden h-[850px] w-[92%] max-w-[1150px] -translate-x-1/2 -translate-y-1/2 rounded-[24px] bg-[#C7C7C7]/[0.24] backdrop-blur-[10px] md:block shadow-[0_28px_60px_rgba(0,0,0,0.08)]"
              />

              <div className="relative z-10 mx-auto max-w-[1180px] px-5 pt-10 sm:px-8 lg:px-10">
                <ul className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-6 lg:gap-x-10 lg:gap-y-14">
                  {visibleProperties.map((property, index) => (
                    <li
                      key={`${property.brand}-${property.title}-${index}`}
                      className={`min-w-0 lg:col-span-2 ${index === 3 ? "lg:col-start-2" : index === 4 ? "lg:col-start-4" : ""
                        }`}
                    >
                      <PropertyCard property={property} onViewDetails={() => setSelectedProperty(property)} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-4 flex justify-center gap-3">
            <button
              type="button"
              aria-label="Show previous properties"
              className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#4a4a4a] text-white shadow-[0_8px_18px_rgba(0,0,0,0.20)] transition-all hover:bg-[#40d000] hover:shadow-[0_8px_18px_rgba(64,208,0,0.32)] focus:bg-[#40d000] focus:shadow-[0_8px_18px_rgba(64,208,0,0.32)] active:bg-[#40d000] active:scale-95"
            >
              <HiArrowLeft className="text-[19px]" />
            </button>
            <button
              type="button"
              aria-label="Show next properties"
              className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#4a4a4a] text-white shadow-[0_8px_18px_rgba(0,0,0,0.20)] transition-all hover:bg-[#40d000] hover:shadow-[0_8px_18px_rgba(64,208,0,0.32)] focus:bg-[#40d000] focus:shadow-[0_8px_18px_rgba(64,208,0,0.32)] active:bg-[#40d000] active:scale-95"
            >
              <HiArrowRight className="text-[19px]" />
            </button>
          </div>
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-[1680px] overflow-hidden px-4 sm:px-6 lg:px-20">
        <div
          className="pointer-events-none absolute right-[-240px] top-[-220px] hidden h-[900px] w-[900px] lg:block"
          style={{
            backgroundImage: `url(${bgSectionTwo})`,
            backgroundSize: "120% auto",
            backgroundRepeat: "no-repeat",
            backgroundBlendMode: "multiply",
          }}
        />

        <div className="relative z-10 h-[2px] w-full bg-[#40d000]" />
        <div className="relative z-10 mx-auto grid w-full grid-cols-1 items-center gap-6 py-8 text-center sm:gap-8 lg:grid-cols-[1.25fr_1fr_1.25fr] lg:gap-10 lg:py-10 lg:text-left">
          <h2 className="text-[22px] font-medium leading-tight tracking-[-0.05em] text-black sm:text-[28px] lg:whitespace-nowrap lg:text-[34px]">
            Join Our Newsletter
          </h2>
          <p className="mx-auto max-w-[356px] text-[16px] font-normal leading-[1.5] text-[#2f2f2f] sm:text-[18px] lg:mx-0 lg:max-w-none">
            Get the latest African real estate trends, expert insights, and exclusive investment opportunities.
          </p>
          <div className="relative w-full max-w-[420px] justify-self-center lg:justify-self-end">
            <input
              type="email"
              placeholder="Your Email"
              className="relative z-10 h-[52px] w-full rounded-full border border-[#40d000]/40 px-6 pr-[120px] text-[14px] text-[#40d000] outline-none transition focus:border-[#40d000]/40 placeholder:text-[#40d000]"
            />
            <button className="absolute right-0 top-0 z-20 h-[52px] rounded-full bg-[#40d000] px-8 text-[14px] font-semibold text-white shadow-[0_20px_45px_rgba(64,208,0,0.45)] transition hover:translate-y-[-2px] hover:shadow-[0_25px_50px_rgba(64,208,0,0.55)]">
              Submit
            </button>
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden bg-[#343434] pt-20 text-white">

        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.78)_0%,rgba(22,22,22,0.72)_52%,rgba(74,74,74,0.58)_100%)]" />
          <Image
            src={bgSectionTwo}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-50"
            style={{
              filter: "invert(1) contrast(1.75) brightness(1.15)",
              mixBlendMode: "screen",
            }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.18)_50%,rgba(0,0,0,0.08)_100%)]" />
        </div>

        <FooterContent />
      </footer>

      {selectedProperty && (
        <PropertyModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />
      )}
    </main>
  );
}
