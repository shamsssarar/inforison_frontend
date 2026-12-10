"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Container from "@/components/ui/Container";
import GradientLink from "@/components/ui/GradientLink";
import SectionIntro from "@/components/ui/SectionIntro";

type Tone = "dark" | "orange";

type IconSpec =
  | { kind: "svg"; src: string }
  | {
      kind: "png";
      src: string;
      /** Tile padding in px (Figma auto-layout). */
      padding: number;
      width: number;
      height: number;
      tileWidth?: number;
    };

type Benefit = {
  title: string;
  body: string;
  tone: Tone;
  icon: IconSpec;
};

const benefits: Benefit[] = [
  {
    title: "High-Quality Engagements",
    tone: "dark",
    icon: { kind: "svg", src: "/images/features/icon-high-quality.svg" },
    body: "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.",
  },
  {
    title: "Wide Range of Services",
    tone: "orange",
    icon: { kind: "svg", src: "/images/features/icon-wide-range.svg" },
    body: "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.",
  },
  {
    title: "User-Friendly Dashboard",
    tone: "dark",
    icon: { kind: "svg", src: "/images/features/icon-dashboard.svg" },
    body: "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance",
  },
  {
    title: "Cost-Effective SMM Services (From $0.01)",
    tone: "dark",
    icon: { kind: "png", src: "/images/features/cost-effective.png", padding: 10, width: 60, height: 60 },
    body: "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.",
  },
  {
    title: "10+ methods Payment Systems",
    tone: "orange",
    icon: { kind: "png", src: "/images/features/payment-systems.png", padding: 3, width: 73, height: 80 },
    body: "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.",
  },
  {
    title: "Orders start in 1 minute",
    tone: "dark",
    icon: { kind: "png", src: "/images/features/order-start.png", padding: 10, width: 60, height: 60 },
    body: "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.",
  },
  {
    title: "Avg response under 5 minutes (24/7 Support)",
    tone: "dark",
    icon: { kind: "png", src: "/images/features/support.png", padding: 15, width: 50, height: 50 },
    body: "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.",
  },
  {
    title: "Refund Opportunity",
    tone: "orange",
    icon: { kind: "png", src: "/images/features/refund.png", padding: 5, width: 70, height: 70 },
    body: "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.",
  },
  {
    title: "Country-Specific Services",
    tone: "dark",
    icon: { kind: "png", src: "/images/features/country-services.png", padding: 0, width: 80, height: 90, tileWidth: 80 },
    body: "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.",
  },
];

const toneClasses: Record<Tone, string> = {
  dark: "benefit-card-dark",
  orange: "benefit-card-orange",
};

function BenefitIcon({ icon, title }: { icon: IconSpec; title: string }) {
  if (icon.kind === "svg") {
    return (
      <Image
        alt=""
        className="h-20 w-20 shrink-0"
        height={80}
        src={icon.src}
        width={80}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="benefit-tile relative flex h-20 shrink-0 items-center justify-center rounded-xl"
      style={{
        padding: icon.padding,
        width: icon.tileWidth ?? icon.width + icon.padding * 2,
      }}
    >
      <Image
        alt=""
        className="max-w-none object-cover"
        height={icon.height}
        src={icon.src}
        style={{ width: icon.width, height: icon.height }}
        title={title}
        width={icon.width}
      />
    </span>
  );
}

export default function KeyPower() {
  return (
    <section
      aria-labelledby="key-power-title"
      className="relative w-full overflow-hidden bg-[#050505] py-16 sm:py-20 min-[1260px]:py-20"
      id="benefits"
    >
      <Image
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 select-none"
        height={1870}
        src="/images/features/key-power-bg.svg"
        width={2320}
      />

      <Container className="relative z-10 flex flex-col items-center gap-10 sm:gap-[60px]">
        <SectionIntro
          description={
            <>
              Every order you place on our premium SMM panel comes backed by
              quality delivery, competitive pricing, and{" "}
              <br className="hidden md:inline" />
              support that keeps your campaigns running without interruption.
            </>
          }
          label="The key Power"
          title={
            <>
              Advantages of Using{" "}
              <span className="text-[#FF8A3D]">
                Our Top SMM Panels Services
              </span>
            </>
          }
          titleId="key-power-title"
        />

        <ul className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 min-[1260px]:grid-cols-3 min-[1260px]:gap-[30px] xl:gap-x-[31px]">
          {benefits.map((benefit, index) => (
            <motion.li
              className="min-w-0"
              initial={{ opacity: 0, y: 24 }}
              key={benefit.title}
              transition={{
                duration: 0.45,
                delay: (index % 3) * 0.08,
                ease: "easeOut",
              }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -4 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <article
                className={`${toneClasses[benefit.tone]} relative flex h-full flex-col gap-8 rounded-[20px] p-8`}
              >
                <BenefitIcon icon={benefit.icon} title={benefit.title} />
                <div className="flex flex-col gap-2">
                  <h3 className="font-sans text-[20px] font-semibold leading-[1.5] text-[#FF8A3D]">
                    {benefit.title}
                  </h3>
                  <p className="font-sans text-[14px] font-medium leading-[1.5] text-[#D2D2D2]">
                    {benefit.body}
                  </p>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>

        <GradientLink href="#pricing" rightIcon="/icons/arrow-up-right.svg">
          Buy Now
        </GradientLink>
      </Container>
    </section>
  );
}
