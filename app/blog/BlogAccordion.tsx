"use client";
import { useState } from "react";

interface AccordionItem {
  heading: string;
  paragraphs: string[];
}

export default function BlogAccordion({ items }: { items: AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-0">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="border-b border-black/10">
            <button
              onClick={() => toggle(index)}
              className="w-full flex items-center justify-between py-6 md:py-8 text-left cursor-pointer group"
            >
              <h2 className="text-black text-[20px] md:text-[28px] lg:text-[36px] font-normal tracking-tight leading-[1.2] pr-4">
                {item.heading}
              </h2>
              <div className={`shrink-0 w-[40px] h-[40px] md:w-[48px] md:h-[48px] rounded-full border border-[#ccc] flex items-center justify-center transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 6L8 10L12 6" stroke="#888888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </button>
            <div
              className={`overflow-hidden transition-all duration-400 ease-in-out ${isOpen ? "max-h-[3000px] opacity-100 pb-8" : "max-h-0 opacity-0"}`}
            >
              <div className="space-y-6 text-[16px] md:text-[18px] lg:text-[22px] font-medium text-[#888888] leading-[1.7]">
                {item.paragraphs.map((p, i) => {
                  const newlineIndex = p.indexOf("\n");
                  const shouldBoldLead =
                    item.heading.startsWith("Step 2:") && newlineIndex > 0;

                  if (shouldBoldLead) {
                    return (
                      <p key={i} className="whitespace-pre-line">
                        <span className="font-bold text-[#434343]">
                          {p.slice(0, newlineIndex)}
                        </span>
                        {p.slice(newlineIndex)}
                      </p>
                    );
                  }

                  return (
                    <p key={i} className="whitespace-pre-line">
                      {p}
                    </p>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
