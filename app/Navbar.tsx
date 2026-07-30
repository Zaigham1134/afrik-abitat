"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  HiBars3,
  HiHeart,
  HiOutlineArrowRightOnRectangle,
  HiOutlineChevronDown,
  HiXMark,
} from "react-icons/hi2";


import en from '../public/us.png';
import gb from '../public/gb.png';
// import pk from '../public/pk.png';
import { StaticImageData } from "next/image";

type Country = {
  code: string;
  flag: StaticImageData;
};

const navItems = [
  "Home",
  "Properties",
  "Partners",
  "Blog",
  "About us",
  "Contact",
];

const getNavHref = (item: string) => {
  if (item === "Home") return "/";
  if (item === "About us") return "/about";
  if (item === "Contact") return "/#get-started";
  return `/${item.toLowerCase().replace(/\s+/g, "")}`;
};

const isNavItemActive = (pathname: string, item: string) => {
  const href = getNavHref(item);
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
};

export default function Navbar({ topBarWhite = false }: { topBarWhite?: boolean }) {
  const pathname = usePathname();
  const isDarkHeroPage = topBarWhite; // Allow pages to override top bar text color
  const [menuOpen, setMenuOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginMessage, setLoginMessage] = useState("");
  const [currency, setCurrency] = useState("CFA");
  const [country, setCountry] = useState<Country>({
    code: "ENG",
    flag: en,
  });

  const currencies = ["CFA", "USD", "EUR"];
  const countries: Country[] = [
    { code: "ENG", flag: gb },
    { code: "USA", flag: en },
    // { code: "PAK", flag: pk },
  ];

  const resetLoginForm = () => {
    setEmail("");
    setPassword("");
    setLoginError("");
  };

  const toggleLogin = () => {
    setLoginOpen((open) => {
      const nextOpen = !open;

      if (nextOpen) {
        resetLoginForm();
        setLoginMessage("");
      }

      return nextOpen;
    });
  };

  const handleLoginSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      setLoginError("Please fill in both fields before logging in.");
      setLoginMessage("");
      return;
    }

    setLoginError("");
    setLoginMessage("Logged in successfully.");
    resetLoginForm();
    setLoginOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      event.preventDefault();
      scrollToTop();
    }
    setMenuOpen(false);
  };

  const scrollToGetStarted = () => {
    document.getElementById("get-started")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: string,
  ) => {
    const href = getNavHref(item);

    if (item === "Contact") {
      if (pathname === "/") {
        event.preventDefault();
        scrollToGetStarted();
      }
      setMenuOpen(false);
      return;
    }

    if (pathname === href) {
      event.preventDefault();
      scrollToTop();
    }

    setMenuOpen(false);
  };

  return (
    <>


      <div className="h-8 lg:h-10" />
      <header className="sticky top-0 z-[100] mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10 pb-4">
        <div className={`px-5 text-white shadow-[0_22px_65px_rgba(0,0,0,0.18)] sm:px-8 lg:px-12 bg-[linear-gradient(180deg,#030303_0%,#121212_54%,#383838_100%)] transition-all duration-300 ${menuOpen ? 'rounded-[32px] h-auto pb-6' : 'rounded-full h-[82px]'}`}>
          <div className={`grid grid-cols-[auto_1fr_auto] items-center gap-4 sm:gap-8 ${menuOpen ? '' : 'h-[82px]'}`}>
            <Link href="/" onClick={handleLogoClick} className="flex shrink-0 items-center">
              <Image
                src="/images/logos/logo.png"
                alt="Afrik Abitat"
                width={160}
                height={93}
                className="h-[56px] w-[82px] sm:h-[72px] sm:w-[100px] object-contain opacity-100"
                priority
              />
            </Link>

            <nav className="hidden min-w-0 items-center justify-center px-2 sm:px-4 lg:flex">
              <ul className="flex items-center gap-5 text-[14px] font-medium text-white/95 xl:gap-10 xl:text-[16px]">
                {navItems.map((item) => (
                  <li key={item}>
                    <Link
                      href={getNavHref(item)}
                      onClick={(event) => handleNavClick(event, item)}
                       className={`transition hover:text-[#45d000] ${isNavItemActive(pathname, item)
                         ? "text-[#45d000]"
                         : "text-white"
                         }`}
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>



            <div className="flex items-center justify-end">
              <div className="hidden w-[82px] shrink-0 sm:w-[100px] lg:block" aria-hidden="true" />
              <button
                onClick={() => setMenuOpen((open) => !open)}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
                aria-label="Toggle menu"
              >
                {menuOpen ? (
                  <HiXMark className="text-[28px]" />
                ) : (
                  <HiBars3 className="text-[28px]" />
                )}
              </button>
            </div>
          </div>

          {menuOpen && (
            <div className="mt-6 space-y-5 border-t border-white/10 pt-5 lg:hidden">
              <div className="grid gap-4 text-[17px] font-medium">
                {navItems.map((item) => (
                  <Link
                    key={item}
                    href={getNavHref(item)}
                    onClick={(event) => handleNavClick(event, item)}
                    className={`transition hover:text-[#45d000] ${isNavItemActive(pathname, item)
                      ? "text-[#45d000]"
                      : "text-white"
                      }`}
                  >
                    {item}
                  </Link>
                ))}
              </div>


            </div>
          )}
        </div>
      </header>

      {loginOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/40 backdrop-blur-[8px] p-4">
          {/* Backdrop Click to Close */}
          <div
            className="absolute inset-0 cursor-default"
            onClick={() => setLoginOpen(false)}
            aria-hidden="true"
          />

          <div
            id="navbar-login-form"
            className="relative z-10 w-full max-w-[520px] rounded-[32px] border border-black/10 bg-white p-6 shadow-[0_30px_80px_rgba(0,0,0,0.25)] sm:p-10"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-[24px] font-bold text-[#1f1f1f]">Login</h2>
              <button
                onClick={() => setLoginOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-black/5 text-[24px] transition hover:bg-black/10"
              >
                ×
              </button>
            </div>

            <form className="space-y-5" onSubmit={handleLoginSubmit}>
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-2 block text-sm font-semibold text-[#1f1f1f]"
                >
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-13 w-full rounded-2xl border border-black/10 px-5 text-[16px] text-[#1f1f1f] outline-none transition focus:border-[#45d000]"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="mb-2 block text-sm font-semibold text-[#1f1f1f]"
                >
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="h-13 w-full rounded-2xl border border-black/10 px-5 text-[16px] text-[#1f1f1f] outline-none transition focus:border-[#45d000]"
                  placeholder="Enter your password"
                />
              </div>

              {loginError && (
                <p className="text-sm font-medium text-[#c43333]">{loginError}</p>
              )}

              <button
                type="submit"
                className="mt-4 flex h-13 w-full items-center justify-center rounded-full bg-[#45d000] text-[17px] font-bold text-white shadow-[0_12px_28px_rgba(69,208,0,0.3)] transition hover:translate-y-[-1px] hover:bg-[#40d000]"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      )}

      {loginMessage && (
        <p className="fixed bottom-10 left-1/2 z-[200] -translate-x-1/2 rounded-full bg-white px-6 py-3 text-center text-sm font-medium text-[#2c7a12] shadow-[0_10px_30px_rgba(0,0,0,0.15)]">
          {loginMessage}
        </p>
      )}
    </>
  );
}
