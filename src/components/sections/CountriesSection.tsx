"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionIntro from "@/components/ui/SectionIntro";

type CountryItem = {
  id: string;
  title: string;
  body: string;
  side: "left" | "right";
  desktopTop: number;
};

const countries: CountryItem[] = [
  {
    id: "usa",
    title: "Best SMM Panel in the USA",
    body: "YouTube dominates social media growth in the US market. covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.",
    side: "left",
    desktopTop: 24,
  },
  {
    id: "india",
    title: "Best SMM Panel in India",
    body: "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
    side: "right",
    desktopTop: 208,
  },
  {
    id: "bangladesh",
    title: "Best SMM Panel in Bangladesh",
    body: "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.",
    side: "left",
    desktopTop: 392,
  },
  {
    id: "uk",
    title: "Best SMM Panel in the UK",
    body: "Facebook remains the dominant platform for UK businesses and brands. provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.",
    side: "right",
    desktopTop: 576,
  },
];

const flags = [
  { name: "United States", src: "/images/countries/flag-usa.png" },
  { name: "India", src: "/images/countries/flag-india.png" },
  { name: "Bangladesh", src: "/images/countries/flag-bangladesh.png" },
  { name: "United Kingdom", src: "/images/countries/flag-uk.png" },
];

export default function CountriesSection() {
  return (
    <section
      aria-labelledby="countries-title"
      className="relative w-full overflow-hidden bg-[#050505] py-16 sm:py-20 min-[1260px]:py-20"
      id="countries"
    >
      {/* Full-bleed radial gradient backdrop matching Figma #1:11585 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 100% 99%, rgba(255, 138, 61, 0.3) 0%, rgba(0, 0, 0, 0) 50%, rgba(255, 138, 61, 0.3) 100%)",
        }}
      />

      <Container className="relative z-10 flex flex-col items-center gap-12 min-[1260px]:gap-[72px]">
        <SectionIntro
          description={
            <>
              The best SMM panel provider by country varies based on specific
              needs and preferences, <br className="hidden md:inline" />
              but several stand out in key regions
            </>
          }
          label="SMM Panel Provider"
          title={
            <>
              Best SMM Panel Provider{" "}
              <span className="text-[#FF8A3D]">By Countries</span>
            </>
          }
          titleId="countries-title"
        />

        {/* Desktop Staggered Timeline Layout (matches Figma 1400px stage) */}
        <div className="relative hidden h-[808px] w-full min-[1260px]:block">
          {/* Center SVG Connector & Curved Brackets */}
          <Image
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[808px] w-[37%] max-w-[518px] -translate-x-1/2 select-none"
            height={808}
            src="/icons/countries-connector.svg"
            width={518}
          />

          {countries.map((country, index) => (
            <motion.article
              className={`country-card absolute z-10 flex min-h-[202px] w-[42.64%] max-w-[597px] flex-col justify-center p-8 2xl:p-10 ${
                country.side === "left"
                  ? "left-0 rounded-r-2xl"
                  : "right-0 rounded-l-2xl"
              }`}
              initial={{ opacity: 0, x: country.side === "left" ? -24 : 24 }}
              key={country.id}
              style={{ top: country.desktopTop }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.25 }}
              whileHover={{ y: -4 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <div className="flex flex-col gap-2">
                <h3 className="font-sans text-[20px] font-semibold leading-[1.5] text-[#FF8A3D]">
                  {country.title}
                </h3>
                <p className="max-w-[494px] font-sans text-[14px] font-normal leading-[1.5] text-[#D2D2D2]">
                  {country.body}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Tablet & Mobile Grid Fallback */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 min-[1260px]:hidden">
          {countries.map((country, index) => (
            <motion.article
              className="country-card relative flex flex-col gap-2 rounded-2xl p-6 sm:p-8"
              initial={{ opacity: 0, y: 20 }}
              key={country.id}
              transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.2 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <h3 className="font-sans text-[18px] font-semibold leading-[1.5] text-[#FF8A3D] sm:text-[20px]">
                {country.title}
              </h3>
              <p className="font-sans text-[14px] font-normal leading-[1.5] text-[#D2D2D2]">
                {country.body}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Bottom Flag Summary Card */}
        <motion.div
          className="flex w-full max-w-[888px] flex-col items-center gap-4 rounded-2xl bg-white/[0.05] p-6 text-center sm:p-8"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <p className="font-sans text-[14px] font-medium leading-[1.5] text-[#F7F2F2]">
            These providers excel in their respective countries by offering
            tailored solutions, understanding local dynamics, and delivering{" "}
            <br className="hidden lg:inline" />
            results that meet the unique needs of businesses and individuals in
            the{" "}
            <strong className="font-semibold text-[#FF8A3D]">
              UK, USA, India, and Bangladesh.
            </strong>
          </p>

          <ul className="flex flex-wrap items-center justify-center gap-2">
            {flags.map((flag) => (
              <li
                className="relative h-[58px] w-[100px] overflow-hidden rounded-[4px]"
                key={flag.name}
              >
                <Image
                  alt={`${flag.name} flag`}
                  className="object-cover"
                  fill
                  sizes="100px"
                  src={flag.src}
                />
              </li>
            ))}
          </ul>
        </motion.div>
      </Container>
    </section>
  );
}
