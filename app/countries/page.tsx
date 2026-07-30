import Image from "next/image";
import Navbar from "../Navbar";
import NewsletterSection from "../NewsletterSection";
const gfImage = "/images/banners/gf.png";
const gf2Image = "/images/banners/gf2.png";
import L1 from "@/public/images/logos/L1.png";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import FooterContent from "@/app/FooterContent";


export default function CountriesPage() {
  return (
    <main className="min-h-screen relative bg-[#f8f8f8]">
      <Navbar />

      {/* Hero Background */}
      <div className="absolute inset-0 z-0 h-screen w-full">
        <Image src={gfImage} alt="African Landscape" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-[calc(100vh-140px)] items-center justify-center px-4 pb-20">
        <div className="max-w-[1200px] text-center -mt-10">
          <h1 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px] lg:text-[64px] xl:text-[72px] drop-shadow-2xl">
            OWN <span className="text-[#ffb700]">YOUR DREAM HOME</span>
            <span className="block sm:inline"> IN AFRICA WITH CONFIDENCE</span>
          </h1>
        </div>
      </div>

      {/* Featured Projects Section */}
      <section className="mx-auto w-full max-w-[1680px] px-4 py-20 text-center sm:px-6 lg:px-10">
        <h2 className="text-[46px] leading-none tracking-[-0.05em] text-[#4a4a4a] sm:text-[66px]">
          Featured <span className="text-[#ffb400]">Projects</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[420px] text-[19px] leading-[1.35] text-[#8c8c8c]">
          Exclusive Partners Top
          <br />
          Real Estate Developments
        </p>

        <div className="mt-16 flex justify-center">
          <Image
            src={gf2Image}
            alt="Featured Project"
            width={1560}
            height={1542}
            className="w-full max-w-[1560px] h-auto object-contain opacity-100"
          />
        </div>
      </section>

      <div className="mt-20">
        <NewsletterSection />
      </div>

      {/* Footer (Consistent with other pages) */}
      <footer className="relative mt-20 bg-[linear-gradient(180deg,#030303_0%,#121212_54%,#383838_100%)] pt-32 text-white">
        <FooterContent />
      </footer>
    </main>
  );
}
