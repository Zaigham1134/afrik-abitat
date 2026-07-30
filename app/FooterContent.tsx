"use client";

import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const footerLogo = "/images/logos/L1.png";

export default function FooterContent() {
  return (
    <>
      <div className="relative z-10 mx-auto max-w-[1680px] px-4 sm:px-6 md:px-[40px] lg:px-[50px]">
        <div className="grid gap-10 pb-10 sm:gap-12 sm:pb-12 md:gap-14 md:pb-14 lg:grid-cols-[minmax(250px,1.15fr)_minmax(280px,1fr)_minmax(220px,0.9fr)_auto] lg:items-start lg:justify-between lg:gap-x-12 xl:gap-x-20">
        <div className="lg:pr-4">
          <Image
            src={footerLogo}
            alt="Afrik Abitat"
            width={150}
            height={72}
            className="h-[72px] w-auto"
            style={{ width: "auto" }}
          />
          <p className="mt-4 max-w-[290px] text-[15px] font-medium leading-[1.5] text-white/92 sm:mt-5 sm:text-[16px] sm:leading-[1.6] md:mt-6 md:text-[15px] lg:text-[18px]">
            Own <span className="font-semibold text-[#ffb400]">Your Dream Home</span> in
            <br />
            Africa with Confidence
          </p>
        </div>

        <div className="lg:justify-self-start">
          <h3 className="mb-4 text-[15px] font-semibold sm:mb-6 sm:text-[16px] md:text-[17px] lg:text-[18px]">Explore</h3>
          <div className="grid grid-cols-2 gap-x-10 gap-y-3 text-[14px] text-white/88 sm:gap-x-12 sm:gap-y-4 sm:text-[16px] md:text-[15px] lg:text-[17px]">
            <div className="space-y-3 sm:space-y-4">
              <Link href="/properties" className="block transition-colors hover:text-white">Properties</Link>
              <Link href="/blog" className="block transition-colors hover:text-white">Blog</Link>
              <Link href="/about" className="block transition-colors hover:text-white">About us</Link>
              <Link href="/partners" className="block transition-colors hover:text-white">Partners</Link>
            </div>
            <div className="space-y-3 sm:space-y-4">
              <Link href="/#get-started" className="block transition-colors hover:text-white">Contact</Link>
              <Link href="/terms" className="block transition-colors hover:text-white">Terms of Use</Link>
              <Link href="/privacy" className="block transition-colors hover:text-white">Privacy Policy</Link>
            </div>
          </div>
        </div>

        <div className="lg:justify-self-center xl:justify-self-start">
          <h3 className="mb-4 text-[15px] font-semibold sm:mb-6 sm:text-[16px] md:text-[17px] lg:text-[18px]">Let&apos;s Get In Touch</h3>
          <div className="space-y-3 text-[14px] text-white/88 sm:space-y-4 sm:text-[16px] md:text-[15px] lg:text-[17px]">
            <a href="mailto:info@afrikabitat.com" className="block transition-colors hover:text-white">info@afrikabitat.com</a>
            <a href="#" className="block transition-colors hover:text-white">WhatApps number: TDB</a>
          </div>
        </div>

        <div className="relative lg:justify-self-end">
          <div className="pointer-events-none absolute -left-8 -top-8 z-0 h-[60px] w-[70px] rounded-full bg-[#40d000]/20 blur-[25px] sm:-left-10 sm:-top-10 sm:h-[75px] sm:w-[80px] sm:blur-[30px] lg:h-[100px] lg:w-[120px] lg:blur-[60px]" />
          <h3 className="relative z-10 mb-4 text-[15px] font-semibold sm:mb-6 sm:text-[16px] md:text-[17px] lg:text-[18px]">Social Connects</h3>
          <div className="relative z-10 grid max-w-[132px] grid-cols-3 gap-3 sm:max-w-[144px] sm:gap-4">
            {[
              <FaXTwitter key="x" />,
              <FaFacebookF key="fb" />,
              <FaInstagram key="ig" />,
              <FaLinkedinIn key="li" />,
              <FaYoutube key="yt" />,
              <FaTiktok key="tt" />,
            ].map((icon, index) => (
              <a
                href="#"
                key={index}
                className="flex h-[28px] sm:h-[32px] w-[28px] sm:w-[32px] cursor-pointer items-center justify-center rounded-full bg-[#40d000] text-[11px] sm:text-[13px] text-white shadow-[0_12px_24px_rgba(64,208,0,0.28)] transition-all hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(64,208,0,0.4)]"
              >
                {icon}
              </a>
            ))}
          </div>
          <p className="relative z-10 mt-8 whitespace-nowrap text-[13px] leading-[1.5] text-white/75 sm:mt-10 sm:text-[14px]">
            Afrik Abitat LLC. 221 East 66th Street, New York, NY 10065
          </p>
        </div>
        </div>
      </div>
    </>
  );
}
