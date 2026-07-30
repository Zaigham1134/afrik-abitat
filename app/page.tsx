"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  FaArrowLeft,
  FaArrowRight,
  FaChevronRight,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPlay,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { HiMiniHandThumbUp, HiMiniHome, HiMiniMapPin, HiMiniUser, HiHeart } from "react-icons/hi2";

import Navbar from "./Navbar";
import FooterContent from "@/app/FooterContent";
import { featuredProjects } from "./featuredProjects";
import { getFeatureIcon } from "./featureIcons";
import { getProjectLogoClassName, getProjectLogoSize, shouldShowBrandLabel } from "./projectLogo";
import { partnerLogos, type PartnerLogo } from "./partnerLogosData";
import { PropertyModal } from "./properties/PropertyModal";
import { HOME_HERO_VIDEO, HOME_HERO_VIDEO_POSTER } from "./media";
import NewsletterSection from "./NewsletterSection";

const badgeVerified = "/100trusted.png";
const blurBackdrop = "/images/banners/blur.png";
const darkOverlay = "/images/banners/dark.png";
const coastlineImage = "/images/products/Luxury.jpg";
const featuredBackdrop = "/images/banners/mask1.png";
const footerLogo = "/images/logos/L1.png";
const heroImage = "/images/categories/home.png";
const mapImage = "/images/misc/map.png";
const gpsIcon = "/images/misc/gps.png";
const projectOne = "/images/products/group.png";
const projectTwo = "/images/products/group1.png";
const insightOne = "/images/products/sk.png";
const insightTwo = "/images/products/sk1.png";
const insightThree = "/images/products/sk2.png";
const borderGreen = "/images/border1.png";
const borderBlur = "/images/border2.png";
const borderWhite = "/images/border3.png";

const actions = ["Buy", "Sell", "Rent", "Advertise"] as const;

const projects = featuredProjects;

const insights = [
  {
    image: insightOne,
    date: "02 March 2026",
    title: "Property By Admin",
    location: "Cisarua, Bogor",
    href: "/blog/1",
  },
  {
    image: insightTwo,
    date: "13 March 2026",
    title: "Property By Admin",
    location: "Cisarua, Bogor",
    href: "/blog/2",
  },
  {
    image: insightThree,
    date: "27 March 2026",
    title: "Property By Admin",
    location: "Cisarua, Bogor",
  },
];

const featuredCarouselProjects = [...projects, ...projects];
const insightCarouselItems = [...insights, ...insights];

function ToggleNote({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: React.ReactNode;
}) {
  return (
    <div className="get-started-toggle-note flex w-full max-w-full items-start gap-4 sm:gap-5 md:gap-6">
      <div className="flex h-[52px] w-[110px] shrink-0 items-center rounded-full bg-[#40d000] shadow-[0_12px_24px_rgba(64,208,0,0.26)] sm:h-[60px] sm:w-[130px]">
        <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[#232323] text-[20px] text-white shadow-md sm:h-[60px] sm:w-[60px] sm:text-[22px]">
          {icon}
        </div>
      </div>
      <div className="get-started-toggle-text min-w-0 flex-1 text-left max-w-[420px] lg:max-w-[600px] xl:max-w-[700px]">
        {text}
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  onViewDetails
}: {
  project: (typeof projects)[number];
  onViewDetails: () => void;
}) {
  return (
    <article className="flex h-full w-full min-w-0 flex-col rounded-[22px] bg-transparent transition-all hover:translate-y-[-5px]">
      <div className="relative aspect-[1.28/1] shrink-0 overflow-hidden rounded-t-[22px]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 767px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="relative z-10 -mt-8 flex min-w-0 flex-1 flex-col items-start overflow-hidden rounded-[22px] bg-white px-4 pb-5 pt-7 text-left md:-mt-9 md:px-5 md:pb-6 md:pt-8 lg:-mt-10 lg:px-8 lg:pb-8 lg:pt-10">
        <h3 className="min-h-[3.2em] w-full text-[15px] font-bold leading-[1.15] tracking-[-0.03em] text-[#424242] line-clamp-3 md:min-h-[3.35em] md:text-[17px] lg:min-h-[3.45em] lg:text-[23px]">
          {project.title}
        </h3>
        <div className="mt-3 flex min-h-[30px] w-full items-center justify-start gap-2 md:mt-4 md:min-h-[32px] md:gap-2.5 lg:min-h-[36px] lg:gap-3">
          <Image
            src={project.logo}
            alt={project.brand}
            width={getProjectLogoSize(project.brand).width}
            height={getProjectLogoSize(project.brand).height}
            className={`h-[26px] w-auto max-w-[150px] shrink-0 object-contain object-left md:h-[28px] md:max-w-[160px] lg:h-[30px] lg:max-w-[170px] ${getProjectLogoClassName(project.brand)}`}
          />
          {shouldShowBrandLabel(project.brand) && (
            <span className="truncate text-[12px] font-bold tracking-tight text-[#424242] md:text-[14px] lg:text-[18px]">
              {project.brand}
            </span>
          )}
        </div>
        <div className="mt-4 grid w-full grid-cols-2 gap-x-2 gap-y-2 md:mt-5 md:gap-x-3 md:gap-y-2.5 lg:mt-7 lg:gap-x-5 lg:gap-y-3">
          {project.features.map((feature) => (
            <div key={feature.text} className="flex min-w-0 items-center gap-1.5 md:gap-2 lg:gap-2.5">
              <span className="shrink-0 text-[12px] text-[#39d000] md:text-[13px] lg:text-[15px]">
                {getFeatureIcon(feature.icon)}
              </span>
              <span className="truncate text-[10px] font-medium text-[#404040] md:text-[11px] lg:text-[13px]">
                {feature.text}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex w-full min-w-0 items-end justify-between gap-2 border-t border-black/8 pt-4 md:gap-3 md:pt-5 lg:gap-4 lg:pt-7">
          <div className="min-w-0 text-[11px] leading-[1.4] text-[#4b4b4b] md:text-[12px] lg:text-[15px] lg:leading-[1.45]">
            <div className="truncate">{project.location[0]}</div>
            <div className="truncate">{project.location[1]}</div>
          </div>
          <button
            onClick={onViewDetails}
            className="flex h-[36px] w-[108px] shrink-0 items-center justify-center rounded-[100px] bg-[#40d000] text-[10px] font-bold text-white shadow-[0_18px_36px_rgba(64,208,0,0.45)] transition hover:translate-y-[-2px] hover:shadow-[0_22px_44px_rgba(64,208,0,0.55)] md:h-[40px] md:w-[124px] md:text-[11px] lg:h-[48px] lg:w-[166px] lg:text-[13px]"
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}

function InsightCard({
  item,
}: {
  item: (typeof insights)[number];
}) {
  return (
    <article className="text-left group flex flex-col items-center">
      <div className="relative aspect-[459/298] w-[85%] overflow-hidden rounded-[18px]">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute bottom-5 left-0 rounded-r-[10px] bg-[#40d000] px-6 py-2.5 text-[14px] font-semibold text-black">
          {item.date}
        </div>
      </div>

      <div className="mt-5 w-[85%] flex items-start justify-between gap-4 px-1">
        <div className="flex-1">
          <h3 className="text-[20px] font-medium leading-tight tracking-[-0.02em] text-[#232323] sm:text-[22px]">
            {item.title}
          </h3>
          <div className="mt-0.5 flex items-center gap-1.5 text-[14px] text-[#6a6a6a]">
            <HiMiniMapPin className="text-[#8a8a8a]" />
            <span>{item.location}</span>
          </div>
        </div>
        {item.href ? (
          <Link
            href={item.href}
            className="shrink-0 rounded-full bg-[#40d000] px-5 py-2.5 text-[14px] font-semibold text-white transition hover:translate-y-[-1px] active:scale-95"
          >
            Read More
          </Link>
        ) : (
          <button className="shrink-0 rounded-full bg-[#40d000] px-5 py-2.5 text-[14px] font-semibold text-white transition hover:translate-y-[-1px] active:scale-95">
            Read More
          </button>
        )}
      </div>
    </article>
  );
}

// ─── Infinite draggable partner logo slider ───────────────────────────────────
const LOGO_COPIES = 4; // repeat logos N times so there's always content to scroll into
const PARTNER_QUOTE =
  "Dedicated to providing secure and transparent real estate solutions for the African diaspora.";

function PartnerLogoSlider({ logos }: { logos: PartnerLogo[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0, dragged: false });
  const [activePartner, setActivePartner] = useState<PartnerLogo | null>(null);

  useEffect(() => {
    if (!activePartner) return;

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
      if (e.key === "Escape") setActivePartner(null);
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
  }, [activePartner]);

  // After mount, jump to the second copy so both left and right have room
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    // scrollWidth is logos × LOGO_COPIES wide; start at 1 set in
    const oneSetWidth = el.scrollWidth / LOGO_COPIES;
    el.scrollLeft = oneSetWidth;
  }, []);

  function onScroll() {
    const el = trackRef.current;
    if (!el) return;
    const oneSetWidth = el.scrollWidth / LOGO_COPIES;
    // If we've scrolled past the last copy, jump back one set
    if (el.scrollLeft >= oneSetWidth * (LOGO_COPIES - 1)) {
      el.scrollLeft -= oneSetWidth;
    }
    // If we've scrolled before the first copy, jump forward one set
    if (el.scrollLeft <= 0) {
      el.scrollLeft += oneSetWidth;
    }
  }

  function onMouseDown(e: React.MouseEvent<HTMLDivElement>) {
    const el = trackRef.current;
    if (!el) return;
    drag.current = { active: true, startX: e.pageX - el.offsetLeft, scrollLeft: el.scrollLeft, dragged: false };
  }
  function onMouseLeave() { drag.current.active = false; }
  function onMouseUp() { drag.current.active = false; }
  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = trackRef.current;
    if (!drag.current.active || !el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - drag.current.startX) * 1.5;
    if (Math.abs(walk) > 5) drag.current.dragged = true;
    el.scrollLeft = drag.current.scrollLeft - walk;
  }

  // Touch support
  function onTouchStart(e: React.TouchEvent<HTMLDivElement>) {
    const el = trackRef.current;
    if (!el) return;
    drag.current = { active: true, startX: e.touches[0].pageX - el.offsetLeft, scrollLeft: el.scrollLeft, dragged: false };
  }
  function onTouchEnd() { drag.current.active = false; }
  function onTouchMove(e: React.TouchEvent<HTMLDivElement>) {
    const el = trackRef.current;
    if (!drag.current.active || !el) return;
    const x = e.touches[0].pageX - el.offsetLeft;
    const walk = (x - drag.current.startX) * 1.5;
    if (Math.abs(walk) > 5) drag.current.dragged = true;
    el.scrollLeft = drag.current.scrollLeft - walk;
  }

  const repeatedLogos = Array.from({ length: LOGO_COPIES }, (_, i) =>
    logos.map((logo) => ({ ...logo, key: `${i}-${logo.name}` }))
  ).flat();

  return (
    <>
      <div
        ref={trackRef}
        className="mt-16 flex w-full min-w-0 items-center gap-10 overflow-x-auto sm:gap-14 lg:gap-20 cursor-grab active:cursor-grabbing select-none"
        style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" } as React.CSSProperties}
        onScroll={onScroll}
        onMouseDown={onMouseDown}
        onMouseLeave={onMouseLeave}
        onMouseUp={onMouseUp}
        onMouseMove={onMouseMove}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchMove={onTouchMove}
      >
        {repeatedLogos.map((partner) => (
          <div
            key={partner.key}
            className="flex h-[56px] w-[160px] shrink-0 cursor-pointer items-center justify-center transition-opacity hover:opacity-80 sm:h-[64px] sm:w-[180px] lg:h-[70px] lg:w-[200px]"
            onClick={() => {
              if (!drag.current.dragged) setActivePartner(partner);
            }}
          >
            <Image
              src={partner.src}
              alt={partner.alt}
              width={200}
              height={70}
              className={`max-h-full max-w-full object-contain pointer-events-none ${partner.darkLogo ? "brightness-0" : ""}`}
              draggable={false}
            />
          </div>
        ))}
      </div>

      {activePartner && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[rgba(244,244,240,0.4)] px-4 py-8 backdrop-blur-md overscroll-none"
          onClick={() => setActivePartner(null)}
        >
          <div
            className="relative w-full max-w-[min(100%,520px)] overflow-hidden rounded-[20px] border border-white/70 bg-white/92 shadow-[0_24px_60px_rgba(0,0,0,0.16)] sm:max-w-[560px]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePartner(null)}
              aria-label="Close partner details"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/6 text-[18px] text-[#3d3d3d] transition hover:bg-black/10"
            >
              ×
            </button>

            <div className="max-h-[70vh] overflow-y-auto px-5 pb-6 pt-5 sm:px-7 sm:pb-7 sm:pt-6">
              <h3 className="pr-10 text-[20px] font-bold leading-tight text-[#1f1f1f] sm:text-[26px]">
                {activePartner.name}
              </h3>
              <p className="mt-1 text-[12px] font-bold uppercase tracking-widest text-[#40d000] sm:text-[13px]">
                {activePartner.category}
              </p>
              <h4 className="mt-5 text-[11px] font-bold uppercase tracking-wider text-gray-400 sm:mt-6 sm:text-[12px]">
                About the Partner
              </h4>
              <p className="mt-3 text-[14px] leading-[1.65] text-gray-600 sm:text-[15px] sm:leading-[1.75]">
                {activePartner.about}
              </p>
              <div className="mt-5 rounded-2xl bg-gray-50 p-4 sm:mt-6 sm:p-5">
                <p className="text-[13px] italic leading-[1.6] text-gray-500 sm:text-[14px]">
                  &quot;{PARTNER_QUOTE}&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function Page() {
  const router = useRouter();
  const [activeAction, setActiveAction] = useState<(typeof actions)[number]>("Buy");
  const [featuredProjectIndex, setFeaturedProjectIndex] = useState(0);
  const [insightIndex, setInsightIndex] = useState(0);
  const [cardsToAdvance, setCardsToAdvance] = useState(3);
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [heroFilters, setHeroFilters] = useState({
    country: "Choose Type",
    minPrice: "Min. Range",
    maxPrice: "Max. Range",
  });
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    countryCode: "+1",
    email: "",
    phone: "",
    message: "",
  });
  const featuredCarouselRef = useRef<HTMLDivElement | null>(null);
  const insightsCarouselRef = useRef<HTMLDivElement | null>(null);
  const getStartedToggleRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setCardsToAdvance(3);
      } else {
        setCardsToAdvance(1);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const toggle = getStartedToggleRef.current;
    if (!toggle) return;

    const isZoom125 = () => {
      if (window.innerWidth < 768) return false;

      const scale = window.visualViewport?.scale ?? 1;
      return scale >= 1.22 && scale <= 1.28;
    };

    const syncToggleAtZoom125 = () => {
      if (isZoom125()) {
        toggle.classList.add("get-started-toggle-zoom125");
      } else {
        toggle.classList.remove("get-started-toggle-zoom125");
      }
    };

    syncToggleAtZoom125();
    window.addEventListener("resize", syncToggleAtZoom125);
    window.visualViewport?.addEventListener("resize", syncToggleAtZoom125);

    return () => {
      window.removeEventListener("resize", syncToggleAtZoom125);
      window.visualViewport?.removeEventListener("resize", syncToggleAtZoom125);
      toggle.classList.remove("get-started-toggle-zoom125");
    };
  }, []);

  useEffect(() => {
    if (window.location.hash !== "#get-started") return;

    const scrollToContact = () => {
      document.getElementById("get-started")?.scrollIntoView({ behavior: "smooth" });
    };

    scrollToContact();
    const timeoutId = window.setTimeout(scrollToContact, 150);

    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const container = featuredCarouselRef.current;

    if (!container) {
      return;
    }

    const scrollToFeaturedProject = (behavior: ScrollBehavior) => {
      const firstCard = container.querySelector<HTMLElement>("[data-featured-card='0']");

      if (!firstCard) {
        return;
      }

      const computedStyle = window.getComputedStyle(container);
      const gapValue = computedStyle.columnGap || computedStyle.gap || "0";
      const gap = Number.parseFloat(gapValue) || 0;
      const cardSpan = firstCard.getBoundingClientRect().width + gap;

      container.scrollTo({
        left: featuredProjectIndex * cardSpan,
        behavior,
      });
    };

    scrollToFeaturedProject("smooth");

    const handleResize = () => {
      scrollToFeaturedProject("auto");
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [featuredProjectIndex]);

  const handleHeroFilterChange = (key: keyof typeof heroFilters, value: string) => {
    setHeroFilters((current) => ({ ...current, [key]: value }));
  };

  const handleHeroSearch = () => {
    const params = new URLSearchParams();

    if (heroFilters.country !== "Choose Type") {
      params.set("country", heroFilters.country);
      params.set("search", heroFilters.country);
    }

    if (heroFilters.minPrice !== "Min. Range") {
      params.set("minPrice", heroFilters.minPrice);
    }

    if (heroFilters.maxPrice !== "Max. Range") {
      params.set("maxPrice", heroFilters.maxPrice);
    }

    const query = params.toString();
    router.push(query ? `/properties?${query}` : "/properties");
  };

  useEffect(() => {
    const container = insightsCarouselRef.current;

    if (!container) {
      return;
    }

    const scrollToInsight = (behavior: ScrollBehavior) => {
      const firstCard = container.querySelector<HTMLElement>("[data-insight-card='0']");

      if (!firstCard) {
        return;
      }

      const computedStyle = window.getComputedStyle(container);
      const gapValue = computedStyle.columnGap || computedStyle.gap || "0";
      const gap = Number.parseFloat(gapValue) || 0;
      const cardSpan = firstCard.getBoundingClientRect().width + gap;

      container.scrollTo({
        left: insightIndex * cardSpan,
        behavior,
      });
    };

    scrollToInsight("smooth");

    const handleResize = () => {
      scrollToInsight("auto");
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [insightIndex]);

  return (
    <main className="relative min-h-screen w-full max-w-full overflow-x-clip bg-[radial-gradient(circle_at_top_left,#eef6e8_0%,#f5f5f1_10%,#f2f2ee_35%,#f4f4f0_100%)]">
      <div className="absolute inset-x-0 top-0 h-[1000px] overflow-hidden pointer-events-none z-0">
        <div className="absolute -right-[150px] -top-[150px] h-[300px] w-[300px] sm:h-[450px] sm:w-[450px] lg:h-[600px] lg:w-[600px] rounded-full bg-[#40d000]/10 blur-[80px] sm:blur-[100px] lg:blur-[140px]" />

      </div>
      <Navbar />

      <section className="mx-auto flex w-full max-w-[1280px] flex-col gap-6 px-4 pb-6 pt-8 sm:px-6 md:gap-8 md:pb-8 md:pt-10 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="mx-auto lg:ml-8 flex-1 text-center text-[14px] sm:text-[15px] md:text-[15px] font-normal leading-[1.5] sm:leading-[1.6] tracking-normal text-[#000000]">
          We bridge the gap between the african diaspora and trusted real
          <br />
          Estate developers and professionals across the continent, making
          <br />
          property investment more transparent, secure and accessible
        </div>
        <div className="flex flex-col md:flex-row items-center gap-3 md:gap-4 md:shrink-0 lg:mr-6">
          <div className="text-[42px] sm:text-[54px] md:text-[48px] lg:translate-x-[1%] lg:text-[60px] leading-none font-medium tracking-[-0.05em] text-[#6DBF49]">
            100B +
          </div>
          <div className="flex flex-col gap-0 text-center md:text-left">
            <div className="text-[18px] sm:text-[22px] md:text-[20px] lg:translate-x-[4%] lg:text-[25px] font-medium text-[#1a1a1a] leading-tight">
              African Diaspora Investments
            </div>
            <div className="text-[13px] sm:text-[15px] md:text-[14px] lg:translate-x-[1%] lg:text-[16px] font-medium text-[#6DBF49] leading-normal">
              Money sent each year to the homeland by the diaspora
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden min-h-[95vh]">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt="Dream home exterior"
            fill
            preload
            sizes="100vw"
            className="object-cover brightness-90"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="relative mx-auto flex min-h-[95vh] w-full max-w-[1280px] flex-col items-center px-4 pb-16 pt-28 text-center sm:px-6 lg:px-10 lg:pt-36">
          <h1 className="max-w-[910px] text-[32px] leading-[1.1] sm:leading-[0.98] font-bold tracking-[-0.06em] text-white sm:text-[52px] md:text-[48px] lg:text-[72px]">
            Own <span className="text-[#ffb400]">Your Dream Home</span>
            <span> In Africa With Confidence</span>
          </h1>

          <div className="mt-20 w-full text-left">
            <div className="flex items-end ml-2 sm:ml-3 flex-wrap gap-y-0 lg:translate-x-[1%]">
              {actions.map((action) => {
                const isActive = activeAction === action;
                if (action === "Buy") {
                  return (
                    <Link
                      key={action}
                      href="/partners"
                      className={`px-3 sm:px-5 min-w-0 flex h-[38px] sm:h-[40px] items-center justify-center rounded-t-[12px] text-[13px] sm:text-[15px] shadow-[0_6px_16px_rgba(0,0,0,0.12)] transition ${isActive
                        ? "bg-[#298B00] text-white"
                        : "bg-white/85 text-[#676767]"
                        }`}
                    >
                      {action}
                    </Link>
                  );
                }
                return (
                  <button
                    key={action}
                    type="button"
                    onClick={() => {
                      setActiveAction(action);
                      const el = document.getElementById("get-started");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`px-3 sm:px-5 min-w-0 flex h-[38px] sm:h-[40px] items-center justify-center rounded-t-[12px] text-[13px] sm:text-[15px] shadow-[0_6px_16px_rgba(0,0,0,0.12)] transition ${isActive
                      ? "bg-[#298B00] text-white"
                      : "bg-white/85 text-[#676767]"
                      }`}
                  >
                    {action}
                  </button>
                );
              })}
            </div>

            <div className="mx-auto w-full max-w-full h-auto lg:h-[160px] flex items-center rounded-[24px] bg-[#40d000]/50 backdrop-blur-[10px] px-3 sm:px-4 py-5 sm:py-6 lg:px-8 lg:py-0">
              <div className="flex w-full flex-col sm:grid sm:grid-cols-2 lg:flex lg:flex-row lg:items-center justify-between gap-4 sm:gap-5 lg:gap-2">
                {/* Categories */}
                <div className="flex-1 space-y-2 sm:space-y-3 w-full lg:pr-8">
                  <label className="block text-[14px] sm:text-[16px] lg:text-[18px] font-medium text-white">
                    Categories
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={(e) => {
                        const target = e.currentTarget;
                        const msg = target.parentElement?.querySelector('.coming-soon-msg') as HTMLElement | null;
                        if (msg) {
                          msg.style.display = msg.style.display === 'block' ? 'none' : 'block';
                        }
                      }}
                      className="h-[44px] sm:h-[48px] w-full rounded-[8px] border border-white/40 bg-white/10 px-3 sm:px-4 text-left text-[12px] sm:text-[14px] text-white outline-none cursor-pointer transition hover:bg-white/20"
                    >
                      Select Location
                    </button>
                    <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                      <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1L5 5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div className="coming-soon-msg absolute left-0 top-full z-10 mt-2 w-full rounded-[8px] border border-white/30 bg-[#2a8c00]/90 backdrop-blur-sm px-4 py-3 text-center text-[13px] sm:text-[14px] font-semibold text-white shadow-lg" style={{ display: 'none' }}>
                      Coming Soon
                    </div>
                  </div>
                </div>

                <div className="hidden lg:block h-[91px] w-[1px] bg-[#E4E4E4]/30" />

                {/* Countries */}
                <div className="flex-1 space-y-2 sm:space-y-3 w-full lg:px-8">
                  <label className="block text-[14px] sm:text-[16px] lg:text-[18px] font-medium text-white">
                    Countries
                  </label>
                  <div className="relative">
                    <select
                      value={heroFilters.country}
                      onChange={(event) => handleHeroFilterChange("country", event.target.value)}
                      className="h-[44px] sm:h-[48px] w-full appearance-none rounded-[8px] border border-white/40 bg-white/10 px-3 sm:px-4 text-[12px] sm:text-[14px] text-white outline-none"
                    >
                      <option className="text-black">Choose Type</option>
                      <option className="text-black">Senegal</option>
                      <option className="text-black">Cote d&apos;Ivoire</option>
                      <option className="text-black">Ghana</option>
                      <option className="text-black">Guinea Conakry</option>
                      <option className="text-black">Gambia</option>
                      <option className="text-black">Mali</option>
                      <option className="text-black">Burkina Faso</option>
                      <option className="text-black">Guinèe Bissau</option>
                      <option className="text-black">Cap Vert</option>
                      <option className="text-black">Mauritania</option>
                      <option className="text-black">Sierra Leone</option>
                      <option className="text-black">Liberia</option>
                    </select>
                    <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                      <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1L5 5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="hidden lg:block h-[91px] w-[1px] bg-[#E4E4E4]/30" />

                {/* Price Range */}
                <div className="flex-1 space-y-2 sm:space-y-3 w-full lg:px-8">
                  <label className="block text-[14px] sm:text-[16px] lg:text-[18px] font-medium text-white">
                    Price Range
                  </label>
                  <div className="relative">
                    <select
                      value={heroFilters.minPrice}
                      onChange={(event) => handleHeroFilterChange("minPrice", event.target.value)}
                      className="h-[44px] sm:h-[48px] w-full appearance-none rounded-[8px] border border-white/40 bg-white/10 px-3 sm:px-4 text-[12px] sm:text-[14px] text-white outline-none"
                    >
                      <option className="text-black">Min. Range</option>
                      <option className="text-black">$50,000</option>
                      <option className="text-black">$100,000</option>
                      <option className="text-black">$200,000</option>
                      <option className="text-black">$300,000</option>
                      <option className="text-black">$500,000</option>
                      <option className="text-black">$750,000</option>
                      <option className="text-black">$1,000,000</option>
                      <option className="text-black">$2,000,000</option>
                      <option className="text-black">$5,000,000</option>
                    </select>
                    <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                      <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1L5 5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="hidden lg:block h-[91px] w-[1px] bg-[#E4E4E4]/30" />

                {/* Max */}
                <div className="flex-1 space-y-2 sm:space-y-3 w-full lg:px-8">
                  <label className="block text-[14px] sm:text-[16px] lg:text-[18px] font-medium text-transparent select-none">
                    Max
                  </label>
                  <div className="relative">
                    <select
                      value={heroFilters.maxPrice}
                      onChange={(event) => handleHeroFilterChange("maxPrice", event.target.value)}
                      className="h-[44px] sm:h-[48px] w-full appearance-none rounded-[8px] border border-white/40 bg-white/10 px-3 sm:px-4 text-[12px] sm:text-[14px] text-white outline-none"
                    >
                      <option className="text-black">Max. Range</option>
                      <option className="text-black">$1,000,000</option>
                      <option className="text-black">$2,000,000</option>
                      <option className="text-black">$5,000,000</option>
                      <option className="text-black">$10,000,000</option>
                      <option className="text-black">$20,000,000</option>
                      <option className="text-black">$50,000,000</option>
                      <option className="text-black">$100,000,000</option>
                      <option className="text-black">$500,000,000</option>
                      <option className="text-black">$1,000,000,000</option>
                    </select>
                    <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                      <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1L5 5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>



                <div className="w-full sm:col-span-2 lg:col-span-[unset] lg:w-auto lg:pl-4">
                  <button
                    type="button"
                    onClick={handleHeroSearch}
                    className="h-[44px] sm:h-[52px] lg:h-[55px] w-full lg:w-auto rounded-full bg-white px-6 sm:px-10 text-[13px] sm:text-[15px] lg:text-[16px] font-semibold text-[#40d000] shadow-[0_0_50px_rgba(255,255,255,0.7)] hover:translate-y-[-1px] transition-all"
                  >
                    Search Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full overflow-x-clip py-20">
        <div className="pointer-events-none absolute inset-y-[-200px] left-0 right-0 z-0 overflow-hidden">
          <div className="absolute -left-[200px] top-[30%] -translate-y-1/2 h-[300px] w-[300px] sm:h-[450px] sm:w-[450px] lg:h-[600px] lg:w-[600px] rounded-full bg-[#40d000]/10 blur-[80px] sm:blur-[100px] lg:blur-[140px]" />
        </div>
        <div className="relative z-10 mx-auto w-full min-w-0 max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="w-full bg-transparent px-1 py-2">
            <div className="flex w-full flex-col justify-between gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex-1 text-center lg:text-left">
                <h2 className="text-[26px] sm:text-[36px] md:text-[42px] lg:text-[56px] leading-[1.15] sm:leading-[1.1] tracking-[-0.05em] text-[#414141]">
                  Our Trusted <span className="text-[#00138A]">Partners</span><br />
                  <span className="text-[#00138A]">in <span>Sènègal</span></span>
                </h2>

                <p className="mt-4 sm:mt-5 max-w-full lg:max-w-[800px] text-[14px] sm:text-[15px] md:text-[16px] leading-[1.5] sm:leading-[1.6] text-[#71717a] font-normal mx-auto lg:mx-0">
                  We just don&apos;t list partners, we carefully vet them. Each developer, contractor, and manager is
                  <br />
                  strictly evaluated to meet our high-trust criteria to earn a &quot;100% Trusted &amp; Verified&quot; stamp
                </p>

                <button
                  onClick={() => document.getElementById("get-started")?.scrollIntoView({ behavior: "smooth" })}
                  className="mx-auto lg:mx-0 mt-6 sm:mt-8 flex w-[200px] sm:w-[214px] h-[44px] sm:h-[48px] items-center justify-center rounded-full bg-[#40d000] text-[14px] sm:text-[16px] font-medium text-white shadow-[0_15px_30px_rgba(64,208,0,0.35)] transition-all hover:translate-y-[-2px] hover:shadow-[0_20px_40px_rgba(64,208,0,0.45)]"
                >
                  Become a Partner
                </button>
              </div>

              <div className="relative mx-auto h-[140px] w-[140px] shrink-0 sm:h-[180px] sm:w-[180px] md:h-[210px] md:w-[210px] lg:mx-0 lg:ml-auto">
                <Image
                  src={badgeVerified}
                  alt="Verified Afrik Abitat badge"
                  fill
                  sizes="220px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          <PartnerLogoSlider logos={partnerLogos} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-10 py-16">
        <div className="mx-auto w-full min-h-[975px] rounded-[24px] bg-white/50 px-6 py-10 sm:px-8 md:pl-[60px] md:pr-[40px] md:py-[80px] lg:min-h-[820px] lg:pl-[72px] lg:pr-[32px] lg:py-[64px] xl:min-h-[975px] xl:pl-[140px] xl:pr-[60px] xl:py-[120px]">
          <div className="flex flex-col gap-7 md:flex-row md:items-start md:justify-between">
            <div className="max-w-none">
              <h2 className="text-[28px] sm:text-[40px] md:text-[44px] lg:text-[48px] xl:text-[68px] leading-[1.1] sm:leading-[1.02] tracking-[-0.06em] text-[#434343]">
                Build Your Legacy <span className="text-[#ef4639]">Back Home</span>
              </h2>
              <p className="mt-5 sm:mt-7 max-w-[950px] text-[15px] sm:text-[18px] md:text-[17px] lg:text-[18px] xl:text-[20px] leading-[1.4] text-[#7b7b7b]">
                We are your gateway to trusted real estate. We&apos;ve done the
                vetting so you can focus on building what matters most,{" "}
                <span className="text-[#40d000] font-semibold">Wealth and Lasting Legacy...</span>
              </p>
            </div>
            <div className="md:pr-[20px] lg:pr-[24px] xl:pr-[180px]">
              <ToggleNote
                icon={<Image src="/images/icons/findyourdream.png" alt="" width={22} height={22} className="object-contain" />}
                text={
                  <>
                    <span className="whitespace-nowrap">Find your Dream Home</span> <br />
                    <span className="whitespace-nowrap">with a Verified Partner</span>
                  </>
                }
              />
            </div>
          </div>

          <div className="relative mt-8 min-h-[620px] sm:min-h-[700px] md:min-h-[400px] lg:min-h-[430px] xl:min-h-[580px]">
            <div className="relative h-[280px] overflow-hidden rounded-[28px] sm:h-[420px] md:h-[350px] md:w-[65%] lg:h-[390px] lg:w-[68%] xl:h-[580px] xl:w-[65%]">
              <Image
                src={coastlineImage}
                alt="Luxury coastline property"
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 85vw, 72vw"
                className="object-cover object-center"
              />
            </div>

            <div className="absolute top-[180px] left-0 right-0 mx-auto w-full max-w-[92%] sm:top-[280px] md:top-[50%] md:-translate-y-1/2 md:right-[1%] md:left-auto md:w-[55%] md:h-[300px] md:max-w-none flex items-center justify-center rounded-[24px] bg-[#C7C7C7]/24 backdrop-blur-[12px] md:mt-0 md:p-[2%] lg:right-[2%] lg:w-[64%] lg:h-[330px] xl:right-[5%] xl:w-[60%] xl:h-[508px]">
              <div className="w-full h-full rounded-[24px] bg-white/50 px-6 py-6 sm:px-10 sm:py-10 backdrop-blur-[32px] md:px-8 md:py-6 flex flex-col justify-center lg:px-8 lg:py-7 xl:px-14 xl:py-16">
                <p className="max-w-[740px] text-[15px] leading-[1.6] font-medium text-[#2d2d2d] sm:text-[17px] md:text-[15px] md:leading-[1.5] lg:text-[15px] lg:leading-[1.55] xl:text-[17px] xl:leading-[1.7]">
                  Our platform connects African Diaspora investors with a trusted
                  network of developers and other partners to make real estate
                  experience in Africa transparent, secure and successful.
                </p>

                <div className="mt-8 md:mt-6 grid gap-4 md:gap-6 grid-cols-3 lg:mt-7 lg:gap-5 xl:mt-14 xl:gap-10">
                  <div>
                    <div className="inline-flex flex-nowrap items-baseline whitespace-nowrap text-[20px] min-[400px]:text-[24px] sm:text-[42px] md:text-[32px] lg:text-[34px] xl:text-[64px] leading-none tracking-[-0.07em] font-semibold text-[#39d000]">
                      <span>50M</span>
                      <span className="ml-1">+</span>
                    </div>
                    <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-2.5 text-[11px] sm:text-[14px] md:text-[13px] lg:text-[12px] xl:text-[15px] font-medium text-[#4a4a4a]">
                      <span className="text-[#39d000] shrink-0 mt-0.5">
                        <Image src="/images/icons/home.png" alt="" width={16} height={16} className="object-contain" />
                      </span>
                      <span>Housing units deficit in Africa</span>
                    </div>
                  </div>
                  <div>
                    <div className="inline-flex flex-nowrap items-baseline whitespace-nowrap text-[20px] min-[400px]:text-[24px] sm:text-[42px] md:text-[32px] lg:text-[34px] xl:text-[64px] leading-none tracking-[-0.07em] font-semibold text-[#39d000]">
                      <span>100B</span>
                      <span className="ml-1">+</span>
                    </div>
                    <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-2.5 text-[11px] sm:text-[14px] md:text-[13px] lg:text-[12px] xl:text-[15px] font-medium text-[#4a4a4a]">
                      <span className="text-[#39d000] shrink-0 mt-0.5">
                        <Image src="/images/icons/client.png" alt="" width={16} height={16} className="object-contain" />
                      </span>
                      <span>Money sent each year to the homeland by the African Diaspora</span>
                    </div>
                  </div>
                  <div>
                    <div className="inline-flex flex-nowrap items-baseline whitespace-nowrap text-[20px] min-[400px]:text-[24px] sm:text-[42px] md:text-[32px] lg:text-[34px] xl:text-[64px] leading-none tracking-[-0.07em] font-semibold text-[#39d000]">
                      <span>45M</span>
                      <span className="ml-1">+</span>
                    </div>
                    <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-2.5 text-[11px] sm:text-[14px] md:text-[13px] lg:text-[12px] xl:text-[15px] font-medium text-[#4a4a4a]">
                      <span className="text-[#39d000] shrink-0 mt-0.5">
                        <Image src="/images/icons/agent.png" alt="" width={16} height={16} className="object-contain" />
                      </span>
                      <span>1st Generation of African diaspora globally</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full">
        <div className="absolute inset-y-[-200px] left-0 right-0 pointer-events-none z-0">
          <div className="absolute -left-[200px] bottom-[10%] h-[300px] w-[300px] sm:h-[450px] sm:w-[450px] lg:h-[600px] lg:w-[600px] rounded-full bg-[#40d000]/10 blur-[80px] sm:blur-[100px] lg:blur-[140px]" />
          <div className="absolute -top-[-10px] right-[-0%] h-[400px] w-[200px] sm:h-[600px] sm:w-[300px] lg:h-[800px] lg:w-[400px] rounded-full bg-[#40d000]/10 blur-[80px] sm:blur-[100px] lg:blur-[140px]" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[1560px] px-4 py-12 sm:px-6 lg:pl-24 lg:pr-10 lg:py-0">
          <div className="rounded-[0_0_18px_18px] bg-transparent px-4 py-8 sm:px-8 lg:px-[90px] lg:py-[56px]">
            <div className="grid gap-12 md:grid-cols-1 lg:grid-cols-[450px_1fr] xl:grid-cols-[500px_1fr] items-center">
              <div className="space-y-10">
                {/* <ToggleNote
                  icon={<Image src="/images/icons/money.png" alt="" width={24} height={24} className="object-contain" />}
                text="Smart tools and modern design for easier property search."
              /> */}
                <div className="relative top-10 lg:top-20 lg:-ml-36 xl:-ml-40 mx-auto aspect-square w-full max-w-[500px]">
                  <Image
                    src={mapImage}
                    alt="Map of Africa"
                    fill
                    sizes="500px"
                    className="object-contain"
                  />
                  <div className="absolute left-[12%] top-[18%] flex flex-col items-center">
                    <div className="relative mb-1 whitespace-nowrap rounded-full bg-gradient-to-b from-[#3a3a3a] to-[#121212] px-6 py-2 text-[12px] font-normal text-white shadow-[0_8px_16px_rgba(0,0,0,0.4)]">
                      Sènègal
                    </div>
                    <div className="relative">
                      <HiMiniMapPin className="text-[34px] text-[#29d000] drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]" />
                      <div className="absolute top-[7px] left-1/2 -translate-x-1/2 h-[13px] w-[13px] rounded-full bg-white shadow-inner" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center lg:pl-10 lg:text-left xl:pl-0 lg:-ml-20 mt-4 md:-mt-16 lg:-mt-36">
                <h2 className="text-[24px] sm:text-[32px] md:text-[40px] lg:text-[52px] xl:text-[55px] leading-[1.15] sm:leading-[1.1] tracking-normal lg:tracking-[-0.05em] text-[#414141]">
                  Browse <span className="text-[#00B0D8]">Projects &amp; Partners</span>
                  <br />
                  <span className="text-[#00B0D8]">in <span>Sènègal</span></span>
                </h2>

                <div className="mt-5 lg:mt-8 grid gap-10 md:grid-cols-2">
                  <div>
                    <h3 className="text-[20px] sm:text-[24px] md:text-[26px] lg:text-[30px] leading-[1.1] sm:leading-[1.08] tracking-[-0.05em] font-medium text-black">
                      Verified
                      <br />
                      Developers
                    </h3>
                    <Link
                      href="/properties"
                      className="mt-4 sm:mt-5 lg:mt-8 inline-flex min-w-[140px] sm:min-w-[160px] items-center justify-center rounded-full bg-[#40d000] py-2 sm:py-2.5 px-4 sm:px-6 text-[13px] sm:text-[15px] font-semibold text-white shadow-[0_20px_40px_rgba(64,208,0,0.4)] transition hover:translate-y-[-2px] hover:shadow-[0_25px_50px_rgba(64,208,0,0.5)]"
                    >
                      Explore
                    </Link>
                  </div>
                  <div>
                    <h3 className="text-[20px] sm:text-[24px] md:text-[26px] lg:text-[30px] leading-[1.1] sm:leading-[1.08] tracking-[-0.05em] font-medium text-black">
                      Trusted
                      <br />
                      Professionals
                    </h3>
                    <Link
                      href="/partners"
                      className="mt-4 sm:mt-5 lg:mt-8 inline-flex min-w-[140px] sm:min-w-[160px] items-center justify-center rounded-full bg-[#40d000] py-2 sm:py-2.5 px-4 sm:px-6 text-[13px] sm:text-[15px] font-semibold text-white shadow-[0_18px_36px_rgba(64,208,0,0.35)] transition hover:translate-y-[-1px]"
                    >
                      Connect
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-10 py-16">
        <div className="absolute inset-x-0 top-16 h-[580px] md:h-[700px] lg:h-[810px] rounded-[42px] bg-white" />
        <div className="relative mx-auto w-full pt-12 md:pt-16 lg:pt-20 text-center">
          <h2 className="text-[28px] sm:text-[38px] md:text-[44px] lg:text-[46px] xl:text-[66px] leading-none tracking-[-0.05em] text-[#4a4a4a]">
            Featured <span className="text-[#ffb400]">Projects</span>
          </h2>
          <p className="mx-auto mt-3 sm:mt-4 max-w-none text-[16px] sm:text-[20px] md:text-[22px] lg:text-[25px] leading-[1.2] font-normal text-[#4a4a4a]">
            Exclusive Partners
            <br />
            & Top Real Estate Developments
          </p>

          <div className="relative mt-10 pb-4">
            <div className="relative mx-auto hidden min-h-[400px] w-full max-w-full overflow-hidden rounded-[42px] shadow-[0_18px_55px_rgba(135,149,120,0.18)] md:block lg:min-h-[480px]">
              <Image
                src={featuredBackdrop}
                alt="Featured projects background"
                fill
                sizes="(max-width: 1439px) 100vw, 1460px"
                className="object-cover"
              />
              <Image
                src={darkOverlay}
                alt=""
                fill
                sizes="(max-width: 1439px) 100vw, 1460px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/5" />
            </div>

            <div className="relative z-10 mx-auto mt-0 w-full max-w-[1320px] md:-mt-[290px] lg:-mt-[360px]">
              <div className="relative overflow-hidden px-0 py-4 sm:px-2 md:overflow-visible lg:px-4">
                <div className="pointer-events-none absolute inset-0 hidden md:block">
                  <div className="absolute inset-x-0 bottom-0 -top-3 left-1/2 w-[96%] -translate-x-1/2 rounded-[24px] bg-gradient-to-b from-white/30 to-black/10 backdrop-blur-[15px] lg:w-[93%]">
                  </div>
                </div>

                <div className="mx-2 sm:mx-4 md:mx-4 lg:mx-14">
                  <div
                    ref={featuredCarouselRef}
                    className="relative z-10 flex min-w-0 items-stretch snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-2 md:gap-5 lg:gap-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {featuredCarouselProjects.map((project, index) => (
                      <div
                        key={`${project.brand}-${project.title}-${index}`}
                        data-featured-card={index}
                        className="flex h-full min-w-0 w-full shrink-0 snap-center overflow-hidden max-md:w-full md:w-[calc((100%-40px)/3)] lg:w-[calc((100%-80px)/3)]"
                      >
                        <ProjectCard project={project} onViewDetails={() => setSelectedProperty(project)} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                setFeaturedProjectIndex((current) =>
                  current - cardsToAdvance < 0 ? Math.max(0, featuredCarouselProjects.length - cardsToAdvance) : current - cardsToAdvance,
                )
              }
              aria-label="Show previous featured projects"
              className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#40d000] text-white shadow-[0_16px_32px_rgba(64,208,0,0.38)] transition hover:scale-105"
            >
              <FaArrowLeft className="text-[18px] stroke-[2]" />
            </button>
            <button
              type="button"
              onClick={() =>
                setFeaturedProjectIndex((current) => (current + cardsToAdvance) % featuredCarouselProjects.length)
              }
              aria-label="Show next featured projects"
              className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#3d3d3d] text-white shadow-[0_16px_32px_rgba(0,0,0,0.25)] transition hover:scale-105"
            >
              <FaArrowRight className="text-[18px] stroke-[2]" />
            </button>
          </div>
        </div>
      </section>

      <section className="relative w-full py-20">
        <div className="absolute inset-y-[-200px] left-0 right-0 pointer-events-none z-0">
          <div className="absolute -right-[200px] top-[30%] -translate-y-1/2 h-[300px] w-[300px] sm:h-[450px] sm:w-[450px] lg:h-[600px] lg:w-[600px] rounded-full bg-[#40d000]/10 blur-[80px] sm:blur-[100px] lg:blur-[140px]" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[1680px] px-4 text-center sm:px-6 lg:px-10">
          <h2 className="text-[36px] md:text-[52px] lg:text-[48px] xl:text-[68px] leading-none tracking-[-0.05em] text-[#4a4a4a]">
            Let&apos;s Find your <span className="text-[#ff5cb2]">Dream Home</span>
          </h2>
          <p className="mt-4 text-[20px] text-[#8a8a8a]">
            The Premier Platform for the African Diaspora
          </p>

          <div className="relative mt-8 overflow-hidden rounded-[18px] bg-[#d9ddd1] shadow-[0_15px_35px_rgba(0,0,0,0.1)]">
            <div className="relative aspect-[16/7.1] w-full">
              <video
                className="absolute inset-0 h-full w-full object-cover"
                controls
                playsInline
                preload="metadata"
                poster={HOME_HERO_VIDEO_POSTER}
              >
                <source src={HOME_HERO_VIDEO} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full pt-20 pb-8">
        <div className="absolute inset-y-[-200px] left-0 right-0 pointer-events-none z-0">
          <div className="absolute -left-[200px] top-[30%] -translate-y-1/2 h-[300px] w-[300px] sm:h-[450px] sm:w-[450px] lg:h-[600px] lg:w-[600px] rounded-full bg-[#40d000]/10 blur-[80px] sm:blur-[100px] lg:blur-[140px]" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[1680px] px-4 text-center sm:px-6 lg:px-10">
          <h2 className="text-[28px] sm:text-[40px] md:text-[46px] lg:text-[50px] xl:text-[68px] leading-none tracking-[-0.05em] text-black">
            <span className="text-[#39d000]">The Diaspora</span> Insights
          </h2>
          <p className="mt-3 sm:mt-4 text-[16px] sm:text-[18px] md:text-[19px] lg:text-[20px] text-[#8a8a8a]">Market News & Expert Analysis</p>

          <div
            ref={insightsCarouselRef}
            className="mt-12 flex min-w-0 snap-x snap-mandatory gap-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {insightCarouselItems.map((item, index) => (
              <div
                key={`${item.date}-${index}`}
                data-insight-card={index}
                className="w-full shrink-0 snap-center md:w-[calc(50%-16px)] lg:w-[calc((100%-64px)/3)]"
              >
                <InsightCard item={item} />
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                setInsightIndex((current) => (current === 0 ? insights.length - 1 : current - 1))
              }
              aria-label="Show previous insights"
              className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[#40d000] text-[18px] text-white shadow-[0_16px_40px_rgba(64,208,0,0.55)] transition hover:translate-y-[-2px] active:scale-95"
            >
              <FaArrowLeft />
            </button>
            <button
              type="button"
              onClick={() => setInsightIndex((current) => (current + 1) % insights.length)}
              aria-label="Show next insights"
              className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[#3d3d3d] text-[18px] text-white shadow-[0_16px_40px_rgba(0,0,0,0.45)] transition hover:translate-y-[-2px] active:scale-95"
            >
              <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      <section id="get-started" className="scroll-mt-28 mt-0 md:mt-0 lg:mt-0 mx-auto w-full bg-[linear-gradient(to_bottom,transparent_0%,transparent_50%,#111111_50%,#111111_100%)] pt-10 md:pt-14 lg:pt-16 pb-0">
        <div className="min-h-fit md:min-h-[520px] lg:min-h-[720px] overflow-hidden rounded-[42px] bg-white shadow-[0_12px_45px_rgba(0,0,0,0.06)]">
          <div className="get-started-shell flex min-h-fit flex-col gap-10 bg-white px-4 py-6 sm:gap-12 sm:px-5 sm:py-8 md:min-h-[520px] md:gap-10 md:px-[40px] md:pb-[35px] md:pt-[60px] lg:min-h-[720px] lg:justify-between lg:gap-10 lg:px-[48px] lg:pb-[50px] lg:pt-[130px] 2xl:gap-0 2xl:px-[80px]">
            <div ref={getStartedToggleRef} className="get-started-toggle relative z-10 w-full min-w-0 lg:-ml-[48px]">
                <ToggleNote
                  icon={<HiMiniUser className="text-white text-[20px] sm:text-[24px]" />}
                  text={
                    <>
                      <span className="get-started-toggle-title block font-semibold leading-[1.35] text-[16px] sm:text-[18px] md:text-[20px] text-[#111111]">
                        Find the right partner
                      </span>
                      <span className="get-started-toggle-body mt-2 block leading-[1.5] text-[13px] sm:text-[14px] md:text-[15px] lg:text-[14px] text-[#4a4a4a]">
                        Are you looking to buy, rent, sell or invest in real estate? We&apos;re here to help. Are you a developer, contractor, architect or real estate professional interested in advertising with us? Our team is ready to assist you.
                      </span>
                    </>
                  }
                />
              </div>

            <div className="get-started-main-grid grid min-w-0 gap-8 sm:gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:items-center md:gap-8 lg:mt-0">
              <div className="get-started-visual relative flex w-full min-w-0 items-center justify-center self-center">
                <div className="relative w-full max-w-[700px]">
                  <Image
                    src="/images/border1.png"
                    alt="Discover a new way of living"
                    width={700}
                    height={560}
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>

              <div className="get-started-form-col flex w-full min-w-0 flex-col items-start">
                <h2 className="get-started-heading mb-4 text-left text-[28px] leading-none tracking-[-0.05em] text-black sm:mb-6 sm:text-[36px] md:text-[48px] lg:mb-8 lg:-mt-[72px] lg:ml-[30px] lg:whitespace-nowrap lg:text-[72px]">
                  Get <span className="text-[#9830ff]">Started</span>
                </h2>
                <div className="get-started-form-box w-full max-w-full rounded-[24px] bg-[#B7B7B7]/3 px-4 sm:px-5 md:px-6 py-6 sm:py-8 md:py-8 lg:max-w-[920px] lg:px-10 lg:py-12 shadow-[0_12px_45px_rgba(0,0,0,0.12)]">
                <form className="grid gap-x-6 gap-y-5 sm:grid-cols-[1fr_1fr] sm:gap-x-8 sm:gap-y-6">
                  <div className="space-y-2">
                    <label className="block pl-3 text-[12px] font-medium text-[#434343] sm:pl-4 sm:text-[14px]">First Name</label>
                    <input
                      value={formData.firstName}
                      onChange={(event) =>
                        setFormData((current) => ({ ...current, firstName: event.target.value }))
                      }
                      placeholder="Adelaide..."
                      className="h-[44px] w-full rounded-[20px] border border-[#2ea000] bg-white px-4 text-[12px] outline-none transition focus:border-[#40d000] placeholder:text-[#b4b4b4] sm:h-[60px] sm:px-5 sm:text-[14px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block pl-3 text-[12px] font-medium text-[#434343] sm:pl-4 sm:text-[14px]">Last Name</label>
                    <input
                      value={formData.lastName}
                      onChange={(event) =>
                        setFormData((current) => ({ ...current, lastName: event.target.value }))
                      }
                      placeholder="Dineo..."
                      className="h-[44px] w-full rounded-[20px] border border-[#2ea000] bg-white px-4 text-[12px] outline-none transition focus:border-[#40d000] placeholder:text-[#b4b4b4] sm:h-[60px] sm:px-5 sm:text-[14px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block pl-3 text-[12px] font-medium text-[#434343] sm:pl-4 sm:text-[14px]">Your Email</label>
                    <input
                      value={formData.email}
                      onChange={(event) =>
                        setFormData((current) => ({ ...current, email: event.target.value }))
                      }
                      placeholder="afrikabitat@gmail.com"
                      className="h-[44px] w-full rounded-[20px] border border-[#2ea000] bg-white px-4 text-[12px] outline-none transition focus:border-[#40d000] placeholder:text-[#b4b4b4] sm:h-[60px] sm:px-5 sm:text-[14px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block pl-3 text-[12px] font-medium text-[#434343] sm:pl-4 sm:text-[14px]">Phone no</label>
                    <div className="flex h-[44px] w-full items-center overflow-hidden rounded-[20px] border border-[#2ea000] bg-white sm:h-[60px]">
                      <select
                        value={formData.countryCode}
                        onChange={(event) => setFormData((current) => ({ ...current, countryCode: event.target.value }))}
                        className="w-[75px] shrink-0 border-none bg-white px-2 text-[12px] text-[#434343] outline-none sm:w-[90px] sm:px-3 sm:text-[14px]"
                      >
                        <option value="+1">+1 (US)</option>
                        <option value="+44">+44 (UK)</option>
                      </select>
                      <div className="h-[60%] w-[1px] bg-[#2ea000]" />
                      <input
                        value={formData.phone}
                        onChange={(event) =>
                          setFormData((current) => ({ ...current, phone: event.target.value }))
                        }
                        placeholder="21 753 xxxx"
                        className="h-full flex-1 bg-transparent px-4 text-[12px] outline-none placeholder:text-[#b4b4b4] sm:px-5 sm:text-[14px]"
                      />
                    </div>
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <label className="block pl-3 text-[12px] font-medium text-[#434343] sm:pl-4 sm:text-[14px]">Message</label>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-start sm:gap-5">
                      <textarea
                        value={formData.message}
                        onChange={(event) =>
                          setFormData((current) => ({ ...current, message: event.target.value }))
                        }
                        placeholder="Write your message...."
                        className="h-[120px] w-full min-w-0 resize-none rounded-[20px] border border-[#2ea000] bg-white px-4 py-3 text-[12px] outline-none transition focus:border-[#40d000] placeholder:text-[#b4b4b4] sm:h-[140px] sm:w-[58%] sm:max-w-[58%] sm:px-5 sm:py-4 sm:text-[14px]"
                      />
                      <button
                        type="button"
                        className="w-full shrink-0 rounded-full bg-[#40d000] px-6 py-2.5 text-[13px] font-semibold text-white shadow-[0_20px_40px_rgba(64,208,0,0.35)] transition hover:translate-y-[-1px] sm:w-auto sm:px-9 sm:py-3.5 sm:text-[15px]"
                      >
                        Make An Inquiry
                      </button>
                    </div>
                  </div>
                </form>
                </div>
              </div>
            </div>

            <NewsletterSection
              embedded
              embeddedDecorativeImage="/image112.png"
              embeddedBottomPadding="pb-5 sm:pb-6"
              className="mt-8 sm:mt-10 md:mt-16 lg:mt-20"
            />
          </div>
        </div>
      </section>

      <footer className="bg-[linear-gradient(180deg,#121212_0%,#232323_52%,#3d3d3d_100%)] pt-20 text-white">
        <FooterContent />
      </footer>

      {selectedProperty && (
        <PropertyModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />
      )}
    </main >
  );
}
