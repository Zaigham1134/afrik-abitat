/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import Navbar from "../Navbar";
import NewsletterSection from "../NewsletterSection";
import Link from "next/link";
import { useState, useEffect } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { HiHeart, HiArrowLeft, HiArrowRight, HiXMark } from "react-icons/hi2";
import directoryData from "./directoryData.json";
import FooterContent from "@/app/FooterContent";


export default function DeveloperPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCard, setSelectedCard] = useState<any | null>(null);
  const developerHero = "/images/banners/gf.png";
  const footerLogo = "/images/logos/L1.png";

  const getLogoForPartner = (name: string) => {
    if (name.includes("Teyliom")) return "/logo 2.png";
    if (name.includes("Sablux")) return "/sab logo.png";
    if (name.includes("SPDI")) return "/logo 3.png";
    if (name.includes("SENEGINDIA")) return "/logo 4.png";
    if (name.includes("SERTEM")) return "/logo 5.png";
    if (name.includes("Réalités") || name.includes("Realites")) return "/logo 6.png";
    if (name.includes("Focus")) return "/logo 7.jpg";
    if (name.includes("SIPRES") || name.includes("Sipres")) return "/logo 8.png";
    if (name.includes("SENEBATI") || name.includes("Senebati")) return "/images/logos/logo11.png";
    if (name.includes("SICAP") || name.includes("Sicap")) return "/images/logos/logo12.jpg";
    if (name.includes("SAGE") || name.includes("Sage")) return "/images/logos/logo13.png";
    if (name.includes("Addoha") || name.includes("ADDOHA")) return "/images/logos/logo14.png";
    if (name.includes("Artémis") || name.includes("Artemis")) return "/images/logos/logo15.png";
    if (name.includes("AUBI") || name.includes("Aubi")) return "/images/logos/logo16.png";
    if (name.includes("Belel") || name.includes("BELEL")) return "/images/logos/bella.png";
    if (name.includes("Bel Horizon") || name.includes("BEL HORIZON")) return "/images/logos/logo17.png";
    if (name.includes("Blue City") || name.includes("BLUE CITY")) return "/images/logos/logo18.png";
    if (name.includes("Lotus") || name.includes("LOTUS")) return "/images/logos/logo19.png";
    if (name.includes("IKON") || name.includes("Ikon")) return "/images/logos/logo20.png";
    if (name === "Keur Invest Senegal") return "/images/logos/logo21.png";
    if (name.includes("Kalia") || name.includes("KALIA")) return "/images/logos/logo22.png";
    if (name.includes("Casaorascom") || name.includes("CASAORASCOM")) return "/images/logos/logo23.png";
    if (name.includes("Proxim") || name.includes("PROXIM")) return "/images/logos/logo24.png";
    if (name.includes("DIMA") || name.includes("Dima")) return "/images/logos/logo25.png";
    if (name.includes("PRIAMS") || name.includes("Priams")) return "/images/logos/logo26.png";
    if (name.includes("Africa Real Estate") || name.includes("AFRICA REAL ESTATE")) return "/images/logos/logo27.jpg";
    if (name.includes("AH Africa") || name.includes("AH AFRICA")) return "/images/logos/logo28.png";
    if (name.includes("CDC") || name.includes("Cdc")) return "/images/logos/logo29.png";
    if (name.includes("CSE") || name.includes("Cse")) return "/images/logos/logo30.png";
    if (name.includes("JIWALL") || name.includes("Jiwall")) return "/images/logos/logo31.webp";
    if (name.includes("Global Properties") || name.includes("GLOBAL PROPERTIES")) return "/images/logos/logo32.webp";
    if (name.includes("AFEX") || name.includes("Afex")) return "/images/logos/logo33.avif";
    if (name.includes("KATOS") || name.includes("Katos")) return "/images/logos/logo34.png";
    if (name.includes("Bati") || name.includes("BATI")) return "/images/logos/logo35.png";
    if (name.includes("Prestige") || name.includes("PRESTIGE")) return "/images/logos/logo36.png";
    if (name.includes("B.S.K") || name.includes("Bsk") || name.includes("BSK")) return "/images/logos/logo37.png";
    if (name.includes("Horizon Properties") || name.includes("HORIZON PROPERTIES")) return "/images/logos/logo38.png";
    if (name.includes("Saly") || name.includes("DHS")) return "/images/logos/logo39.png";
    if (name.includes("Dakar Habitat") || name.includes("DAKAR HABITAT")) return "/images/logos/logo40.png";
    if (name.includes("Basturk") || name.includes("SenHub") || name.includes("SENHUB")) return "/images/logos/logo41.png";
    return null;
  };

  const getActiveData = () => {
    let allData: any[] = [];
    let type = "";

    if (activeCategory === "Developers") {
      allData = Object.values(directoryData.developers).flat();
      type = "Real Estate Developers";
    } else if (activeCategory === "Contractors") {
      allData = directoryData.contractors;
      type = "Contractors & Construction Partners";
    } else if (activeCategory === "Property Management") {
      allData = directoryData.propertyManagement;
      type = "Property Management Services";
    } else if (activeCategory === "All" || activeCategory === null) {
      allData = [
        ...Object.values(directoryData.developers).flat().map(d => ({...d, category: "Real Estate Developers"})),
        ...directoryData.contractors.map(c => ({...c, category: "Contractors & Construction Partners"})),
        ...directoryData.propertyManagement.map(p => ({...p, category: "Property Management Services"}))
      ];
      type = activeCategory === null ? "Real Estate Developers" : "All Partners Directory";
    }

    const itemsPerPage = 12;
    const totalPages = Math.ceil(allData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const pagedData = allData.slice(startIndex, startIndex + itemsPerPage);

    return { data: pagedData, type, totalPages };
  };

  const { data: currentPartners, type: activeType, totalPages } = getActiveData();

  const renderCardGrid = () => {
    return (
      <div className="grid gap-x-6 gap-y-12 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        {currentPartners.map((item, i) => {
          const logoSrc = getLogoForPartner(item.name);

          return (
            <div 
              key={i} 
              onClick={() => setSelectedCard({...item, category: item.category || activeType})}
              className="group relative min-h-[230px] flex flex-col w-full mx-auto md:mx-0 max-w-[395px] overflow-hidden rounded-br-[16px] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition hover:shadow-[0_30px_70px_rgba(0,0,0,0.18)] cursor-pointer active:scale-95"
            >
              <div className="flex h-[60px] items-center bg-[#40d000] pl-10 pr-6 rounded-br-[16px] shrink-0">
                <h4 className="text-[20px] sm:text-[21px] font-bold text-white truncate">{item.name}</h4>
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <p className="text-[14px] sm:text-[15px] leading-[1.4] sm:leading-[22px] text-[#666] max-w-[315px] line-clamp-2 mb-2">
                  {item.about || item.desc}
                </p>
                <div className="w-[calc(100%+40px)] -mx-5 border-t border-[#40d000] mb-3 mt-auto" />
                <div className="">
                  <div className="mb-2 h-12 sm:h-14 flex items-center justify-start">
                    {logoSrc && (
                      <img 
                        src={logoSrc} 
                        alt={item.name} 
                        className={`max-h-full w-auto max-w-[180px] object-contain filter grayscale opacity-70 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 ${
                          logoSrc.includes("bella.png") || logoSrc.includes("logo20.png") || logoSrc.includes("logo23.png") || logoSrc.includes("logo26.png") || logoSrc.includes("logo29.png") || logoSrc.includes("logo31.webp") || logoSrc.includes("logo38.png") ? "brightness-0" : ""
                        }`}
                      />
                    )}
                  </div>
                  <div className="pt-0.5">
                    <span className="text-[13px] font-medium text-[#2a6d12] hover:underline">
                      {item.link}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // Handle modal interactions (scroll lock and ESC key)
  useEffect(() => {
    if (!selectedCard) return;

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

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCard(null);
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
  }, [selectedCard]);

  return (
    <main className="min-h-screen bg-white relative">
      <div className="absolute inset-x-0 top-0 h-[1000px] overflow-hidden pointer-events-none z-0">
        <div className="absolute -right-[150px] -top-[150px] h-[300px] w-[300px] sm:h-[450px] sm:w-[450px] lg:h-[600px] lg:w-[600px] rounded-full bg-[#40d000]/10 blur-[80px] sm:blur-[100px] lg:blur-[140px]" />

      </div>
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden h-[300px] sm:h-[485px] flex items-center justify-center mt-12">
        <div className="absolute inset-0">
          <Image
            src={developerHero}
            alt="Developer"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        <div className="relative z-10 px-4 text-center">
          <h1 className="text-[40px] font-semibold leading-[1] text-white sm:text-[60px] lg:text-[70px] lg:leading-[70px] drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
            Real Estate Partners
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative w-full overflow-hidden px-4 py-12 sm:py-20 sm:px-6 lg:px-20">
        <div className="pointer-events-none absolute -left-[100px] -top-[100px] h-[350px] w-[350px] sm:h-[500px] sm:w-[500px] lg:h-[700px] lg:w-[700px] rounded-full bg-[#40d000]/15 blur-[90px] sm:blur-[120px] lg:blur-[150px]" />
        <div className="pointer-events-none absolute -right-40 top-1/3 h-[250px] w-[250px] sm:h-[350px] sm:w-[350px] lg:h-[500px] lg:w-[500px] rounded-full bg-[#40d000]/10 blur-[70px] sm:blur-[90px] lg:blur-[120px]" />
        <div className="relative z-10 mx-auto w-full max-w-[1680px]">
          <div className="mb-6 sm:mb-10 lg:mb-12 flex w-full flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <div className="w-full">
              <h2 className="text-[20px] sm:text-[30px] lg:text-[44px] font-bold leading-[1.1] tracking-tight text-[#232323]">
                <span className="block">Afrik Abitat</span>
                <span className="block text-[#9233EA]">Partner Network</span>
              </h2>
              <p className="mt-4 w-full max-w-[420px] text-[14px] text-[#555] font-normal leading-relaxed sm:max-w-[800px] sm:text-[16px]">
                Connecting the Diaspora with Senegal’s top-tier real estate professionals. <br className="hidden sm:block" />
                Explore our directory of 100% trusted and verified partners.
              </p>
            </div>
            <div className="relative mx-auto shrink-0 w-32 h-32 sm:mx-0 sm:w-40 sm:h-40 md:w-48 md:h-48">
              <Image
                src="/100trusted.png"
                alt="100% Trusted Verified Stamp"
                fill
                className="object-contain mix-blend-multiply"
                priority
              />
            </div>
          </div>

          <div className="grid gap-8 md:gap-10 md:grid-cols-[200px_1fr] lg:grid-cols-[243px_1fr]">
            {/* Filter Box */}
            <div className="h-fit w-full lg:w-[243px] rounded-[16px] bg-[#39C100]/50 p-5 backdrop-blur-[20px] border border-[#40d000]/40">
              <h3 className="text-[18px] sm:text-[20px] font-bold text-[#298B00]">Filter</h3>
              <p className="mt-4 text-[12px] font-medium text-black">Service Category</p>
              
              <ul className="mt-4 space-y-2">
                {[
                  { label: "Developers", count: 30 },
                  { label: "Contractors", count: 7 },
                  { label: "Property Management", count: 8 },
                  { label: "All", count: 45 },
                ].map((item, index) => (
                  <li 
                    key={index} 
                    onClick={() => {
                      setActiveCategory(item.label);
                      setCurrentPage(1);
                    }}
                    className="flex cursor-pointer items-center gap-3 px-1 py-1.5 sm:py-2 transition-all duration-300"
                  >
                    <div className={`flex h-[16px] w-[16px] sm:h-[18px] sm:w-[18px] shrink-0 items-center justify-center rounded-full transition-all border-2 ${
                      activeCategory === item.label 
                        ? "bg-white border-white" 
                        : "bg-white/40 border-transparent"
                    }`}>
                      {activeCategory === item.label && (
                        <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#1a4a0a]" />
                      )}
                    </div>
                    <span className={`text-[14px] sm:text-[16px] font-bold transition-colors ${
                      activeCategory === item.label ? "text-[#1a4a0a]" : "text-black/80"
                    }`}>
                      {item.label} ({item.count})
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 sm:mt-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-[18px] sm:text-[20px] font-bold text-[#298B00]">Coverage Regions</h3>
                </div>
                
                {/* Visual List of Regions */}
                <div className="mt-3">
                  <p className="text-[15px] sm:text-[16px] leading-[1.6] font-semibold text-[#1a4a0a]/90 tracking-tight">
                    Dakar, Thies, Fatick, Diourbel, Saint-Louis, Kaolack, Ziguinchor, Louga, Matam, Tambacounda, Kedougou, Kolda, Sedhiou, Faffrine
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                <h3 className="text-[20px] sm:text-[26px] font-medium text-[#232323] leading-tight">
                  {activeCategory === null ? "Real Estate Developers" : 
                   activeCategory === "Developers" ? "Real Estate Developers" : 
                   activeCategory === "Contractors" ? "Contractors & Construction Partners" : 
                   activeCategory === "Property Management" ? "Property Management Services" :
                   "All Partners Directory"}
                </h3>
                {activeCategory !== null && (
                  <button 
                    onClick={() => setActiveCategory(null)}
                    className="w-fit group flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2 text-[14px] font-medium text-gray-600 transition-all hover:bg-black hover:text-white"
                  >
                    <span>Close Details</span>
                    <HiXMark className="text-lg transition-transform group-hover:rotate-90" />
                  </button>
                )}
              </div>
              
              {activeCategory === null ? (
                /* Original Card View */
                <div className="grid gap-x-6 gap-y-12 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                  {directoryData.cards.map((card, idx) => {
                      const logo = getLogoForPartner(card.name);

                      return (
                      <div 
                        key={idx} 
                        onClick={() => {
                          // Find full details for the card
                          const allDevs = Object.values(directoryData.developers).flat();
                          const details = allDevs.find(d => d.name.includes(card.name)) || card;
                          setSelectedCard({...details, category: "Real Estate Developers"});
                        }}
                        className="group relative min-h-[230px] flex flex-col w-full mx-auto md:mx-0 max-w-[395px] overflow-hidden rounded-br-[16px] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition hover:shadow-[0_30px_70px_rgba(0,0,0,0.18)] cursor-pointer active:scale-95"
                      >
                      <div className="flex h-[60px] items-center bg-[#40d000] pl-10 pr-6 rounded-br-[16px] shrink-0">
                        <h4 className="text-[20px] sm:text-[21px] font-bold text-white truncate">{card.name}</h4>
                      </div>
                      <div className="flex flex-1 flex-col p-4 sm:p-5">
                        <p className="text-[14px] sm:text-[15px] leading-[1.4] sm:leading-[22px] text-[#666] max-w-[315px] line-clamp-2 mb-2">
                          {card.desc}
                        </p>
                        <div className="w-[calc(100%+40px)] -mx-5 border-t border-[#40d000] mb-3 mt-auto" />
                        <div className="">
                          <div className="mb-2 h-10">
                            {logo && (
                              <img 
                                src={logo} 
                                alt={card.name} 
                                className="h-full object-contain filter grayscale opacity-70 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100" 
                              />
                            )}
                          </div>
                          <div className="pt-0.5">
                            <span className="text-[13px] font-medium text-[#2a6d12] hover:underline">
                              {card.link}
                            </span>
                          </div>
                        </div>
                      </div>
                      </div>
                      );
                    })}
                </div>
              ) : (
                /* Dynamic Card Grid View for Categories */
                renderCardGrid()
              )}
              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center sm:justify-end gap-3 sm:gap-4 flex-wrap">
                  <button 
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="group flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border-2 border-black/60 bg-white transition hover:bg-[#40d000] hover:border-[#40d000] active:bg-[#40d000] active:border-[#40d000] active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <HiArrowLeft className="text-lg sm:text-xl text-black transition-colors group-hover:text-white group-active:text-white" />
                  </button>
                  
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button 
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full text-[14px] sm:text-[16px] font-bold transition-all ${
                        currentPage === page
                          ? "bg-[#40d000] text-white shadow-[0_0_20px_rgba(64,208,0,0.4)]"
                          : "bg-[#404040] text-white shadow-[0_4px_14px_rgba(0,0,0,0.5)] hover:bg-black"
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button 
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="group flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border-2 border-black/60 bg-white transition hover:bg-[#40d000] hover:border-[#40d000] active:bg-[#40d000] active:border-[#40d000] active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <HiArrowRight className="text-lg sm:text-xl text-black transition-colors group-hover:text-white group-active:text-white" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* White Container with Rounded Bottom for Footer Overlap */}
      <div className="bg-[#111111]">
        <div className="relative overflow-hidden rounded-b-[64px] bg-white pb-2">
          {/* Background glow at the bottom right before footer */}
          <div className="pointer-events-none absolute -bottom-[100px] -right-[100px] h-[400px] w-[400px] sm:h-[600px] sm:w-[600px] lg:h-[800px] lg:w-[800px] rounded-full bg-[#40d000]/15 blur-[90px] sm:blur-[120px] lg:blur-[150px]" />
          {/* Partner Count Section -> Replaced with Modern Real Estate / Smart City Video Loop */}
          <section className="relative mx-auto w-full max-w-[1680px] px-4 py-8 sm:py-12 sm:px-6 lg:px-20">


            <div className="relative z-10 mx-auto max-w-[1280px] rounded-[28px] bg-white/70 backdrop-blur-[10px] transform-gpu shadow-lg">
              <div className="relative aspect-[16/9] md:max-h-[520px] w-full rounded-[28px]">
                <iframe
                  className="absolute inset-0 h-full w-full rounded-[28px] z-20"
                  src="https://www.youtube.com/embed/OPFjhupcDrA?rel=0"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </section>

          <NewsletterSection />
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[linear-gradient(180deg,#121212_0%,#232323_52%,#3d3d3d_100%)] pt-20 text-white">
        <FooterContent />
      </footer>

      {/* Modal - Details Popup */}
      {selectedCard && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[rgba(244,244,240,0.4)] px-4 py-8 backdrop-blur-md overscroll-none"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-[calc(100vw-2rem)] sm:max-w-[90vw] lg:max-w-[1080px] overflow-hidden rounded-[20px] sm:rounded-[30px] border border-white/70 bg-white/92 shadow-[0_35px_90px_rgba(0,0,0,0.18)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedCard(null)}
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-black/5 text-[24px] text-gray-600 transition hover:bg-black/10"
            >
              <HiXMark />
            </button>

            <div className="border-b border-gray-100 pl-5 pr-16 pb-6 pt-6 sm:pl-12 sm:pr-20 sm:pb-8 sm:pt-8">
              <h3 className="text-[22px] font-bold text-[#1f1f1f] sm:text-[34px] leading-tight">
                {selectedCard.name}
              </h3>
              <div className="mt-1 text-[14px] sm:text-[16px] text-[#40d000] font-bold uppercase tracking-widest">
                {selectedCard.category || "Service Partner"}
              </div>
              <Link 
                href={`https://${selectedCard.link}`}
                target="_blank"
                className="mt-2 block text-[14px] sm:text-[16px] font-medium text-blue-600 hover:underline break-all"
              >
                {selectedCard.link}
              </Link>
            </div>

            <div className="modal-scroll-area mr-1 mb-1 max-h-[calc(90vh-140px)] overflow-y-auto overscroll-contain pl-5 pb-10 pt-6 sm:mr-2 sm:mb-2 sm:pl-12 sm:pb-12 sm:pt-10">
              <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
                <div className="space-y-6 sm:space-y-8 lg:sticky lg:top-0 lg:h-max">
                  <div>
                    <h4 className="text-[11px] sm:text-[13px] font-bold uppercase tracking-wider text-gray-400">Company Name</h4>
                    <p className="mt-1 sm:mt-2 text-[18px] sm:text-[24px] font-bold text-gray-900 leading-tight">{selectedCard.name}</p>
                  </div>
                  <div>
                    <h4 className="text-[11px] sm:text-[13px] font-bold uppercase tracking-wider text-gray-400">Coverage Zone</h4>
                    <ul className="mt-2 sm:mt-3 space-y-1.5 sm:space-y-2">
                      {(selectedCard.coverage || selectedCard.tags?.map((t: any) => t.label) || []).map((area: string, idx: number) => (
                        <li key={idx} className="flex items-center gap-2 text-[14px] sm:text-[16px] font-medium text-gray-700">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#40d000]" />
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedCard.name === "SICAP" && (
                    <div className="pt-6 border-t border-gray-100 hidden sm:block">
                      <h4 className="text-[11px] sm:text-[13px] font-bold uppercase tracking-wider text-gray-400 mb-4">Project Highlights</h4>
                      <ul className="space-y-4">
                        <li className="flex flex-col">
                          <span className="text-[12px] font-medium text-gray-500 uppercase tracking-wide">Location</span>
                          <span className="text-[15px] font-bold text-gray-900 mt-0.5">20 km from Mbour</span>
                        </li>
                        <li className="flex flex-col">
                          <span className="text-[12px] font-medium text-gray-500 uppercase tracking-wide">Total Units</span>
                          <span className="text-[15px] font-bold text-gray-900 mt-0.5">6,265 Homes</span>
                        </li>
                        <li className="flex flex-col">
                          <span className="text-[12px] font-medium text-gray-500 uppercase tracking-wide">Property Types</span>
                          <span className="text-[15px] font-bold text-gray-900 mt-0.5">F3, F4, F5 Villas</span>
                        </li>
                        <li className="flex flex-col">
                          <span className="text-[12px] font-medium text-gray-500 uppercase tracking-wide">Key Amenity</span>
                          <span className="text-[15px] font-bold text-gray-900 mt-0.5">Intl. Water Park</span>
                        </li>
                      </ul>
                      
                    </div>
                  )}
                </div>
                
                <div className="lg:border-l lg:border-gray-100 lg:pl-10">
                  <h4 className="text-[11px] sm:text-[13px] font-bold uppercase tracking-wider text-gray-400">About the Partner</h4>
                  
                  {selectedCard.name === "SICAP" ? (
                    <div className="mt-4 space-y-6 text-[15px] sm:text-[16px] leading-relaxed text-gray-700">
                      <div>
                        <span className="inline-block px-3 py-1 bg-[#40d000]/10 text-[#298B00] font-bold text-[12px] rounded-full mb-2">FEATURED PROJECT</span>
                        <h5 className="text-[20px] font-bold text-gray-900">SICAP SESSÈNE – The Diaspora City</h5>
                        <p className="text-[16px] font-semibold text-gray-800 mt-1">A Modern Community Designed for the Senegalese Diaspora and Local Families</p>
                      </div>
                      
                      <p>
                        Located just 20 km from Mbour, SICAP SESSÈNE is a thoughtfully planned residential community developed by SICAP S.A. The project enjoys a strategic location near the Dakar–Mbour Toll Highway and the Sandiara Special Economic Zone, offering residents convenient access to major transportation routes, employment centers, and future economic opportunities.
                      </p>
                      
                      <p>
                        Designed to meet the growing housing needs of both the Senegalese Diaspora and residents across the country, SICAP SESSÈNE combines modern architecture, quality construction, and a family-friendly environment to create an exceptional place to live and invest.
                      </p>
                      
                      <div>
                        <h6 className="text-[18px] font-bold text-gray-900 mb-3">Residential Options</h6>
                        <p className="mb-4">The development includes 6,265 residential homes, offering a variety of layouts to suit different family sizes and lifestyles:</p>
                        
                        <ul className="space-y-4">
                          <li className="bg-gray-50 p-4 sm:p-5 rounded-xl border border-gray-100 shadow-sm">
                            <p className="font-bold text-gray-900 text-[16px]">Total of 1951, F3 Villas, Single-story.</p>
                            <p className="font-semibold text-[#298B00] mb-2">Price: CFA 18,500,000</p>
                            <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-600">
                              <li>2 bedrooms + living room</li>
                              <li>150 m² lot size</li>
                            </ul>
                          </li>
                          <li className="bg-gray-50 p-4 sm:p-5 rounded-xl border border-gray-100 shadow-sm">
                            <p className="font-bold text-gray-900 text-[16px]">Total of 2,411, F4 Villas, Single-story.</p>
                            <p className="font-semibold text-[#298B00] mb-2">Price: CFA 31,500,000</p>
                            <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-600">
                              <li>3 bedrooms + living room</li>
                              <li>200 m² lot size</li>
                            </ul>
                          </li>
                          <li className="bg-gray-50 p-4 sm:p-5 rounded-xl border border-gray-100 shadow-sm">
                            <p className="font-bold text-gray-900 text-[16px]">Total of 1,903 F5 Villas. Two-story (R+1).</p>
                            <p className="font-semibold text-[#298B00] mb-2">Price: CFA 61,000,000</p>
                            <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-600">
                              <li>4 bedrooms + living room</li>
                              <li>250 m² lot size</li>
                            </ul>
                          </li>
                        </ul>
                      </div>
                      
                      <div>
                        <h6 className="text-[18px] font-bold text-gray-900 mb-2">A Community Built for Modern Living</h6>
                        <p className="mb-3">SICAP SESSÈNE has been carefully designed with contemporary architecture and high-quality building materials, providing homeowners with comfort, durability, and long-term value.</p>
                        <p className="font-medium mb-2 text-gray-800">Community features include:</p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                          {[
                            "Wide paved roads throughout the development",
                            "Beautifully landscaped green spaces",
                            "Modern community infrastructure",
                            "Parks and recreational areas",
                            "Family-friendly public spaces",
                            "Secure and well-planned residential environment"
                          ].map((feature, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#40d000]" />
                              <span className="text-[14px] sm:text-[15px]">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h6 className="text-[18px] font-bold text-gray-900 mb-2">International-Standard Water Park</h6>
                        <p>One of the signature attractions of SICAP SESSÈNE is its international-standard water park, offering a unique recreational destination for residents and visitors alike. This exciting amenity enhances the community’s lifestyle while adding long-term value to the development.</p>
                      </div>
                      
                      <div>
                        <h6 className="text-[18px] font-bold text-gray-900 mb-2">Why Invest in SICAP SESSÈNE?</h6>
                        <p>Whether you’re purchasing your first home, relocating to Senegal, or investing from abroad, SICAP SESSÈNE offers an exceptional opportunity to own property in one of Senegal’s most promising new residential communities. Backed by SICAP S.A., one of Senegal’s most established real estate developers, the project combines quality construction, strategic location, and a vision for sustainable community living.</p>
                      </div>

                      <div className="mt-8 rounded-[20px] aspect-[16/9] bg-black shadow-lg relative transform-gpu">
                        <iframe
                          className="absolute inset-0 h-full w-full rounded-[20px] z-20"
                          src="https://www.youtube.com/embed/OPFjhupcDrA?rel=0"
                          title="YouTube video player"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="mt-3 sm:mt-4 text-[15px] sm:text-[18px] leading-[1.6] sm:leading-[1.8] text-gray-600 whitespace-pre-wrap">
                        {selectedCard.about || selectedCard.desc || "Information currently being updated. This partner provides specialized services within the Senegalese real estate sector, focusing on quality delivery and client transparency."}
                      </p>
                      <div className="mt-6 sm:mt-8 rounded-2xl bg-gray-50 p-5 sm:p-6">
                        <p className="text-[14px] sm:text-[15px] italic text-gray-500">
                          &quot;Dedicated to providing secure and transparent real estate solutions for the African diaspora.&quot;
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
