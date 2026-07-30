import Image from "next/image";
import Navbar from "../../Navbar";
import blogData from "../blogData.json";
import NewsletterSection from "../../NewsletterSection";
import FooterContent from "@/app/FooterContent";
import BlogNavLink from "../BlogNavLink";

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#fff] relative">
      <div className="absolute inset-x-0 top-0 h-[1000px] overflow-hidden pointer-events-none z-0">
        <div className="absolute -right-[150px] -top-[150px] h-[300px] w-[300px] sm:h-[450px] sm:w-[450px] lg:h-[600px] lg:w-[600px] rounded-full bg-[#40d000]/10 blur-[80px] sm:blur-[100px] lg:blur-[140px]" />
      </div>
      <Navbar />

      <div className="mx-auto w-full max-w-[1780px] px-4 pb-12 pt-28 sm:px-6 sm:pt-36 lg:px-10 lg:pt-40 min-h-[40vh]">
        <div className="mx-auto w-full max-w-[1280px]">
          <div className="w-full">
              <h1 className="text-[#434343] text-[32px] sm:text-[52px] md:text-[44px] lg:text-[72px] font-bold leading-[1.1] sm:leading-[0.98] tracking-[-0.06em]">
                Why Senegal Is A Great Country For Real Estate Investments?
              </h1>
            </div>
          <p className="text-[16px] md:text-[18px] lg:text-[22px] font-medium text-[#888888] leading-[1.7] mt-[2%] ml-[1%]">
            {blogData.intro[0]}
          </p>
        </div>

        <div className="mx-auto w-full max-w-[1280px]">
          <div className="bg-[#f5f5f5] rounded-[32px] md:rounded-[48px] p-[2%] mb-12 md:mb-16 border border-black/5">
            <div className="relative w-full h-[250px] md:h-[450px] lg:h-[650px] overflow-hidden rounded-[24px] md:rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
              <Image 
                src="/images/products/blogpic.avif" 
                alt="Blog Image" 
                fill 
                className="object-cover"
                priority 
              />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[1280px] text-[#888888] leading-[1.7] pb-12 pl-[1%]">
          <div className="space-y-6 text-[16px] md:text-[18px] lg:text-[22px] font-medium mb-12">
            {blogData.intro.slice(1).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="space-y-12">
            {(() => {
              const sectionColors = ["#00138A", "#ef4639", "#ffb400", "#00B0D8", "#ff5cb2"];
              return blogData.sections.map((section, index) => {
                const words = section.heading.split(" ");
                const splitAt = Math.max(1, words.length - 2);
                const firstPart = words.slice(0, splitAt).join(" ");
                const secondPart = words.slice(splitAt).join(" ");
                const accentColor = sectionColors[index % sectionColors.length];
                return (
              <div key={index}>
                <h2 className="text-[#434343] text-[28px] sm:text-[40px] md:text-[44px] lg:text-[68px] font-normal leading-[1.1] sm:leading-[1.02] tracking-[-0.06em] mb-4 md:mb-6 capitalize">
                  {firstPart.toLowerCase()}{" "}
                  <span style={{ color: accentColor }}>{secondPart.toLowerCase()}</span>
                </h2>
                <div className="space-y-6 text-[16px] md:text-[18px] lg:text-[22px] font-medium">
                  {section.paragraphs.map((p, i) => (
                    <p key={i} className="whitespace-pre-line">{p}</p>
                  ))}
                </div>
                {section.heading === "Strategic Access Between Africa, Europe, and the Americas" && (
                  <div className="flex flex-col md:flex-row gap-4 md:gap-8 mt-8 md:mt-12 w-full">
                    <div className="w-full md:w-1/2 bg-[#f5f5f5] rounded-[28px] lg:rounded-[40px] p-[2%] border border-black/5 shadow-sm">
                      <div className="relative w-full aspect-[4/3] md:aspect-[4/5] lg:aspect-square overflow-hidden rounded-[20px] lg:rounded-[28px]">
                        <Image 
                          src="/images/products/blog2.avif" 
                          alt="Property View 1" 
                          fill 
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <div className="w-full md:w-1/2 bg-[#f5f5f5] rounded-[28px] lg:rounded-[40px] p-[2%] border border-black/5 shadow-sm">
                      <div className="relative w-full aspect-[4/3] md:aspect-[4/5] lg:aspect-square overflow-hidden rounded-[20px] lg:rounded-[28px]">
                        <Image 
                          src="/images/products/blog3.avif" 
                          alt="Property View 2" 
                          fill 
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
                );
              });
            })()}
          </div>

          <div className="mt-16 pt-10 border-t border-black/10">
            <h2 className="text-[#434343] text-[28px] sm:text-[40px] md:text-[44px] lg:text-[68px] font-normal leading-[1.1] sm:leading-[1.02] tracking-[-0.06em] mb-6 capitalize">
              <span style={{ color: "#39d000" }}>{blogData.conclusion.heading}</span>
            </h2>
            <div className="space-y-6 text-[16px] md:text-[18px] lg:text-[22px] font-medium mb-8">
              {blogData.conclusion.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <p className="font-semibold text-[16px] md:text-[20px] lg:text-[22px] mb-8 text-[#333333]">{blogData.conclusion.author}</p>
            <p className="font-semibold text-[#45d000] text-[16px] md:text-[18px] lg:text-[22px] italic">{blogData.conclusion.footer}</p>
          </div>

          {/* Post Navigation */}
          <div className="mt-20 pt-10 border-t border-black/10 flex flex-col md:flex-row justify-between items-stretch gap-10">
            {/* Left - Current Post */}
            <BlogNavLink href="/blog/1" className="flex flex-col-reverse sm:flex-row items-start sm:items-center gap-6 group flex-1 max-w-[550px]">
              <div className="relative w-full sm:w-[150px] aspect-[4/3] sm:h-[150px] shrink-0 overflow-hidden rounded-[24px]">
                <Image src="/images/products/blogpic.avif" alt="Current Post" fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="flex flex-col">
                <span className="text-[#888888] font-bold text-[14px] md:text-[16px] mb-2 flex items-center gap-2">
                  <svg width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.41 10.59L2.83 6L7.41 1.41L6 0L0 6L6 12L7.41 10.59Z" fill="#888888"/></svg>
                  CURRENT POST
                </span>
                <h3 className="text-[#333333] font-medium text-[18px] md:text-[20px] lg:text-[24px] leading-[1.3] group-hover:text-[#20A800] transition-colors">
                  Why Senegal Is A Great Country For Real Estate Investments?
                </h3>
              </div>
            </BlogNavLink>

            {/* Right - Next Post */}
            <BlogNavLink href="/blog/2" className="flex flex-col sm:flex-row items-start sm:items-center gap-6 group flex-1 md:justify-end max-w-[550px] md:ml-auto">
              <div className="flex flex-col sm:items-end w-full sm:w-auto order-2 sm:order-1">
                <span className="text-[#888888] font-bold text-[14px] md:text-[16px] mb-2 flex items-center gap-2">
                  NEXT POST
                  <svg width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.59 10.59L5.17 6L0.59 1.41L2 0L8 6L2 12L0.59 10.59Z" fill="#888888"/></svg>
                </span>
                <h3 className="text-[#333333] font-medium text-[18px] md:text-[20px] lg:text-[24px] leading-[1.3] group-hover:text-[#20A800] transition-colors sm:text-right">
                  Easy Steps for First-Time Home Buyers in Senegal
                </h3>
              </div>
              <div className="relative w-full sm:w-[150px] aspect-[4/3] sm:h-[150px] shrink-0 overflow-hidden rounded-[24px] order-1 sm:order-2">
                <Image src="/images/products/blog2.avif" alt="Next Post" fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
            </BlogNavLink>
          </div>
        </div>
      </div>

      {/* White Container with Rounded Bottom for Footer Overlap */}
      <div className="bg-[#111111]">
        <div className="relative overflow-hidden rounded-b-[64px] bg-white pb-2">
          <NewsletterSection />
        </div>
      </div>

      <footer className="bg-[linear-gradient(180deg,#121212_0%,#232323_52%,#3d3d3d_100%)] pt-20 text-white">
        <FooterContent />
      </footer>
    </main>
  );
}
