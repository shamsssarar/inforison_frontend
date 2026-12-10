"use client";

import { motion, type PanInfo } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionIntro from "@/components/ui/SectionIntro";

const features = [
  {
    title: "API Integration",
    image: "/images/features/api-integration.png",
    imageWidth: 80,
    imageHeight: 80,
    body: "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
  },
  {
    title: "Mass Order",
    image: "/images/features/mass-order.png",
    imageWidth: 70,
    imageHeight: 70,
    body: "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.",
  },
  {
    title: "Drip Feed System",
    image: "/images/features/drip-feed.png",
    imageWidth: 80,
    imageHeight: 71,
    body: "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
  },
];

type KeyFeaturesProps = {
  id?: string;
  titleId?: string;
};

export default function KeyFeatures({
  id = "features",
  titleId = "key-features-title",
}: KeyFeaturesProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const goTo = (index: number) => {
    setActiveIndex((index + features.length) % features.length);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x < -50) {
      goTo(activeIndex + 1);
    } else if (info.offset.x > 50) {
      goTo(activeIndex - 1);
    }
  };

  return (
    <section
      aria-labelledby={titleId}
      className="relative w-full overflow-hidden bg-[#050505] py-16 sm:py-20 min-[1260px]:py-[79px]"
      id={id}
    >
      {/* Full-bleed blurred orange ellipses anchored to the cards area */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="relative mx-auto h-full w-full max-w-[1280px] 2xl:max-w-[1400px]">
          <span className="absolute -left-[220px] bottom-[-40px] h-[480px] w-[480px] rounded-full bg-[#FF8A3D]/15 blur-[100px] sm:-left-[260px] sm:bottom-[-20px] sm:h-[600px] sm:w-[600px]" />
          <span className="absolute -right-[220px] top-[-40px] h-[480px] w-[480px] rounded-full bg-[#FF8A3D]/15 blur-[100px] sm:-right-[260px] sm:top-[-20px] sm:h-[600px] sm:w-[600px]" />
        </div>
      </div>

      <Container className="relative z-10 flex flex-col items-center gap-10 sm:gap-[60px]">
        <SectionIntro
          description={
            <>
              From API integration to drip-feed control, every feature in our
              SMM panel is built to give <br className="hidden md:inline" />
              resellers, creators, and agencies full control over how their
              orders run.
            </>
          }
          label="Key Features"
          title={
            <>
              Key Features of{" "}
              <span className="text-[#FF8A3D]">Our SMM Panel</span>
            </>
          }
          titleId={titleId}
        />

        {/* Desktop: 3-column grid (no scrollbar, clean hover headroom) */}
        <ul className="hidden w-full grid-cols-3 items-stretch gap-6 py-1 lg:grid xl:gap-[31px]">
          {features.map((feature, index) => (
            <motion.li
              className="min-w-0"
              initial={{ opacity: 0, y: 24 }}
              key={feature.title}
              onClick={() => setActiveIndex(index)}
              transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <FeatureCard
                feature={feature}
                isActive={index === activeIndex}
              />
            </motion.li>
          ))}
        </ul>

        {/* Tablet & Mobile: Controlled swipeable slide track inside Container (zero edge clipping, zero scrollbar) */}
        <div className="w-full overflow-hidden py-1 lg:hidden">
          <motion.ul
            animate={{ x: `-${activeIndex * 100}%` }}
            className="flex w-full touch-pan-y"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
          >
            {features.map((feature, index) => (
              <li
                className="w-full shrink-0 px-0.5"
                key={feature.title}
              >
                <FeatureCard
                  feature={feature}
                  isActive={index === activeIndex}
                />
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Slider Controls */}
        <div
          aria-label="Feature slider controls"
          className="flex items-center gap-6"
          role="group"
        >
          <button
            aria-label="Previous feature"
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#FF8A3D]"
            onClick={() => goTo(activeIndex - 1)}
            type="button"
          >
            <Image
              alt=""
              height={14}
              src="/images/features/slider-prev.svg"
              width={14}
            />
          </button>
          <div className="flex items-center gap-1.5">
            {features.map((feature, index) => (
              <button
                aria-label={`View ${feature.title}`}
                aria-pressed={index === activeIndex}
                className={`h-1 cursor-pointer rounded-xl transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8A3D] ${
                  index === activeIndex
                    ? "w-[30px] bg-[#FF8A3D]"
                    : "w-2 bg-[#FF8A3D]/30 hover:bg-[#FF8A3D]/60"
                }`}
                key={feature.title}
                onClick={() => setActiveIndex(index)}
                type="button"
              />
            ))}
          </div>
          <button
            aria-label="Next feature"
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#FF8A3D]"
            onClick={() => goTo(activeIndex + 1)}
            type="button"
          >
            <Image
              alt=""
              height={14}
              src="/images/features/slider-next.svg"
              width={14}
            />
          </button>
        </div>
      </Container>
    </section>
  );
}

function FeatureCard({
  feature,
  isActive,
}: {
  feature: (typeof features)[number];
  isActive: boolean;
}) {
  return (
    <article
      className={`flex h-full min-h-[340px] sm:min-h-[361px] min-w-0 cursor-pointer flex-col gap-8 overflow-hidden rounded-[20px] border-4 bg-[#231F20] p-6 sm:p-8 shadow-[0_4px_4px_rgb(0_0_0/25%)] transition-colors duration-200 ${
        isActive ? "border-[#FF8A3D]/80" : "border-[#8F542E]"
      }`}
    >
      <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#231F20] shadow-[0_0_0_4px_#8F542E,inset_16px_12px_9px_2px_rgb(255_255_255/10%)]">
        <div className="pointer-events-none absolute left-[-130px] top-[-87px] h-[253px] w-[342px] overflow-hidden">
          <Image
            alt=""
            aria-hidden="true"
            className="max-w-none"
            height={253}
            src="/images/features/card-abstract.svg"
            width={342}
          />
        </div>
        <Image
          alt=""
          className="relative max-w-none object-cover"
          height={feature.imageHeight}
          src={feature.image}
          style={{
            width: feature.imageWidth,
            height: feature.imageHeight,
          }}
          width={feature.imageWidth}
        />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-sans text-[20px] font-semibold leading-[1.5] text-[#FF8A3D]">
          {feature.title}
        </h3>
        <p className="font-sans text-[14px] font-medium leading-[1.5] text-[#D2D2D2]">
          {feature.body}
        </p>
      </div>
    </article>
  );
}
