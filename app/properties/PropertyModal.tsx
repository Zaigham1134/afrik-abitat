"use client";

import Link from "next/link";
import { useEffect } from "react";
import { HiXMark } from "react-icons/hi2";
import { getPartnerDetailsByBrand, PARTNER_QUOTE } from "../partnerLogosData";

type Property = {
  brand: string;
  title: string;
};

export function PropertyModal({ property, onClose }: { property: Property | null; onClose: () => void }) {
  useEffect(() => {
    if (!property) return;``

    const scrollY = window.scrollY;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyPosition = document.body.style.position;
    const previousBodyTop = document.body.style.top;
    const previousBodyWidth = document.body.style.width;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.position = previousBodyPosition;
      document.body.style.top = previousBodyTop;
      document.body.style.width = previousBodyWidth;
      window.scrollTo(0, scrollY);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [property, onClose]);

  if (!property) return null;

  // We only show detailed content for the first card (Teyliom Properties) as requested
  const isTeyliom = property.brand === "Teyliom properties" || property.brand === "Teyliom Properties" || property.title.includes("DIVINITY");
  const isSenebati = property.brand === "SENEGINDIA SA" || property.brand === "SENEBATI";
  const isBelel = property.brand === "BELEL IMMO";
  const isSpdi = property.brand === "SPDI";
  const isSertem = property.brand === "SERTEM";
  const partnerDetails = getPartnerDetailsByBrand(property.brand);

  const featuredProjectTitle = isTeyliom
    ? "DIVINITY Residence in Mamelles, Dakar"
    : isSenebati
      ? "LUXURIA Cité SENEBATI – Diamniadio"
      : isBelel
        ? "Grand Bassam Residence, Le Virage, Dakar"
        : property.title;

  const modalHeading = isSenebati ? "LUXURIA Cité SENEBATI" : property.brand;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[rgba(244,244,240,0.4)] px-4 py-8 backdrop-blur-md overscroll-none"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[95vh] w-full max-w-[calc(100vw-2rem)] flex-col overflow-hidden sm:max-w-[90vw] lg:max-w-[1080px] rounded-[20px] sm:rounded-[30px] border border-white/70 bg-white/92 shadow-[0_35px_90px_rgba(0,0,0,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/5 text-[24px] text-gray-600 transition hover:bg-black/10"
        >
          <HiXMark />
        </button>

        <div className="border-b border-gray-100 px-5 pb-6 pt-6 sm:px-12 sm:pb-8 sm:pt-8">
          <h3 className="text-[22px] font-bold text-[#1f1f1f] sm:text-[34px] leading-tight">
            {modalHeading}
          </h3>
          <div className="mt-1 text-[14px] sm:text-[16px] text-[#40d000] font-bold uppercase tracking-widest">
            Featured Project: {featuredProjectTitle}
          </div>
          {partnerDetails?.link ? (
            <div className="mt-2 text-[14px] sm:text-[16px] font-medium text-gray-700 flex flex-wrap gap-1">
              {isSenebati && <span>Find Luxuria by Senebati here: </span>}
              {isBelel && <span>Find info & Images here: </span>}
              {isTeyliom && <span>Find the Divinity Project Here: </span>}
              <Link
                href={`https://${partnerDetails.link}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline break-all font-normal"
              >
                {partnerDetails.link}
              </Link>
            </div>
          ) : null}
        </div>

        <div className="modal-scroll-area mr-1 mb-1 min-h-0 flex-1 overflow-y-auto overscroll-contain pl-5 pb-8 pt-4 sm:mr-2 sm:mb-2 sm:pl-12 sm:pb-10 sm:pt-6">
          {isSpdi || isSertem ? (
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h4 className="text-[16px] sm:text-[18px] font-bold uppercase tracking-wider text-[#40d000] mb-4">
                  About the Partner
                </h4>
                <p className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700">
                  {partnerDetails?.about}
                </p>
              </div>
              <div className="rounded-2xl bg-gray-50 p-5 sm:p-6">
                <p className="text-[14px] sm:text-[15px] italic text-gray-500">
                  &quot;{PARTNER_QUOTE}&quot;
                </p>
              </div>
            </div>
          ) : isTeyliom ? (
            <div className="grid gap-8 lg:grid-cols-[1fr]">
              <div className="space-y-6 sm:space-y-8">
                <div>
                  <h4 className="text-[16px] sm:text-[18px] font-bold uppercase tracking-wider text-[#40d000] mb-4">Overview</h4>
                  <ul className="space-y-3">
                    <li className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700">
                      <strong className="text-black">1 An Iconic, One-of-a-Kind Address:</strong> A location of absolute rarity in Dakar, facing the open sea and historically symbolic landmarks.
                    </li>
                    <li className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700">
                      <strong className="text-black">2 Intelligent Living Ecosystem:</strong> The perfect marriage of grand architectural volumes, soberly elegant finishes, and the everyday comfort of home automation.
                    </li>
                    <li className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700">
                      <strong className="text-black">3 A Secure High-Value Asset:</strong> Situated in a highly sought-after coastal strip where land supply is strictly finite, ensuring elite capital appreciation and premium rental yields.
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-[16px] sm:text-[18px] font-bold uppercase tracking-wider text-[#40d000] mb-4">The Spirit of the Place & The Concept</h4>
                  <p className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700 mb-3">
                    DIVINITY is far more than a standard residential development; it is a prestigious address nestled in the iconic Mamelles neighborhood of Ouakam, Dakar. The project was born from a clear vision: to create a subtle and harmonious dialogue between contemporary architecture and a unique natural landscape. Standing directly opposite the dominant cliffs of the Cap-Vert peninsula and the majestic Mosque of the Divinity, the residence offers its occupants a living environment where serenity, urban modernity, and a permanent reconnection with the horizon seamlessly blend.
                  </p>
                  <p className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700">
                    The architecture prioritizes balanced volumes, generous living spaces, and a fluid indoor-outdoor connection, maximizing natural light exposure and offering a continuous sense of escape toward the Atlantic Ocean.
                  </p>
                </div>

                <div>
                  <h4 className="text-[16px] sm:text-[18px] font-bold uppercase tracking-wider text-[#40d000] mb-4">The Real Estate Program</h4>
                  <p className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700 mb-3">
                    The building is structured in a highly modern and functional layout:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-[15px] sm:text-[17px] text-gray-700">
                    <li><strong className="text-black">Configuration:</strong> Basement levels + Ground Floor + Mezzanine + 10 Floors.</li>
                    <li><strong className="text-black">Typologies:</strong> Premium, connected smart apartments (1, 2, and 3-bedroom units) and luxury Duplexes.</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-[16px] sm:text-[18px] font-bold uppercase tracking-wider text-[#40d000] mb-4">Apartment Typologies & Area Schedule</h4>
                  <p className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700 mb-6">
                    The residence offers spacious interiors featuring high-end finishes and intelligent layouts:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-[#f5f5f5] p-5 rounded-2xl">
                      <h5 className="font-bold text-gray-900 text-[16px] mb-2">Apartment - F2</h5>
                      <p className="text-gray-700 text-[15px] mb-2">1 Bedroom, 2 Baths, Private Terrace<br/><strong className="text-black">Size:</strong> Area 77.41 m²</p>
                      <p className="text-gray-600 text-[14px]">An optimized space, ideal for young professionals or premium buy-to-let investments:</p>
                      <ul className="list-disc pl-5 mt-2 text-[14px] text-gray-600 space-y-1">
                        <li>Living Area: Light-filled living room (24.56 m²) opening onto a private terrace (5.04 m²), a modern kitchenette (7.13 m²), a hallway (2.10 m²), and a powder room/guest toilet (2.15 m²).</li>
                      </ul>
                    </div>

                    <div className="bg-[#f5f5f5] p-5 rounded-2xl">
                      <h5 className="font-bold text-gray-900 text-[16px] mb-2">Apartment - F3</h5>
                      <p className="text-gray-700 text-[15px]">2 Bedrooms, 3 Baths, Private Terrace.<br/><strong className="text-black">Size:</strong> Area: 143.43 m²</p>
                    </div>

                    <div className="bg-[#f5f5f5] p-5 rounded-2xl">
                      <h5 className="font-bold text-gray-900 text-[16px] mb-2">Apartment - F4</h5>
                      <p className="text-gray-700 text-[15px]">3 Bedrooms, 3 Baths. Large Terrace<br/><strong className="text-black">Size:</strong> Area: 193.14 m²</p>
                    </div>

                    <div className="bg-[#f5f5f5] p-5 rounded-2xl">
                      <h5 className="font-bold text-gray-900 text-[16px] mb-2">Duplex – Type 02 Prestige</h5>
                      <p className="text-gray-700 text-[15px] mb-2">5 Bedrooms, 5 Baths.<br/><strong className="text-black">Size:</strong> Gross Area: ~524 m²</p>
                      <p className="text-gray-600 text-[14px]">The ultimate expression of vertical luxury, meticulously laid out across two expansive floors.</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 border-t border-gray-100 pt-4 md:grid-cols-2 md:gap-6">
                  <div>
                    <h4 className="mb-3 text-[15px] font-bold uppercase tracking-wider text-[#40d000] sm:text-[16px]">Amenities & Common Spaces</h4>
                    <ul className="space-y-1.5">
                      {["Swimming Pool", "Fitness Club", "Multipurpose Room", "Event Space", "Security System", "Elevator", "Concierge Services", "Private Parking"].map(amenity => (
                        <li key={amenity} className="flex items-center gap-2 text-[14px] text-gray-700 sm:text-[15px]">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#40d000]" />
                          {amenity}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-3 text-[15px] font-bold uppercase tracking-wider text-[#40d000] sm:text-[16px]">Accessibility & Surroundings</h4>
                    <ul className="space-y-1.5">
                      {["Major Transit Routes", "Shopping Mall", "Restaurants & Bars", "Clinics & Banks", "World-Famous Mosque of the Divinity", "Mamelles Lighthouse and Beaches"].map(item => (
                        <li key={item} className="flex items-center gap-2 text-[14px] text-gray-700 sm:text-[15px]">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#40d000]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                  <div className="rounded-2xl bg-gray-50 px-4 py-3 sm:px-5 sm:py-4">
                    <h4 className="mb-1 text-[12px] font-bold uppercase tracking-wider text-gray-400 sm:text-[13px]">
                      Office Address
                    </h4>
                    <p className="text-[14px] leading-[1.5] text-gray-700 sm:text-[15px]">
                      Trilenium Building, 6 Avenue Franklin Roosevelt x Kleber, Dakar
                    </p>
                  </div>
                </div>

              </div>
            </div>
          ) : isSenebati ? (
            <div className="grid gap-8 lg:grid-cols-[1fr]">
              <div className="space-y-6 sm:space-y-8">
                <div>
                  <h4 className="text-[16px] sm:text-[18px] font-bold uppercase tracking-wider text-[#40d000] mb-4">The Concept</h4>
                  <p className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700 mb-3">
                    Strategically located in the heart of the Diamniadio Urban Pole 4th Arrondissement, the Cité SENEBATI Diamniadio stands as a hallmark of architectural finesse and excellence. Situated just 30 km from Dakar, this project is designed as a sanctuary of modern, refined living. By blending comfort, well-being, and conviviality, the development offers a sophisticated lifestyle set within a serene, lush green environment. It serves as an ideal destination for those seeking high-standing residential properties within an internationally standardized, secure community.
                  </p>
                  <ul className="space-y-3 mt-5">
                    <li className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700">
                      <strong className="text-black">Strategic Location:</strong> Nestled in the dynamic 4th arrondissement of the Diamniadio Urban Pole, ensuring high accessibility and future growth potential.
                    </li>
                    <li className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700">
                      <strong className="text-black">International Standards:</strong> A fully secure, gated community master-planned to meet rigorous international urban planning criteria.
                    </li>
                    <li className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700">
                      <strong className="text-black">Unique Architectural Cachet:</strong> Residences defined by modern, refined aesthetic appeal.
                    </li>
                    <li className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700">
                      <strong className="text-black">Green Oasis:</strong> A tranquil living environment surrounded by greenery, providing a peaceful escape from the bustle of the city while remaining within reach of Dakar.
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-[16px] sm:text-[18px] font-bold uppercase tracking-wider text-[#40d000] mb-4">Property Types</h4>
                  <p className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700 mb-6">
                    The development offers a diverse range of high-end living and professional spaces, tailored to meet the needs of discerning homeowners and investors:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-[#f5f5f5] p-5 rounded-2xl">
                      <h5 className="font-bold text-gray-900 text-[16px] mb-2">Villas F6 (High Standing)</h5>
                      <p className="text-gray-700 text-[15px] mb-2">Beds: 6, Baths: 5, Terraces: 2.<br/><strong className="text-black">Size:</strong> 454 m²</p>
                      <p className="text-[#40d000] font-bold text-[15px] mb-2">Price: 400 000 000 FCFA</p>
                      <p className="text-gray-600 text-[14px]">Expansive luxury homes offering 454 m² of built area, complete with a private swimming pool and three distinct gardens and a garage.</p>
                    </div>

                    <div className="bg-[#f5f5f5] p-5 rounded-2xl">
                      <h5 className="font-bold text-gray-900 text-[16px] mb-2">Villas F5 (Standing)</h5>
                      <p className="text-gray-700 text-[15px] mb-2">Beds: 5, Baths: 4, Terrace: 2.<br/><strong className="text-black">Size:</strong> 359 m²</p>
                      <p className="text-[#40d000] font-bold text-[15px] mb-2">Price: From 280 000 000 FCFA</p>
                      <p className="text-gray-600 text-[14px]">Premium residential villas with a built area of 359 m². Pool, Garden & Garage.</p>
                    </div>

                    <div className="bg-[#f5f5f5] p-5 rounded-2xl">
                      <h5 className="font-bold text-gray-900 text-[16px] mb-2">Apartments F4 (Modern)</h5>
                      <p className="text-gray-700 text-[15px] mb-2">Beds: 3, Bath: 2.5, Terrace: 1.<br/><strong className="text-black">Size:</strong> 220 m²</p>
                      <p className="text-[#40d000] font-bold text-[15px] mb-2">Price: From 150 000 000 FCFA</p>
                      <p className="text-gray-600 text-[14px]">Spacious 220 m² units featuring the added convenience of private underground parking.</p>
                    </div>

                    <div className="bg-[#f5f5f5] p-5 rounded-2xl">
                      <h5 className="font-bold text-gray-900 text-[16px] mb-2">Commercial & Office Spaces</h5>
                      <p className="text-gray-700 text-[15px] mb-2">Versatile units ranging from 180 m² to 200 m².</p>
                      <p className="text-[#40d000] font-bold text-[15px] mb-2">Price: From 80 000 000 FCFA to 100 000 000 FCFA</p>
                    </div>
                  </div>
                </div>


                
                <div className="mt-8 text-[15px] sm:text-[17px] text-gray-700 font-medium">
                  Find Luxuria by Senebati here: <a href="http://www.senebatimmo.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-normal">www.senebatimmo.com</a>
                </div>

              </div>
            </div>
          ) : isBelel ? (
            <div className="grid gap-8 lg:grid-cols-[1fr]">
              <div className="space-y-6 sm:space-y-8">
                <div>
                  <h4 className="text-[16px] sm:text-[18px] font-bold uppercase tracking-wider text-[#40d000] mb-4">The Concept</h4>
                  <p className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700 mb-3">
                    The <strong className="font-bold text-black">Grand Bassam Residence</strong>{' '}is an ultra-premium residential masterpiece rising majestically across 11 stories in the heart of Dakar&apos;s highly coveted Le Virage district. Designed to offer an incomparable lifestyle right on the water&apos;s edge, the residence seamlessly marries architectural elegance, contemporary comfort, and sophisticated modern engineering.
                  </p>
                  <p className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700">
                    Conceived as an urban sanctuary for discerning modern families, the project invites residents to embrace an exceptional coastal way of living. Every day begins with the refreshing breeze of the Atlantic and unobstructed ocean panoramas, while its strategic location places residents minutes away from Dakar&apos;s premier conveniences, including Auchan, NSIA Bank, and the Exclusive Hypermarket.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-[16px] sm:text-[18px] font-bold uppercase tracking-wider text-[#40d000] mb-4">Property Types</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-[#f5f5f5] p-5 rounded-2xl">
                      <h5 className="font-bold text-gray-900 text-[16px] mb-2">F2 Apt</h5>
                      <p className="text-gray-700 text-[15px] mb-2">1 bed, 2 baths</p>
                      <p className="text-gray-600 text-[14px]"><strong className="text-black">Apt type & size:</strong> type Y, 70m². type V, 82m², type X, 91m²</p>
                    </div>

                    <div className="bg-[#f5f5f5] p-5 rounded-2xl">
                      <h5 className="font-bold text-gray-900 text-[16px] mb-2">F3 Apt</h5>
                      <p className="text-gray-700 text-[15px] mb-2">2 beds, 2.5 baths.</p>
                      <p className="text-gray-600 text-[14px]"><strong className="text-black">Apt type & size:</strong> type U, 123m². type Z, 153m².</p>
                    </div>

                    <div className="bg-[#f5f5f5] p-5 rounded-2xl">
                      <h5 className="font-bold text-gray-900 text-[16px] mb-2">F4 Apt</h5>
                      <p className="text-gray-700 text-[15px] mb-2">3 beds, 3 baths.</p>
                      <p className="text-gray-600 text-[14px]"><strong className="text-black">Apt type & size:</strong> type W, 197m². type U, 201m².<br/>Type Y, 208m². Type V, 222m². Type W, 233m²</p>
                    </div>

                    <div className="bg-[#f5f5f5] p-5 rounded-2xl">
                      <h5 className="font-bold text-gray-900 text-[16px] mb-2">F5 Apt / Penthouse</h5>
                      <p className="text-gray-700 text-[15px] mb-2">4 beds Suite, 4 baths.</p>
                      <p className="text-gray-600 text-[14px]"><strong className="text-black">Apt type & size:</strong> Type W, 416m². Type U, 490m².</p>
                    </div>

                    <div className="bg-[#f5f5f5] p-5 rounded-2xl md:col-span-2">
                      <h5 className="font-bold text-gray-900 text-[16px] mb-2">Commercial Spaces (Ground Floor / RDC)</h5>
                      <p className="text-gray-700 text-[15px] mb-3"><strong className="text-black">Sizes:</strong> Unit A: 270m². Unit B: 182m²</p>
                      <ul className="list-disc pl-5 text-[14px] text-gray-600 space-y-1">
                        <li>Showroom</li>
                        <li>Storage Room</li>
                        <li>Dedicated Bathrooms</li>
                        <li>Courtyard</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-gray-100">
                  <div>
                    <h4 className="text-[16px] sm:text-[18px] font-bold uppercase tracking-wider text-[#40d000] mb-4">Building Amenities</h4>
                    <ul className="space-y-2">
                      {["Swimming Pool", "Concierge Lobby", "Private underground garage", "24/7 Security System", "Panoramic View of the City", "Back up Power/Water Infrastructure"].map(amenity => (
                        <li key={amenity} className="flex items-center gap-2 text-[15px] text-gray-700">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#40d000]" />
                          {amenity}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[16px] sm:text-[18px] font-bold uppercase tracking-wider text-[#40d000] mb-4">Financing Options</h4>
                    <div className="space-y-4">
                      <div>
                        <h5 className="font-bold text-[15px] text-gray-900">OPTION 1: VERA (Off-Plan/ Construction-linked)</h5>
                        <p className="text-[14px] text-gray-600 mt-1">With 20% initial deposit due at reservation.</p>
                      </div>
                      <div>
                        <h5 className="font-bold text-[15px] text-gray-900">OPTION 2: Bank Financing / Mortgage</h5>
                        <ul className="mt-2 space-y-1 text-[14px] leading-[1.6] text-gray-600">
                          <li>- with 20% client down payment.</li>
                          <li>- 80% balance is covered via a pre-approved</li>
                        </ul>
                        <div className="mt-3">
                          <p className="text-[14px] font-semibold text-gray-900">Note:</p>
                          <p className="mt-1 text-[14px] leading-[1.6] text-gray-600">
                            mortgage line through the developer&apos;s partner banks, benefiting from exclusive, preferred interest rates.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ) : (
            <div className="py-20 text-center text-[18px] text-gray-500">
              Detailed project information will be available soon.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
