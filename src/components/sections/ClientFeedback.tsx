"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionIntro from "@/components/ui/SectionIntro";

type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  ringColor: string;
};

const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Emily",
    role: "Social Media Influencer",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    avatar: "/images/testimonials/avatar-1.png",
    ringColor: "ring-[#FF8A3D]",
  },
  {
    id: "testimonial-2",
    name: "Zin Min Khant",
    role: "Business Owner",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    avatar: "/images/testimonials/avatar-1.png",
    ringColor: "ring-[#FF8A3D]",
  },
  {
    id: "testimonial-3",
    name: "Emily",
    role: "Social Media Influencer",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    avatar: "/images/testimonials/avatar-2.png",
    ringColor: "ring-[#FF7700]",
  },
  {
    id: "testimonial-4",
    name: "Zin Min Khant",
    role: "Business Owner",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    avatar: "/images/testimonials/avatar-3.png",
    ringColor: "ring-[#FF7700]",
  },
];

/**
 * 5 vertical tick dividers matching Figma's 1400px progress bar
 * (at 240, 480, 720, 960, 1200 -> 17.14%, 34.29%, 51.43%, 68.57%, 85.71%).
 */
const tickPositions = [17.14, 34.29, 51.43, 68.57, 85.71];

/**
 * Each stop maps to a progress bar percentage and a desktop carousel shift
 * (in px, relative to the centered 4-card row where stop 1 = 0px, matching Figma).
 */
const stops = [
  { progress: 17.14, shiftPx: 270, activePair: [0, 1] },
  { progress: 34.29, shiftPx: 0, activePair: [1, 2] },
  { progress: 51.43, shiftPx: -270, activePair: [2, 3] },
  { progress: 68.57, shiftPx: -270, activePair: [2, 3] },
  { progress: 85.71, shiftPx: 0, activePair: [1, 2] },
];

export default function ClientFeedback() {
  // Default to stop index 1 (34.29%, middle 2 cards active) to match Figma exactly.
  const [activeStop, setActiveStop] = useState(1);
  const current = stops[activeStop];

  const handleCardSelect = (cardIndex: number) => {
    if (cardIndex === 0) setActiveStop(0);
    else if (cardIndex === 3) setActiveStop(2);
    else setActiveStop(1);
  };

  return (
    <section
      aria-labelledby="client-feedback-title"
      className="relative w-full overflow-hidden bg-[#050505] py-16 sm:py-20 min-[1260px]:py-[75px]"
      id="testimonials"
    >
      <div className="flex w-full flex-col items-center gap-10 sm:gap-[60px]">
        {/* Section Heading */}
        <Container className="flex justify-center">
          <SectionIntro
            description={
              <>
                Nothing speaks louder than the voices of satisfied customers. At
                inforisen, we pride ourselves on{" "}
                <br className="hidden md:inline" />
                the positive impacts we&apos;ve made on our clients.
              </>
            }
            label="Testimonial"
            title={
              <>
                Client feedback on our
                <br />
                <span className="text-[#FF8A3D]">Cheap SMM Panel Services</span>
              </>
            }
            titleId="client-feedback-title"
          />
        </Container>

        {/* Full-bleed Desktop Carousel (matches Figma's 4-card peeking row) */}
        <div className="hidden w-full overflow-hidden lg:block">
          <motion.ul
            animate={{ x: current.shiftPx }}
            className="flex w-full items-center justify-center gap-[30px]"
            transition={{ type: "spring", stiffness: 220, damping: 28 }}
          >
            {testimonials.map((item, index) => {
              const isHighlighted = current.activePair.includes(index);

              return (
                <motion.li
                  animate={{ opacity: isHighlighted ? 1 : 0.3 }}
                  className="w-[510px] shrink-0 cursor-pointer"
                  key={item.id}
                  onClick={() => handleCardSelect(index)}
                  transition={{ duration: 0.3 }}
                  whileHover={{ opacity: isHighlighted ? 1 : 0.65, y: -4 }}
                >
                  <TestimonialCard item={item} />
                </motion.li>
              );
            })}
          </motion.ul>
        </div>

        {/* Tablet & Mobile Horizontal Snap Carousel */}
        <div className="w-full lg:hidden">
          <Container>
            <ul className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 sm:-mx-8 sm:px-8">
              {testimonials.map((item, index) => (
                <li
                  className="w-[88%] shrink-0 snap-center sm:w-[460px]"
                  key={item.id}
                  onClick={() => handleCardSelect(index)}
                >
                  <TestimonialCard item={item} />
                </li>
              ))}
            </ul>
          </Container>
        </div>

        {/* Interactive Progress Bar */}
        <Container>
          <div
            aria-label="Testimonial carousel progress"
            aria-valuemax={stops.length}
            aria-valuemin={1}
            aria-valuenow={activeStop + 1}
            className="relative flex h-6 w-full items-center"
            role="slider"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                setActiveStop((prev) => Math.min(prev + 1, stops.length - 1));
              } else if (event.key === "ArrowLeft") {
                setActiveStop((prev) => Math.max(prev - 1, 0));
              }
            }}
          >
            {/* Background Track */}
            <div className="relative h-[10px] w-full rounded-[5px] bg-[#8C8C8C]/25">
              {/* Gradient Progress Fill */}
              <motion.div
                animate={{ width: `${current.progress}%` }}
                className="testimonial-progress-fill absolute left-0 top-[1px] h-2 rounded-[4px]"
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
              />
            </div>

            {/* 5 Vertical Tick Dividers (clickable stops) */}
            {tickPositions.map((position, index) => (
              <button
                aria-label={`View testimonial group ${index + 1}`}
                className="group absolute top-1/2 z-10 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-[#FF8A3D]"
                key={position}
                onClick={() => setActiveStop(index)}
                style={{ left: `${position}%` }}
                type="button"
              >
                <span className="h-[18px] w-px bg-[#F1F1F1] transition-transform group-hover:scale-y-110" />
              </button>
            ))}

            {/* Active Circular Knob */}
            <motion.div
              animate={{ left: `${current.progress}%` }}
              aria-hidden="true"
              className="testimonial-progress-knob pointer-events-none absolute top-1/2 z-20 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full"
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
            />
          </div>
        </Container>
      </div>
    </section>
  );
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className="flex w-full flex-col gap-3">
      {/* Speech Bubble + Arrow Tip */}
      <div className="flex w-full flex-col">
        <div className="testimonial-bubble relative flex min-h-[257px] w-full flex-col items-start gap-6 overflow-hidden rounded-[20px] px-6 py-8 sm:px-10 sm:py-12">
          {/* 5-Star Rating Pill */}
          <div
            aria-label="5 out of 5 stars"
            className="relative z-10 inline-flex items-center gap-1 rounded-lg bg-[#1A1A1A] px-[10px] py-2"
          >
            {Array.from({ length: 5 }).map((_, starIndex) => (
              <Image
                alt=""
                className="h-4 w-4"
                height={16}
                key={starIndex}
                src="/icons/testimonial-star.svg"
                width={16}
              />
            ))}
          </div>

          {/* Quote */}
          <p className="relative z-10 font-sans text-[14px] font-normal leading-[1.5] text-[#D2D2D2]">
            {item.quote}
          </p>
        </div>

        {/* Speech Bubble Pointer */}
        <div aria-hidden="true" className="px-5">
          <Image
            alt=""
            className="block h-[20px] w-[38px]"
            height={20}
            src="/icons/testimonial-tip.svg"
            width={38}
          />
        </div>
      </div>

      {/* Client Info */}
      <div className="flex items-center gap-[14px] pl-2">
        <div
          className={`relative h-[70px] w-[70px] shrink-0 overflow-hidden rounded-full ring-2 ${item.ringColor}`}
        >
          <Image
            alt={item.name}
            className="object-cover"
            fill
            sizes="70px"
            src={item.avatar}
          />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="font-sans text-[16px] font-semibold leading-[1.5] text-[#FF8A3D]">
            {item.name}
          </h3>
          <p className="font-sans text-[14px] font-normal leading-[1.5] text-[#D2D2D2]">
            {item.role}
          </p>
        </div>
      </div>
    </article>
  );
}
