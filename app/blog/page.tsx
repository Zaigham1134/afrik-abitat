import Image from "next/image";
import Link from "next/link";
import Navbar from "../Navbar";
import NewsletterSection from "../NewsletterSection";
import FooterContent from "@/app/FooterContent";

const blogs = [
  {
    id: 1,
    title: "Why Senegal is a Great Country for Real Estate Investments?",
    category: "REAL ESTATE",
    date: "July 2026",
    author: "admin",
    description: "Senegal’s economic and political stability has made it a model of success in West Africa. Unlike many countries in the region, Senegal has never experienced a coup d'état, and its democratic transitions are peaceful and respected...",
    image: "/images/products/b1.jpg",
    href: "/blog/1"
  },
  {
    id: 2,
    title: "Easy Steps for First-Time Home Buyers in Senegal",
    category: "GUIDE",
    date: "July 2026",
    author: "admin",
    description: "One of the most common mistakes first-time buyers make is searching for properties before understanding their true budget. In Senegal, the purchase price of a home is only part of the total cost...",
    image: "/images/products/b2.jpg",
    href: "/blog/2"
  }
];

export default function BlogListingPage() {
  return (
    <main className="min-h-screen bg-[#fff] relative">
      <div className="absolute inset-x-0 top-0 h-[1000px] overflow-hidden pointer-events-none z-0">
        <div className="absolute -right-[150px] -top-[150px] h-[300px] w-[300px] sm:h-[450px] sm:w-[450px] lg:h-[600px] lg:w-[600px] rounded-full bg-[#40d000]/10 blur-[80px] sm:blur-[100px] lg:blur-[140px]" />
      </div>
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden h-[300px] sm:h-[485px] flex items-center justify-center mt-12 mb-12 sm:mb-20">
        <div className="absolute inset-0">
          <Image 
            src="/images/products/wise.avif" 
            alt="Blogs Hero" 
            fill 
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        <div className="relative z-10 px-4 text-center">
          <h1 className="text-[40px] font-semibold leading-[1] text-white sm:text-[60px] lg:text-[70px] lg:leading-[70px] drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
            Blogs
          </h1>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1780px] px-4 pb-12 sm:px-6 lg:px-10 min-h-[40vh]">

        <div className="mx-auto w-full max-w-[1280px]">
          <div className="grid grid-cols-1 gap-16 md:gap-24">
            {blogs.map((blog) => (
              <div key={blog.id} className="flex flex-col group">
                {/* Title */}
                <Link href={blog.href}>
                  <h2 className="text-[#434343] text-[32px] sm:text-[52px] md:text-[48px] lg:text-[72px] font-bold leading-[1.1] sm:leading-[0.98] tracking-[-0.06em] mb-6 group-hover:text-[#20A800] transition-colors capitalize">
                    {blog.title.toLowerCase()}
                  </h2>
                </Link>

                {/* Image */}
                <Link href={blog.href} className="w-full bg-[#f5f5f5] rounded-[28px] lg:rounded-[40px] p-[2%] border border-black/5 shadow-sm mb-8 block">
                  <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-[20px] lg:rounded-[28px] overflow-hidden shadow-md">
                    <Image 
                      src={blog.image} 
                      alt={blog.title} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </Link>

                {/* Meta info */}
                <div className="flex items-center gap-4 text-[14px] md:text-[16px] mb-4 mt-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#b1fc5e] rounded-sm" />
                    <span className="font-bold text-black uppercase">{blog.category}</span>
                  </div>
                  <span className="text-[#888888]">{blog.date}</span>
                  <span className="text-[#888888]">By <span className="font-medium text-black">{blog.author}</span></span>
                </div>

                {/* Description */}
                <p className="text-[#888888] text-[16px] md:text-[18px] lg:text-[20px] leading-[1.6] mb-8 max-w-[1000px]">
                  {blog.description}
                </p>

                {/* Read More Button */}
                <Link 
                  href={blog.href}
                  className="inline-flex items-center justify-center gap-2 bg-[#40d000] text-white font-semibold text-[14px] px-8 py-4 rounded-full w-fit shadow-[0_20px_45px_rgba(64,208,0,0.45)] transition hover:translate-y-[-2px] hover:shadow-[0_25px_50px_rgba(64,208,0,0.55)]"
                >
                  Read More
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 11L11 1M11 1H3M11 1V9" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </div>
            ))}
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
