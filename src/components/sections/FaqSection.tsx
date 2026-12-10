"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import Container from "@/components/ui/Container";
import GradientLink from "@/components/ui/GradientLink";
import { SectionTag } from "@/components/ui/SectionIntro";

const faqItems = [
  {
    question: "What is an SMM panel?",
    answer:
      "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
  },
  {
    question: "Is my account safe? Do you need my password?",
    answer:
      "Your account stays completely safe. We never ask for your password or bank credentials — you only provide the public link to the post, channel, or profile you want to promote.",
  },
  {
    question: "How fast does delivery start?",
    answer:
      "Most orders begin within 1 minute of placement. Each service lists its estimated start time and delivery speed upfront so you always know what to expect before ordering.",
  },
  {
    question: "Do you offer refills?",
    answer:
      "Yes. Eligible services include refill protection directly from your dashboard or via API, and drop rates stay below 5% across most services on our panel.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "Yes. If an order fails, delivers partially, or encounters a payment issue, submit a request from your dashboard or contact 24/7 support and the amount is credited to your panel balance within 12 hours.",
  },
  {
    question: "What is drip feed delivery?",
    answer:
      "Drip feed spreads delivery gradually over time instead of sending everything at once, helping larger campaigns look natural and preventing sudden spikes.",
  },
  {
    question: "What is the minimum order?",
    answer:
      "Minimum orders start at 100 units with services priced from just $0.01, and you can fund your balance starting from as little as $1.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-title"
      className="relative flex w-full items-center overflow-hidden bg-black py-16 sm:py-20 min-[1260px]:min-h-[889px]"
      id="faq"
    >
      {/* Full-bleed background photo + 85% dark overlay matching Figma #1:11642 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          alt=""
          className="-scale-x-100 object-cover"
          fill
          sizes="100vw"
          src="/images/faq/faq-bg-73a841.png"
        />
        <div className="absolute inset-0 bg-black/85" />
      </div>

      <Container className="relative z-10 flex flex-col gap-12 min-[1260px]:flex-row min-[1260px]:items-start min-[1260px]:justify-between min-[1260px]:gap-12 2xl:gap-[195px]">
        {/* Left Intro Column */}
        <div className="flex w-full max-w-[520px] flex-col gap-8 min-[1260px]:shrink-0">
          <div className="flex flex-col gap-2">
            <SectionTag align="start" label="Frequently Asked Question" />
            <div className="flex flex-col gap-4">
              <h2
                className="font-mono text-[24px] font-medium capitalize leading-[1.4] tracking-[-0.04em] text-[#F7F2F2] sm:text-[28px]"
                id="faq-title"
              >
                <span className="text-[#FF8A3D]">Most asked questions</span>
                <br />
                on our SMM Panel
              </h2>
              <p className="font-sans text-[14px] font-medium leading-[1.5] text-[#D2D2D2]">
                See our replies to some of the most asked
                <br className="hidden sm:inline" /> questions about SMM panels.
              </p>
            </div>
          </div>

          <GradientLink
            className="self-start"
            href="#contact"
            rightIcon="/icons/arrow-up-right.svg"
          >
            Contact Us
          </GradientLink>
        </div>

        {/* Right FAQ Accordion Column */}
        <div className="flex w-full min-w-0 flex-col min-[1260px]:max-w-[685px]">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                className={`overflow-hidden transition-colors duration-300 ${
                  isOpen
                    ? "rounded-2xl bg-[linear-gradient(134deg,#FF8A3D_0%,#C63508_100%)]"
                    : "border-b border-[#8F542E]"
                }`}
                key={item.question}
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
                    <span className="flex-1 font-sans text-[18px] font-semibold leading-[1.5] text-[#F7F2F2] sm:text-[20px]">
                      {item.question}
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
                        {item.answer}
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
