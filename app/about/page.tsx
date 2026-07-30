import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Navbar from "../Navbar";
import NewsletterSection from "../NewsletterSection";
import FooterContent from "@/app/FooterContent";


const aboutBanner = "/images/banners/about.png";
const logo = "/images/logos/L1.png";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#fff] relative">
      <div className="absolute inset-x-0 top-0 h-[1000px] overflow-hidden pointer-events-none z-0">
        <div className="absolute -right-[150px] -top-[150px] h-[300px] w-[300px] sm:h-[450px] sm:w-[450px] lg:h-[600px] lg:w-[600px] rounded-full bg-[#40d000]/10 blur-[80px] sm:blur-[100px] lg:blur-[140px]" />

      </div>
      <Navbar />


      <section className="relative mt-10 flex h-[260px] w-full items-center justify-center overflow-hidden sm:h-[360px] lg:mt-12 lg:h-[460px]">
        <div className="absolute inset-0">
          <Image src={aboutBanner} alt="About Us" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-black/10" />
        </div>
        <div className="relative z-10 flex h-full items-center justify-center">
          <h1 className="text-center text-[36px] font-semibold tracking-tight text-white sm:text-[52px] lg:text-[66px]">
            About us
          </h1>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1780px] px-4 pb-0 pt-4 sm:px-6 lg:px-10">
        <section className="rounded-[24px] px-4 py-8 sm:px-8 sm:py-10 lg:px-14 lg:py-12">
          <div className="grid gap-10 xl:grid-cols-[1.06fr_0.94fr] xl:items-center">
            <div className="max-w-[780px]">
              <h2 className="text-[34px] leading-[1.06] tracking-[-0.03em] text-[#3f4146] sm:text-[44px] lg:text-[58px]">
                <span className="xl:whitespace-nowrap">Bridging the Gap Between</span>{" "}
                <br className="hidden xl:block" />
                <span className="text-[#dc620f] xl:whitespace-nowrap">The Diaspora and Home</span>
              </h2>
              <p className="mt-6 max-w-[760px] text-[17px] font-medium leading-[1.6] text-[#74767b] sm:text-[18px] lg:text-[19px]">
                Welcome to Afrik Abitat, your trusted bridge between the African diaspora and a vetted
                network of real estate developers and professionals across the continent. Founded in New
                York City with a clear vision to simplify access for Africans around the world to
                confidently access real estate opportunities in their homelands. We provide transparent
                access to a curated ecosystem of trusted partners empowering buyers and investors to make
                informed decisions and engage directly with verified professionals on the ground.
              </p>
            </div>

            <div className="flex w-full justify-center xl:justify-self-end">
              <div className="relative">
                <div className="overflow-hidden">
                  <Image
                    src="/images/misc/dreamhome.png"
                    alt="Dream and home visual"
                    width={3076}
                    height={1980}
                    className="h-auto w-full max-w-[820px] object-contain"
                  />
                </div>

              </div>
              {/* <div className="relative">
                <div className="overflow-hidden rounded-[42px] shadow-lg">
                  <Image
                    src="/images/misc/dafo1.png"
                    alt="Luxury coastal property"
                    width={1280}
                    height={854}
                    className="h-auto w-full object-cover"
                  />
                </div>
               
              </div> */}
            </div>
          </div>

          <div className="relative mt-14 grid gap-12 xl:mt-20 xl:grid-cols-[0.92fr_1.08fr] xl:items-center xl:gap-24">
            <div className="pointer-events-none absolute -right-[250px] sm:-right-[350px] lg:-right-[450px] -bottom-[100px] sm:-bottom-[150px] lg:-bottom-[250px] z-0 h-[300px] w-[300px] sm:h-[450px] sm:w-[450px] lg:h-[600px] lg:w-[600px] rounded-full bg-[#40d000]/10 blur-[80px] sm:blur-[100px] lg:blur-[140px]" />
            <div className="order-2 relative z-10 mx-auto w-full max-w-[620px] aspect-[1.35/1] xl:order-1 xl:justify-self-start xl:pr-8">
              {/* Back Image (Villa defo.png) */}
              <div className="absolute top-0 left-0 w-[70%] aspect-[1.3/1] overflow-hidden rounded-[24px] shadow-lg">
                <Image
                  src="/images/misc/defo.png"
                  alt="Modern villa visual"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Front Image (b2.jpg) */}
              <div className="absolute bottom-0 right-[10%] w-[70%] aspect-[1.3/1] z-10">
                <div
                  className="pointer-events-none absolute -inset-3 sm:-inset-4 lg:-inset-5 rounded-[32px] bg-[#c7c7c7]/24 shadow-sm"
                  aria-hidden="true"
                />
                <div className="relative h-full w-full overflow-hidden rounded-[24px] shadow-2xl border border-white/25">
                  <Image
                    src="/images/products/b2.jpg"
                    alt="Sunset coastal property"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Frosted Glass Overlay on the right */}
              <div className="absolute right-[-2%] bottom-[20%] z-20 h-[36%] w-[42%] rounded-[28px] border border-white/30 bg-white/20 shadow-lg backdrop-blur-md pointer-events-none sm:bottom-[18%] sm:right-[-3%] sm:h-[38%] sm:w-[44%] lg:bottom-[16%] lg:right-[-4%] lg:h-[40%] lg:w-[45%] xl:right-[2%]" />
            </div>

            <div className="order-1 relative z-10 max-w-[760px] xl:order-2 xl:justify-self-start xl:pl-10">
              <h2 className="max-w-[600px] text-[34px] font-normal leading-[1.1] tracking-[-0.03em] text-[#01C3EF] sm:text-[44px] lg:text-[58px]">
                Our Role is Critical
              </h2>
              <p className="mt-5 text-[17px] font-medium leading-[1.6] text-[#73757b] sm:text-[18px] lg:text-[19px]">
                To reduce uncertainty and build trust in cross-border real estate. Through rigorous
                vetting and clear information, we help our community navigate opportunities with peace of
                mind. At our core, Afrik Abitat is driven by a global ambition: to become the leading
                gateway for the diaspora to unlock generational wealth, strengthen ties to the homeland,
                and contributing to sustainable growth across the continent. <strong className="block mt-4 text-[18px] sm:text-[20px] font-bold italic text-[#01C3EF] leading-relaxed">
                  Own your dream home with confidence wherever you are in the world.
                </strong>
              </p>
            </div>
          </div>
        </section>

        <section
          className="relative mt-12 overflow-hidden rounded-[32px] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-32"
          style={{
            backgroundImage: "url('/images/bgscetiontwo.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* <div className="pointer-events-none absolute -right-8 top-6 hidden h-[560px] w-[640px] opacity-70 lg:block">
            <WireframeBuilding className="h-full w-full" />
          </div> */}

          <h2 className="relative z-10 text-center text-[36px] font-semibold tracking-tight text-[#101010] sm:text-[50px] lg:text-[60px]">
            Our <span className="text-[#db25ca]">Story</span>
          </h2>

          <div className="relative z-10 mt-9 grid gap-10 lg:grid-cols-[1fr_1.2fr] xl:gap-20 items-start">
            <div className="flex w-full max-w-[536px] mx-auto justify-center">
              <div className="relative w-full hover:scale-[1.02] transition-transform">
                <Image
                  src="/images/misc/Ousmane.png"
                  alt="Ousmane Keita"
                  width={536}
                  height={500}
                  className="w-full h-auto object-contain"
                  loading="eager"
                />
              </div>
            </div>
            <div className="w-full text-left text-gray-800 space-y-6 bg-white/40 p-6 sm:p-8 rounded-[24px] backdrop-blur-[10px] border border-white/30 shadow-sm">
              <div>
                <h3 className="text-[22px] sm:text-[28px] font-bold text-[#eda30e] leading-tight">
                  A Vision to Transform Africa’s Real Estate Landscape
                </h3>
              </div>
              
              <p className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700">
                Afrik Abitat was founded to transform Africa’s real estate landscape by connecting the diaspora with vetted, on‑the‑ground professionals. Rooted in practical experience and principled leadership, we create secure, high‑impact pathways for diaspora investors to build equity and meaningful ties to the homeland.
              </p>

              <p className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700">
                Our roots trace to founder Ousmane Keita’s earlier initiatives: Africa Urban Development (2010), which pioneered green aﬀordable housing in Guinea and Senegal, and Dakar Vert (2012), an environmental ﬁlm festival that advanced ecological awareness. These projects shaped our guiding principles; integrity, innovation, sustainability, and African excellence. They inform every project and partnership we pursue.
              </p>

              <div className="pt-2 border-t border-gray-200/50">
                <h4 className="text-[18px] sm:text-[22px] font-bold text-[#eda30e] leading-tight mb-2">
                  A Global Gateway for the African Diaspora
                </h4>
                <p className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700">
                  Headquartered in New York City, Afrik Abitat translates global market expertise into local impact. Ousmane’s background across hospitality, retail, and international real estate, combined with his role as an International Sales Specialist at SERHANT. brings operational rigor, reﬁned consumer insight, and an elite global network to our work. This integration of insights and data enables us to deliver professional, transparent services that protect clients and optimize long‑term value.
                </p>
              </div>

              <p className="text-[15px] sm:text-[17px] leading-[1.6] text-gray-700">
                We are committed to aﬀordable, equitable housing and to fostering resilient, sustainable communities. Afrik Abitat is more than a conduit for investment, we build lasting connections and inclusive living environments that reﬂect African identity and aspirations.
              </p>

              <div className="mt-8 rounded-2xl bg-black/5 p-5 border-l-4 border-[#eda30e] italic text-gray-700 shadow-sm">
                <p className="text-[15px] sm:text-[17px] leading-relaxed">
                  &ldquo;My journey has always been about bridging vibrant urban living with environmental stewardship. At Afrik Abitat, we are committed to turning that vision into reality across the continent.&rdquo;
                </p>
                <span className="block mt-2 font-bold text-gray-900 not-italic">— Ousmane Keita</span>
              </div>
            </div>
          </div>
        </section>

        <section className="relative mt-12 px-4 py-8 sm:px-8 sm:py-10 lg:px-14 lg:py-12">
          <div className="grid gap-10 xl:grid-cols-[1fr_1fr] xl:items-center">
            <div className="max-w-[630px] xl:ml-6">
              <p className="text-[20px] font-medium text-[#212121] sm:text-[26px]">Our Mission</p>
              <h3 className="mt-2 text-[28px] font-medium leading-[1.15] tracking-tight text-[#45474b] sm:text-[36px] lg:text-[48px]">
                We Help You
                <br />
                <span className="text-[#eda30e]">Invest in Your Homeland</span>
                <br />
                with Confidence
              </h3>
              <p className="mt-5 text-[16px] font-medium leading-[1.62] text-[#6c6f75] sm:text-[17px] lg:text-[18px]">
                Afrik Abitat serves as the premier bridge between the African diaspora and a vetted
                network of real estate developers and professionals across Africa. Through transparency,
                verification, and trusted connections, we simplify cross-border property access
                empowering the diaspora to confidently invest in their roots while fostering sustainable
                growth across communities and the continent.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[600px] xl:justify-self-end">
              <div className="absolute -inset-3 sm:-inset-4 lg:-inset-5 rounded-[42px] bg-[#c7c7c7]/24 shadow-sm" />
              <div className="relative w-full overflow-hidden rounded-[24px] shadow-lg">
                <Image
                  src="/images/misc/defo.png"
                  alt="Invest in homeland"
                  width={777}
                  height={540}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="absolute right-[-28px] top-1/2 z-10 h-[96px] w-[140px] -translate-y-1/2 rounded-[16px] bg-[#c7c7c7]/24 backdrop-blur-md shadow-[0_15px_60px_rgba(0,0,0,0.35)] sm:right-[-36px] sm:h-[120px] sm:w-[180px] lg:right-[-64px] lg:h-[160px] lg:w-[250px] lg:rounded-[20px]" />
            </div>
          </div>
        </section>

        <section
          className="relative mt-8 overflow-hidden rounded-[24px] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20"
          style={{
            backgroundImage: "url('/images/bgsectionthree.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* <div className="pointer-events-none absolute left-0 top-0 h-full w-full opacity-[0.03] lg:block">
            <WireframeBuilding className="h-full w-full" />
          </div> */}

          <div className="relative z-10 grid gap-12 xl:grid-cols-[0.92fr_1fr] xl:items-center xl:gap-20">
            <div className="order-2 relative mx-auto w-full max-w-[580px] sm:max-w-[620px] xl:order-1 xl:mr-6 xl:justify-self-start 2xl:max-w-[600px]">
              <div className="relative w-full overflow-visible">
                <div
                  className="pointer-events-none absolute -inset-3 sm:-inset-4 lg:-inset-5 rounded-[32px] bg-[#c7c7c7]/24 shadow-sm"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-[24px] shadow-lg">
                  <Image
                    src="/images/products/b2.jpg"
                    alt="Our vision"
                    width={3572}
                    height={3540}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div
                  className="pointer-events-none absolute right-[-6%] bottom-[20%] z-20 h-[36%] w-[40%] rounded-[28px] border border-white/45 bg-white/20 shadow-lg backdrop-blur-md sm:bottom-[18%] sm:right-[-7%] sm:h-[38%] sm:w-[41%] lg:bottom-[16%] lg:right-[-8%] lg:h-[40%] lg:w-[42%]"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="order-1 max-w-[650px] xl:order-2 xl:ml-4 xl:justify-self-start xl:pl-2">
              <p className="text-[20px] font-medium text-[#1f1f1f] sm:text-[24px] lg:text-[28px]">Our Vision</p>
              <h3 className="mt-2 text-[30px] font-medium leading-[1.1] tracking-tight text-[#4a4a4e] sm:text-[40px] lg:text-[50px]">
                <span className="text-[#8d2ff8]">The Global Gateway</span>
                <br />
                to African Real Estate
              </h3>
              <p className="mt-6 text-[16px] leading-[1.6] text-[#6f7278] sm:text-[17px] lg:text-[18px]">
                To become the leading global gateway for the African diaspora to engage with real estate
                opportunities across the continent, unlocking generational wealth, strengthening ties to
                the homeland, and contributing to Africa&apos;s long-term growth and prosperity.
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-12 grid gap-10 xl:grid-cols-[1fr_1fr] xl:items-center">
            <div className="max-w-[640px] xl:justify-self-start xl:ml-14">
              <p className="text-[20px] font-medium text-[#1f1f1f] sm:text-[24px] lg:text-[28px]">Our Commitment</p>
              <h3 className="mt-2 text-[30px] leading-[1.06] tracking-tight text-[#1e2fae] sm:text-[40px] lg:text-[50px]">
                Built on Trust
              </h3>
              <p className="mt-5 text-[16px] leading-[1.6] text-[#6f7278] sm:text-[17px] lg:text-[18px]">
                Afrik Abitat is founded on transparency, verification, and long-term relationships. We
                connect the African diaspora to a carefully vetted network of real estate developers and
                professionals across the continent helping ensure that every engagement begins with
                clarity and confidence. Our role is to provide trusted access and reduce uncertainty in
                cross-border real estate.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[700px] xl:justify-self-end">
              <div className="relative w-full overflow-visible">
                <div
                  className="pointer-events-none absolute -inset-3 sm:-inset-4 lg:-inset-5 rounded-[32px] bg-[#c7c7c7]/24 shadow-sm"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-[20px] shadow-lg">
                  <Image
                    src="/images/products/b3.jpg"
                    alt="Built on trust"
                    width={3500}
                    height={3025}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div
                  className="pointer-events-none absolute left-[-6%] bottom-[20%] z-20 h-[36%] w-[40%] rounded-[28px] border border-white/45 bg-white/20 shadow-lg backdrop-blur-md sm:bottom-[18%] sm:left-[-7%] sm:h-[38%] sm:w-[41%] lg:bottom-[16%] lg:left-[-8%] lg:h-[40%] lg:w-[42%]"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-12 grid gap-10 xl:grid-cols-[1fr_1fr] xl:items-center">
            <div className="order-2 relative mx-auto w-full max-w-[700px] xl:order-1 xl:justify-self-start">
              <div className="overflow-hidden rounded-[20px]">
                <Image
                  src="/images/misc/housingRight.png"
                  alt="Housing as a right"
                  width={3605}
                  height={2872}
                  className="h-auto w-full"
                />
              </div>
            </div>

            <div className="order-1 max-w-[680px] xl:order-2 xl:justify-self-start">
              <p className="text-[20px] font-medium text-[#1f1f1f] sm:text-[24px] lg:text-[28px]">Our Impact</p>
              <h3 className="mt-2 text-[30px] leading-[1.06] tracking-tight text-[#40d000] sm:text-[40px] lg:text-[50px]">
                Housing As a Right
              </h3>
              <p className="mt-5 text-[16px] leading-[1.6] text-[#6f7278] sm:text-[17px] lg:text-[18px]">
                We believe that home is a foundation for dignity, stability, and opportunity.
                &quot;Housing As a Right&quot; reflects our long-term commitment to expand access
                to safe and affordable housing across Africa. By connecting the diaspora to trusted real estate
                ecosystems, we support pathways that strengthen communities and contribute to inclusive
                growth. Because home is not just where we live it is where identity, legacy, and future
                generations begin.
              </p>
            </div>
          </div>

        </section>
      </div>

      {/* White Container with Rounded Bottom for Footer Overlap */}
      <div className="bg-[#111111]">
        <div className="relative overflow-hidden rounded-b-[64px] bg-white pb-2">
          {/* Background glow at the bottom right before footer */}

          <NewsletterSection />
        </div>
      </div>

      <footer className="bg-[linear-gradient(180deg,#121212_0%,#232323_52%,#3d3d3d_100%)] pt-20 text-white">
        <FooterContent />
      </footer>
    </main>
  );
}
