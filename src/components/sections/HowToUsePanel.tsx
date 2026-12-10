"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { ReactNode } from "react";
import { useState } from "react";
import Container from "@/components/ui/Container";

type StepItem = {
  id: string;
  title: string;
  description: ReactNode;
  textMaxWidthClass: string;
  ctaLabel: string;
  ctaHref: string;
  ctaLeftIcon?: string;
  badgeIcon: string;
  badgeIconSize: number;
  badgeTopClass: string;
};

const sparkles = [
  { src: "/icons/sparkle-5.svg", size: 10 },
  { src: "/icons/sparkle-3.svg", size: 20 },
  { src: "/icons/sparkle-1.svg", size: 30 },
  { src: "/icons/sparkle-2.svg", size: 20 },
  { src: "/icons/sparkle-4.svg", size: 10 },
];

const steps: StepItem[] = [
  {
    id: "step-1",
    title: "Sign Up",
    description:
      "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
    textMaxWidthClass: "max-w-[481px]",
    ctaLabel: "Sign Up Now",
    ctaHref: "#signup",
    ctaLeftIcon: "/icons/lock.svg",
    badgeIcon: "/icons/step-1-signup.svg",
    badgeIconSize: 25,
    badgeTopClass: "top-6 sm:top-[35px]",
  },
  {
    id: "step-2",
    title: "Add Funds",
    description: (
      <>
        Deposit from as little as $1 using 10+ payment methods. Balance updates{" "}
        <br className="hidden xl:inline" />
        instantly.
      </>
    ),
    textMaxWidthClass: "max-w-[550px]",
    ctaLabel: "Check Payment Methods",
    ctaHref: "#payment-methods",
    badgeIcon: "/icons/step-2-add-funds.svg",
    badgeIconSize: 24,
    badgeTopClass: "top-6 sm:top-[40px]",
  },
  {
    id: "step-3",
    title: "Browse Our Services",
    description: (
      <>
        4,562+ services across 12 platforms — find the right service for your{" "}
        <br className="hidden xl:inline" />
        campaign.
      </>
    ),
    textMaxWidthClass: "w-full",
    ctaLabel: "Check Our Service",
    ctaHref: "#services",
    badgeIcon: "/icons/step-3-browse-services.svg",
    badgeIconSize: 24,
    badgeTopClass: "top-6 sm:top-[40px]",
  },
  {
    id: "step-4",
    title: "Place Your Order",
    description: (
      <>
        Pick your platform, paste your link, and set your quantity. Done in
        under <br className="hidden xl:inline" />
        60 seconds.
      </>
    ),
    textMaxWidthClass: "max-w-[550px]",
    ctaLabel: "Sign Up Now",
    ctaHref: "#signup",
    badgeIcon: "/icons/step-4-place-order.svg",
    badgeIconSize: 24,
    badgeTopClass: "top-6 sm:top-[40px]",
  },
  {
    id: "step-5",
    title: "Get Result",
    description:
      "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
    textMaxWidthClass: "max-w-[550px]",
    ctaLabel: "Sign Up Now",
    ctaHref: "#signup",
    badgeIcon: "/icons/step-5-get-result.svg",
    badgeIconSize: 24,
    badgeTopClass: "top-6 sm:top-[40px]",
  },
];

export default function HowToUsePanel() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  return (
    <section
      aria-labelledby="how-to-use-title"
      className="relative mt-4 min-[1260px]:mt-[150px] w-full overflow-x-clip bg-[#050505] pb-20 sm:pb-28 min-[1260px]:pb-[150px]"
      id="how-it-works"
    >
      {/* Full-bleed World Map background layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Image
          alt=""
          className="absolute left-1/2 top-[180px] sm:top-[212px] h-auto w-[min(1400px,155vw)] max-w-none -translate-x-1/2 select-none"
          height={1232}
          sizes="(max-width: 1400px) 100vw, 1400px"
          src="/images/how-to-world-map.png"
          width={1400}
        />
      </div>

      <Container className="relative z-10 flex flex-col items-center gap-10 sm:gap-12 lg:gap-[60px]">
        {/* Section Heading */}
        <motion.header
          className="flex w-full max-w-[885px] flex-col items-center gap-2 text-center"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col items-center gap-2">
            <div
              aria-hidden="true"
              className="flex h-[30px] items-center gap-[2px]"
            >
              {sparkles.map((sparkle, index) => (
                <Image
                  alt=""
                  height={sparkle.size}
                  key={`${sparkle.src}-${index}`}
                  src={sparkle.src}
                  width={sparkle.size}
                />
              ))}
            </div>

            <div className="flex items-center rounded-lg border border-[#8F542E] bg-[#231F20] px-4 py-[6px]">
              <span className="font-sans text-[12px] font-semibold leading-normal tracking-[0.15em] text-[#FF8A3D]">
                How does SMM Panel Work?
              </span>
            </div>
          </div>

          <h2
            className="font-mono text-[22px] font-medium capitalize leading-[1.4] tracking-[-0.04em] text-[#F7F2F2] sm:text-[26px] lg:text-[28px]"
            id="how-to-use-title"
          >
            Want to start placing orders on our panel?
            <br />
            <span className="text-[#FF8A3D]">Follow these easy steps.</span>
          </h2>
        </motion.header>

        {/* Steps Grid */}
        <ol className="grid w-full grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2 xl:gap-12 2xl:gap-[60px]">
          {steps.map((step, index) => {
            const isActive = activeStepIndex === index;

            return (
              <motion.li
                className="group relative flex min-w-0 pl-4"
                initial={{ opacity: 0, y: 24 }}
                key={step.id}
                onClick={() => setActiveStepIndex(index)}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07,
                  ease: "easeOut",
                }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                {/* Floating Roman-numeral step badge */}
                <div
                  aria-hidden="true"
                  className={`how-to-badge absolute left-0 ${step.badgeTopClass} z-20 flex h-8 w-8 items-center justify-center rounded-[4px] p-1 transition-transform duration-200 group-hover:scale-105`}
                >
                  <Image
                    alt=""
                    className="h-6 w-6 object-contain"
                    height={step.badgeIconSize}
                    src={step.badgeIcon}
                    width={step.badgeIconSize}
                  />
                </div>

                {/* Step Card */}
                <article
                  aria-current={isActive ? "step" : undefined}
                  className="how-to-card relative flex min-h-[216px] sm:min-h-[234px] w-full min-w-0 cursor-pointer flex-col items-start justify-between gap-6 overflow-hidden rounded-[20px] py-6 pr-5 pl-6 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#FF8A3D] sm:px-10 sm:py-8"
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      if (event.target === event.currentTarget) {
                        event.preventDefault();
                        setActiveStepIndex(index);
                      }
                    }
                  }}
                  tabIndex={0}
                >
                  {/* Abstract card background pattern */}
                  <Image
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[12px] top-0 z-0 h-[706px] w-[942px] max-w-none select-none"
                    height={706}
                    src="/images/how-to-card-abstract.png"
                    width={942}
                  />

                  {/* Copy */}
                  <div
                    className={`relative z-10 flex w-full flex-col gap-3 ${step.textMaxWidthClass}`}
                  >
                    <h3 className="font-sans text-[20px] font-semibold leading-[1.5] text-[#F7F2F2] sm:text-[24px]">
                      {step.title}
                    </h3>
                    <p className="font-sans text-[14px] font-medium leading-[1.5] text-[#D2D2D2]">
                      {step.description}
                    </p>
                  </div>

                  {/* Step CTA Button */}
                  {isActive ? (
                    <motion.a
                      className="gradient-button relative z-10 inline-flex h-14 max-w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-white px-6 py-3 font-sans text-[15px] font-semibold leading-[1.5] text-[#F7F2F2] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#F7F2F2] sm:px-7 sm:text-[16px] max-[380px]:w-full"
                      href={step.ctaHref}
                      onClick={(event) => {
                        event.stopPropagation();
                        setActiveStepIndex(index);
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span
                        aria-hidden="true"
                        className="button-texture absolute inset-0 rounded-xl"
                      />
                      {step.ctaLeftIcon && (
                        <Image
                          alt=""
                          className="relative z-10 h-4 w-4 shrink-0"
                          height={16}
                          src={step.ctaLeftIcon}
                          width={16}
                        />
                      )}
                      <span className="relative z-10 truncate">
                        {step.ctaLabel}
                      </span>
                    </motion.a>
                  ) : (
                    <motion.a
                      className="how-to-outline-button relative z-10 inline-flex h-14 max-w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-6 py-3 font-sans text-[15px] font-semibold leading-[1.5] text-[#FF8A3D] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#F7F2F2] sm:px-7 sm:text-[16px] max-[380px]:w-full"
                      href={step.ctaHref}
                      onClick={(event) => {
                        event.stopPropagation();
                        setActiveStepIndex(index);
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {step.ctaLeftIcon && (
                        <Image
                          alt=""
                          className="relative z-10 h-4 w-4 shrink-0 [filter:brightness(0)_saturate(100%)_invert(63%)_sepia(57%)_saturate(2291%)_hue-rotate(338deg)_brightness(102%)_contrast(101%)]"
                          height={16}
                          src={step.ctaLeftIcon}
                          width={16}
                        />
                      )}
                      <span className="relative z-10 truncate">
                        {step.ctaLabel}
                      </span>
                    </motion.a>
                  )}
                </article>
              </motion.li>
            );
          })}
        </ol>

        {/* Bottom Primary CTA */}
        <motion.a
          className="gradient-button relative inline-flex h-14 items-center justify-center gap-2 overflow-hidden rounded-xl border border-white px-7 py-3 font-sans text-[16px] font-semibold leading-[1.5] text-[#F7F2F2] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#F7F2F2] max-[380px]:w-full"
          href="#signup"
          initial={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
          whileHover={{ scale: 1.03 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileTap={{ scale: 0.98 }}
        >
          <span
            aria-hidden="true"
            className="button-texture absolute inset-0 rounded-xl"
          />
          <span className="relative z-10">Get Started</span>
          <Image
            alt=""
            className="relative z-10 h-4 w-4 shrink-0"
            height={16}
            src="/icons/arrow-up-right.svg"
            width={16}
          />
        </motion.a>
      </Container>
    </section>
  );
}
