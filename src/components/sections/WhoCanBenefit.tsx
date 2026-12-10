"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import Container from "@/components/ui/Container";
import GradientLink from "@/components/ui/GradientLink";
import { SectionTag } from "@/components/ui/SectionIntro";

const audiences = [
  {
    title: "Digital Marketing Agencies",
    body: "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.",
  },
  {
    title: "E-commerce & Local Businesses",
    body: "Boost store credibility and local visibility with affordable engagement. Build social proof on every platform your customers use, and keep campaigns running without a large marketing budget.",
  },
  {
    title: "Influencers & Content Creators",
    body: "Grow followers, views, and watch time faster so brands and algorithms notice you sooner. Drip-feed delivery keeps growth looking natural across every platform you publish on.",
  },
  {
    title: "Musicians & Artists",
    body: "Push plays, followers, and engagement on Spotify, SoundCloud, YouTube, and TikTok to get your releases in front of more listeners from day one.",
  },
  {
    title: "Startups & New Brands",
    body: "Launch with credibility. Establish an audience quickly at wholesale prices, test platforms with low minimums, and scale spend only where it works.",
  },
  {
    title: "Non-Profits & Event Organisers",
    body: "Spread the word about your cause or event to a wider audience, with affordable reach and fast delivery when timing matters most.",
  },
];

export default function WhoCanBenefit() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="who-benefit-title"
      className="relative flex w-full items-center overflow-hidden bg-[#050505] py-16 sm:py-20 min-[1260px]:min-h-[932px]"
      id="who-can-benefit"
    >
      <Image
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 max-w-none -translate-x-1/2 select-none"
        height={1283}
        src="/images/features/who-benefit-bg.svg"
        width={1920}
      />

      <Container className="relative z-10 flex flex-col gap-12 min-[1260px]:flex-row min-[1260px]:justify-between min-[1260px]:gap-10">
        <div className="flex w-full max-w-[520px] flex-col gap-8 min-[1260px]:shrink-0">
          <div className="flex flex-col gap-2">
            <SectionTag align="start" label="Who can benefit" />
            <div className="flex flex-col gap-4">
              <h2
                className="font-mono text-[24px] font-medium capitalize leading-[1.4] tracking-[-0.04em] text-[#F7F2F2] sm:text-[28px]"
                id="who-benefit-title"
              >
                <span className="text-[#FF8A3D]">Who Can Benefit</span> from
                <br className="hidden sm:inline" /> Our SMM Services?
              </h2>
              <p className="font-sans text-[14px] font-medium leading-[1.5] text-[#D2D2D2]">
                From solo creators to large agencies, our panel serves
                <br className="hidden sm:inline" /> anyone who needs faster,
                more reliable social media
                <br className="hidden sm:inline" /> growth at a price that
                makes sense for their budget.
              </p>
            </div>
          </div>
          <GradientLink
            className="self-start"
            href="#signup"
            rightIcon="/icons/arrow-up-right.svg"
          >
            Don’t Wait
          </GradientLink>
        </div>

        <div className="flex w-full min-w-0 flex-col min-[1260px]:max-w-[685px]">
          {audiences.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `audience-panel-${index}`;
            const buttonId = `audience-button-${index}`;

            return (
              <div
                className={`overflow-hidden transition-colors duration-300 ${
                  isOpen
                    ? "rounded-2xl bg-[linear-gradient(134deg,#FF8A3D_0%,#C63508_100%)]"
                    : "border-b border-[#8F542E]"
                }`}
                key={item.title}
              >
                <h3>
                  <button
                    aria-controls={panelId}
                    aria-expanded={isOpen}
                    className="flex w-full items-start gap-5 px-5 py-6 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#F7F2F2] sm:items-center sm:gap-[26px] sm:px-8"
                    id={buttonId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    type="button"
                  >
                    <span className="flex-1 font-sans text-[20px] font-semibold leading-[1.5] text-[#F7F2F2]">
                      {item.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${
                        isOpen ? "bg-[#F7F2F2]" : "bg-[#FF8A3D]"
                      }`}
                    >
                      <Image
                        alt=""
                        className={isOpen ? "invert" : ""}
                        height={16}
                        src={
                          isOpen
                            ? "/images/features/faq-icon-open.svg"
                            : "/images/features/faq-icon-closed.svg"
                        }
                        width={16}
                      />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      animate={{ height: "auto", opacity: 1 }}
                      aria-labelledby={buttonId}
                      exit={{ height: 0, opacity: 0 }}
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      role="region"
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <p className="px-5 pb-6 font-sans text-[14px] font-medium leading-[1.5] text-[#F7F2F2] sm:px-8">
                        {item.body}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
