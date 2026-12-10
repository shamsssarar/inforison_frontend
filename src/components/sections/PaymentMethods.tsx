"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Container from "@/components/ui/Container";

const ART_WIDTH = 1400;
const ART_HEIGHT = 524;

const sparkles = [
  { src: "/icons/sparkle-5.svg", size: 10 },
  { src: "/icons/sparkle-3.svg", size: 20 },
  { src: "/icons/sparkle-1.svg", size: 30 },
  { src: "/icons/sparkle-2.svg", size: 20 },
  { src: "/icons/sparkle-4.svg", size: 10 },
];

type Logo = {
  name: string;
  src: string;
  /** "svg" logos are 109px exports (80px + 14.5px shadow padding per side). */
  kind: "svg" | "png";
  x: number;
  y: number;
  floatDelay: number;
};

const logos: Logo[] = [
  { name: "Nexus Pay", src: "/images/payments/nexus-pay.png", kind: "png", x: 659, y: 180, floatDelay: 0 },
  { name: "UnionPay", src: "/icons/payments/unionpay.svg", kind: "svg", x: 659, y: 428, floatDelay: 0.6 },
  { name: "Mastercard", src: "/icons/payments/mastercard.svg", kind: "svg", x: 1046, y: 92, floatDelay: 1.2 },
  { name: "American Express", src: "/icons/payments/american-express.svg", kind: "svg", x: 290, y: 92, floatDelay: 0.3 },
  { name: "Visa", src: "/icons/payments/visa.svg", kind: "svg", x: 124, y: 353, floatDelay: 0.9 },
  { name: "Upay", src: "/images/payments/upay.png", kind: "png", x: 1216, y: 353, floatDelay: 1.5 },
  { name: "bKash", src: "/icons/payments/bkash.svg", kind: "svg", x: 436, y: 289, floatDelay: 0.45 },
  { name: "Nagad", src: "/icons/payments/nagad.svg", kind: "svg", x: 882, y: 293, floatDelay: 1.05 },
];

const dots = [
  { x: 778.27, y: 201.02, size: 12.73 },
  { x: 386, y: 159, size: 12.73 },
  { x: 688, y: 329.95, size: 12.05 },
  { x: 184, y: 239, size: 12.05 },
  { x: 1059.5, y: 289.34, size: 14.5 },
  { x: 823.38, y: 448.02, size: 12.62 },
  { x: 357, y: 428, size: 12.62 },
];

const pct = (value: number, total: number) => `${(value / total) * 100}%`;

function LogoBadge({ logo }: { logo: Logo }) {
  if (logo.kind === "png") {
    return (
      <span className="payment-neumorphic relative block h-full w-full rounded-full">
        <Image
          alt={logo.name}
          className="absolute left-[18.75%] top-[18.75%] h-[62.5%] w-[62.5%] object-cover"
          height={50}
          src={logo.src}
          width={50}
        />
      </span>
    );
  }

  return (
    <Image
      alt={logo.name}
      className="pointer-events-none absolute left-[-18.125%] top-[-18.125%] h-[136.25%] w-[136.25%] max-w-none"
      height={109}
      src={logo.src}
      width={109}
    />
  );
}

export default function PaymentMethods() {
  return (
    <section
      aria-labelledby="payment-methods-title"
      className="relative w-full overflow-x-clip bg-[#050505] pb-16 sm:pb-24 min-[1260px]:pb-0"
      id="payment-methods"
    >
      <Container className="relative z-10 flex flex-col items-center">
        <motion.div
          className="flex w-full max-w-[885px] flex-col items-center gap-8"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <div className="flex w-full flex-col items-center gap-2">
            <div className="flex flex-col items-center gap-2">
              <div aria-hidden="true" className="flex h-[30px] items-center gap-[2px]">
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
                  Payment Methods
                </span>
              </div>
            </div>

            <div className="flex w-full flex-col items-center gap-4 text-center">
              <h2
                className="font-mono text-[22px] font-medium leading-[1.4] tracking-[-0.04em] text-[#F7F2F2] sm:text-[26px] lg:text-[28px]"
                id="payment-methods-title"
              >
                <span className="text-[#FF8A3D]">
                  10+ Payment Methods Available
                </span>
                <br />
                For International User and Local Users
              </h2>
              <p className="max-w-[673px] font-sans text-[14px] font-medium leading-[1.5] text-[#D2D2D2]">
                Visa, Mastercard, American Express, UnionPay, bKash, Nagad,
                Rocket, Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB,
                CityTouch, Dmoney, MCash, DBL Nexus, and MeghnaPlay — all
                accepted.
                <br className="hidden sm:inline" /> Every transaction is
                verified through Pay Station and EPS gateways.
              </p>
            </div>
          </div>

          <motion.a
            className="gradient-button relative inline-flex h-14 items-center justify-center gap-2 overflow-hidden rounded-xl border border-white px-7 py-3 font-sans text-[16px] font-semibold leading-[1.5] text-[#F7F2F2] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#F7F2F2] max-[380px]:w-full"
            href="#signup"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <span
              aria-hidden="true"
              className="button-texture absolute inset-0 rounded-xl"
            />
            <span className="relative z-10">Create An Account</span>
            <Image
              alt=""
              className="relative z-10 h-4 w-4 shrink-0"
              height={16}
              src="/icons/arrow-up-right.svg"
              width={16}
            />
          </motion.a>
        </motion.div>

        {/* Desktop: orbit-style composition positioned exactly as in Figma */}
        <div
          className="relative mt-6 hidden w-full min-[1260px]:block"
          style={{ aspectRatio: `${ART_WIDTH} / ${ART_HEIGHT}` }}
        >
          <Image
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-0 w-full max-w-none"
            height={484}
            src="/icons/payments/payment-connectors.svg"
            style={{ top: pct(-26, ART_HEIGHT) }}
            width={1400}
          />

          {dots.map((dot) => (
            <span
              aria-hidden="true"
              className="absolute rounded-full bg-white shadow-[0_0_10px_rgb(255_255_255/60%)]"
              key={`${dot.x}-${dot.y}`}
              style={{
                left: pct(dot.x, ART_WIDTH),
                top: pct(dot.y, ART_HEIGHT),
                width: pct(dot.size, ART_WIDTH),
                aspectRatio: "1",
              }}
            />
          ))}

          {logos.map((logo) => (
            <motion.div
              animate={{ y: [0, -8, 0] }}
              className="group absolute"
              key={logo.name}
              style={{
                left: pct(logo.x, ART_WIDTH),
                top: pct(logo.y, ART_HEIGHT),
                width: pct(80, ART_WIDTH),
                aspectRatio: "1",
              }}
              transition={{
                duration: 4,
                ease: "easeInOut",
                repeat: Infinity,
                delay: logo.floatDelay,
              }}
              whileHover={{ scale: 1.12 }}
            >
              <LogoBadge logo={logo} />
            </motion.div>
          ))}
        </div>

        {/* Tablet / mobile: logos reflow into a clean grid */}
        <ul className="mt-12 grid w-full max-w-[560px] grid-cols-2 justify-items-center gap-x-6 gap-y-10 min-[480px]:grid-cols-4 min-[1260px]:hidden">
          {logos.map((logo) => (
            <motion.li
              className="flex flex-col items-center gap-3"
              initial={{ opacity: 0, y: 16 }}
              key={logo.name}
              transition={{ duration: 0.35, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.4 }}
              whileHover={{ scale: 1.08 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <span className="relative block h-20 w-20">
                <LogoBadge logo={logo} />
              </span>
              <span className="font-sans text-[12px] font-medium text-[#D2D2D2]">
                {logo.name}
              </span>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
