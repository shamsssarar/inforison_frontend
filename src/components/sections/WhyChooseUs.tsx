"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionIntro from "@/components/ui/SectionIntro";

const CARD_W = 447;
const CARD_H = 245;

type Layer = {
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

type Review = {
  platform: string;
  layers: Layer[];
};

const reviews: Review[] = [
  {
    platform: "Google",
    layers: [
      { src: "/images/features/review-google-bg.svg", x: -145.6, y: 11, w: 419, h: 374 },
      { src: "/images/features/review-google-logo.svg", x: 107, y: 56, w: 233, h: 80 },
    ],
  },
  {
    platform: "Trustpilot",
    layers: [
      { src: "/images/features/review-trustpilot-bg.svg", x: 160, y: 13, w: 128, h: 500 },
      { src: "/images/features/review-trustpilot-logo.svg", x: 90, y: 56, w: 268, h: 62 },
    ],
  },
  {
    platform: "Facebook",
    layers: [
      { src: "/images/features/review-facebook-bg.svg", x: 173.7, y: 11, w: 419, h: 374 },
      { src: "/images/features/review-facebook-logo.svg", x: 100, y: 68, w: 248, h: 48 },
    ],
  },
];

const pctX = (value: number) => `${(value / CARD_W) * 100}%`;
const pctY = (value: number) => `${(value / CARD_H) * 100}%`;

export default function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-us-title"
      className="relative w-full overflow-hidden bg-[#050505] py-16 sm:py-20 min-[1260px]:min-h-[600px]"
      id="why-choose-us"
    >
      {/* Radial fan of blurred triangular wedges (incl. the #FFB271 vector,
          node 1:11269). The SVG already carries Figma's 0.2 group opacity. */}
      <Image
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-full w-[1920px] max-w-none -translate-x-1/2 select-none object-cover"
        height={600}
        src="/images/features/why-us-bg.svg"
        width={1920}
      />

      <Container className="relative z-10 flex flex-col items-center gap-10 sm:gap-[60px]">
        <SectionIntro
          label="Why Choose Us"
          title="Why Users Choose Us?"
          titleId="why-us-title"
        />

        <ul className="flex w-full flex-col items-center gap-6 min-[1100px]:flex-row min-[1100px]:justify-center min-[1100px]:gap-[30px]">
          {reviews.map((review, index) => (
            <motion.li
              className="w-full max-w-[447px] min-[1100px]:flex-1"
              initial={{ opacity: 0, y: 24 }}
              key={review.platform}
              transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.25 }}
              whileHover={{ y: -4 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <article
                aria-label={`${review.platform} reviews, rated 5 out of 5`}
                className="review-card-border rounded-[20px] p-px"
              >
                <div
                  className="relative w-full overflow-hidden rounded-[19px] bg-[#0b0908] bg-cover bg-center"
                  style={{
                    aspectRatio: `${CARD_W} / ${CARD_H}`,
                    backgroundImage: "url(/images/features/review-card-bg.png)",
                  }}
                >
                  {review.layers.map((layer) => (
                    <Image
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute max-w-none"
                      height={layer.h}
                      key={layer.src}
                      src={layer.src}
                      style={{
                        left: pctX(layer.x),
                        top: pctY(layer.y),
                        width: pctX(layer.w),
                        height: pctY(layer.h),
                      }}
                      width={layer.w}
                    />
                  ))}
                  <div
                    aria-hidden="true"
                    className="absolute flex items-center gap-1"
                    style={{ left: pctX(136), top: pctY(148), width: pctX(192) }}
                  >
                    {Array.from({ length: 5 }).map((_, star) => (
                      <Image
                        alt=""
                        className="aspect-square w-full flex-1"
                        height={32}
                        key={star}
                        src="/images/features/star.svg"
                        width={32}
                      />
                    ))}
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
