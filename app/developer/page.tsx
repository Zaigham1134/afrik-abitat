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
import directoryData from "../partners/directoryData.json";
import FooterContent from "@/app/FooterContent";


export default function DeveloperPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeZone, setActiveZone] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCard, setSelectedCard] = useState<any | null>(null);
  const developerHero = "/images/developer.png";
  const footerLogo = "/images/logos/L1.png";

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

    // Filter by Zone if active
    if (activeZone) {
      allData = allData.filter(item => 
        item.coverage.some((c: string) => {
          const coverage = c.toLowerCase();
          const zone = activeZone.toLowerCase();
          if (zone === "growth corridor") return coverage.includes("diamniadio") || coverage.includes("thies");
          if (zone === "lifestyle / coastal") return coverage.includes("petite côte");
          return coverage.includes(zone);
        })
      );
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
          // Map coverage strings to tag objects with colors
          const tags = item.coverage.map((c: string) => {
            if (c.toLowerCase().includes("dakar")) return { label: c, color: "bg-[#166534] text-white" };
            if (c.toLowerCase().includes("diamniadio") || c.toLowerCase().includes("growth")) return { label: c, color: "bg-[#E0F2FE] text-[#0369A1]" };
            if (c.toLowerCase().includes("petite")) return { label: c, color: "bg-[#FEF3C7] text-[#92400E]" };
            return { label: c, color: "bg-gray-100 text-gray-600" };
          });

          return (
            <div 
              key={i} 
              onClick={() => setSelectedCard({...item, category: item.category || activeType})}
              className="group relative min-h-[230px] flex flex-col w-full mx-auto max-w-[395px] overflow-hidden rounded-b-[16px] border border-white bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition hover:shadow-[0_30px_70px_rgba(0,0,0,0.18)] cursor-pointer active:scale-95"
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
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {tags.map((tag: any, tIdx: number) => (
                      <span key={tIdx} className={`px-4 py-1 rounded-full text-[12px] font-bold ${tag.color}`}>
                        {tag.label}
                      </span>
                    ))}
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
    <main className="min-h-screen bg-white">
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
          <h1 className="text-[40px] font-semibold leading-[1] text-white sm:text-[60px] lg:text-[70px] lg:leading-[70px] uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
            DEVELOPER
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative mx-auto w-full max-w-[1680px] px-4 py-12 sm:py-20 sm:px-6 lg:px-20 overflow-hidden">
        <div className="pointer-events-none absolute -left-40 top-1/4 h-[250px] w-[250px] sm:h-[350px] sm:w-[350px] lg:h-[500px] lg:w-[500px] rounded-full bg-[#40d000]/10 blur-[70px] sm:blur-[90px] lg:blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 top-1/3 h-[250px] w-[250px] sm:h-[350px] sm:w-[350px] lg:h-[500px] lg:w-[500px] rounded-full bg-[#40d000]/10 blur-[70px] sm:blur-[90px] lg:blur-[120px]" />
        <div className="relative z-10">
          <div className="mb-6 sm:mb-10 lg:mb-12">
            <h2 className="text-[20px] sm:text-[30px] lg:text-[44px] font-bold leading-[1.1] tracking-tight text-[#232323]">
              <span className="block">Afrik Abitat</span>
              <span className="block text-[#9233EA]">Partner Network</span>
            </h2>
            <p className="mt-4 text-[14px] sm:text-[16px] max-w-[800px] text-[#555] font-normal leading-relaxed">
              Connecting the Diaspora with Senegal’s top-tier real estate professionals. <br />
              Explore our directory of 100% trusted and verified partners.
            </p>
          </div>

          <div className="grid gap-8 md:gap-10 md:grid-cols-[200px_1fr] lg:grid-cols-[243px_1fr]">
            {/* Filter Box */}
            <div className="h-fit w-full lg:w-[243px] rounded-[16px] bg-[#40d000]/10 p-5 backdrop-blur-[20px] border border-[#40d000]/40">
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
                  <h3 className="text-[18px] sm:text-[20px] font-bold text-[#298B00]">Coverage Zone</h3>
                  {activeZone && (
                    <button 
                      onClick={() => setActiveZone(null)}
                      className="text-[11px] font-bold text-[#1a4a0a] hover:underline"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div className="mt-3 sm:mt-4 flex flex-wrap gap-1.5">
                  {[
                    { label: "Dakar", bg: "bg-[#166534]", text: "text-white" },
                    { label: "Growth Corridor", bg: "bg-[#E0F2FE]", text: "text-[#0369A1]" },
                    { label: "Lifestyle / Coastal", bg: "bg-[#FFFBEB]", text: "text-[#92400E]" },
                    { label: "Emerging", bg: "bg-[#FFFBEB]", text: "text-[#92400E]" },
                  ].map((tag, index) => {
                    const isActive = activeZone === tag.label;
                    return (
                      <button 
                        key={index} 
                        onClick={() => {
                          setActiveZone(isActive ? null : tag.label);
                          setCurrentPage(1);
                        }}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all duration-300 border-2 ${tag.bg} ${tag.text} ${
                          isActive ? "border-[#1a4a0a] scale-110 shadow-lg" : "border-transparent opacity-80 hover:opacity-100"
                        }`}
                      >
                        {tag.label}
                      </button>
                    );
                  })}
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
                  {directoryData.cards.map((card, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => {
                        // Find full details for the card
                        const allDevs = Object.values(directoryData.developers).flat();
                        const details = allDevs.find(d => d.name.includes(card.name)) || card;
                        setSelectedCard({...details, category: "Real Estate Developers"});
                      }}
                      className="group relative min-h-[230px] flex flex-col w-full mx-auto max-w-[395px] overflow-hidden rounded-b-[16px] border border-white bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition hover:shadow-[0_30px_70px_rgba(0,0,0,0.18)] cursor-pointer active:scale-95"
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
                          <div className="mb-2 flex flex-wrap gap-1.5">
                            {card.tags.map((tag, tIdx) => (
                              <span key={tIdx} className={`px-4 py-1 rounded-full text-[12px] font-bold ${tag.color}`}>
                                {tag.label}
                              </span>
                            ))}
                          </div>
                          <div className="pt-0.5">
                            <span className="text-[13px] font-medium text-[#2a6d12] hover:underline">
                              {card.link}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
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
        <div className="rounded-b-[64px] bg-white pb-2">
          {/* Partner Count Section */}
          <section className="relative mx-auto w-full max-w-[1680px] overflow-hidden px-4 py-16 sm:py-24 sm:px-6 lg:px-20">
            {/* Background gradient — bottom-right green glow matching screenshot */}
            <div className="pointer-events-none absolute bottom-0 right-0 h-[200px] w-[200px] sm:h-[300px] sm:w-[300px] lg:h-[420px] lg:w-[420px] rounded-full bg-[#40d000]/20 blur-[80px] sm:blur-[100px] lg:blur-[130px]" />

            <h2 className="relative z-10 mb-10 sm:mb-14 text-center text-[24px] sm:text-[34px] lg:text-[44px] font-semibold tracking-tight text-[#1a1a1a]">
              Partner Count by{" "}
              <span className="text-[#0EA5E9]">Category &amp; Zone</span>
            </h2>

            <div className="relative z-10 overflow-x-auto rounded-[18px] shadow-[0_8px_40px_rgba(0,0,0,0.08)]">
              <table className="w-full min-w-[580px] border-collapse text-center">
                <thead>
                  <tr>
                    <th className="bg-[#1e4d10] py-4 sm:py-6 px-3 sm:px-5 text-[12px] sm:text-[16px] font-bold text-white text-left border-r-2 border-white/30 w-[30%]">
                      Category
                    </th>
                    <th className="bg-[#1e4d10] py-4 sm:py-6 px-3 sm:px-5 text-[12px] sm:text-[16px] font-bold text-white border-r-2 border-white/30 w-[13%]">
                      Total
                    </th>
                    <th className="bg-[#E0F7FC] py-4 sm:py-6 px-3 sm:px-5 text-[12px] sm:text-[16px] font-semibold text-[#0369A1] border-r-2 border-white/30 w-[19%]">
                      Dakar
                    </th>
                    <th className="bg-[#EEF2FF] py-4 sm:py-6 px-3 sm:px-5 text-[12px] sm:text-[16px] font-semibold text-[#1D4ED8] border-r-2 border-white/30 w-[19%]">
                      Diamniadio
                    </th>
                    <th className="bg-[#FFF0E8] py-4 sm:py-6 px-3 sm:px-5 text-[12px] sm:text-[16px] font-semibold text-[#C2410C] w-[19%]">
                      Petite Côte
                    </th>
                  </tr>
                </thead>
                <tbody className="text-[12px] sm:text-[16px] font-medium text-white">
                  {[
                    { cat: "Real Estate Developers", total: 30, dakar: 27, diam: 13, pc: 6 },
                    { cat: "Contractors",            total: 7,  dakar: 7,  diam: 6,  pc: 1 },
                    { cat: "Property Managers",      total: 8,  dakar: 8,  diam: 2,  pc: 1 },
                  ].map((row, i) => (
                    <tr key={i} className="bg-[#40d000]">
                      <td className="py-4 sm:py-5 px-3 sm:px-5 border-r-2 border-white/30 text-left">{row.cat}</td>
                      <td className="py-4 sm:py-5 px-3 sm:px-5 border-r-2 border-white/30">{row.total}</td>
                      <td className="py-4 sm:py-5 px-3 sm:px-5 border-r-2 border-white/30">{row.dakar}</td>
                      <td className="py-4 sm:py-5 px-3 sm:px-5 border-r-2 border-white/30">{row.diam}</td>
                      <td className="py-4 sm:py-5 px-3 sm:px-5">{row.pc}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-[#1e4d10] text-[13px] sm:text-[16px] font-bold text-white">
                    <td className="py-4 sm:py-6 px-3 sm:px-5 border-r-2 border-white/30 text-left">Total</td>
                    <td className="py-4 sm:py-6 px-3 sm:px-5 border-r-2 border-white/30">45</td>
                    <td className="py-4 sm:py-6 px-3 sm:px-5 border-r-2 border-white/30">42</td>
                    <td className="py-4 sm:py-6 px-3 sm:px-5 border-r-2 border-white/30">21</td>
                    <td className="py-4 sm:py-6 px-3 sm:px-5">8</td>
                  </tr>
                </tfoot>
              </table>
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

            <div className="border-b border-gray-100 px-5 pb-6 pt-6 sm:px-12 sm:pb-8 sm:pt-8">
              <h3 className="text-[22px] font-bold text-[#1f1f1f] sm:text-[34px] leading-tight">
                Partner Details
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
                <div className="space-y-6 sm:space-y-8">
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
                </div>
                
                <div className="lg:border-l lg:border-gray-100 lg:pl-10">
                  <h4 className="text-[11px] sm:text-[13px] font-bold uppercase tracking-wider text-gray-400">About the Partner</h4>
                  <p className="mt-3 sm:mt-4 text-[15px] sm:text-[18px] leading-[1.6] sm:leading-[1.8] text-gray-600">
                    {selectedCard.about || selectedCard.desc || "Information currently being updated. This partner provides specialized services within the Senegalese real estate sector, focusing on quality delivery and client transparency."}
                  </p>
                  <div className="mt-6 sm:mt-8 rounded-2xl bg-gray-50 p-5 sm:p-6">
                    <p className="text-[14px] sm:text-[15px] italic text-gray-500">
                      &quot;Dedicated to providing secure and transparent real estate solutions for the African diaspora.&quot;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
