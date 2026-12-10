import Image from "next/image";
import Container from "@/components/ui/Container";

const socialLinks = [
  {
    name: "Facebook",
    href: "#contact",
    src: "/images/footer/social-facebook-6a1548.png",
  },
  {
    name: "Instagram",
    href: "#contact",
    src: "/images/footer/social-instagram-a9691a.png",
  },
  {
    name: "LinkedIn",
    href: "#contact",
    src: "/images/footer/social-linkedin-a9691a.png",
  },
  {
    name: "X (Twitter)",
    href: "#contact",
    src: "/images/footer/social-x-a9691a.png",
  },
  {
    name: "TikTok",
    href: "#contact",
    src: "/images/footer/social-tiktok-a9691a.png",
  },
  {
    name: "Telegram",
    href: "#contact",
    src: "/images/footer/social-telegram-a9691a.png",
  },
];

const linkColumns = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "#home" },
      { label: "Services", href: "#services" },
      { label: "Sign Up", href: "#signup" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "API", href: "#features" },
      { label: "Payment Method", href: "#payment-methods" },
      { label: "Blog", href: "#blog" },
      { label: "Tutorial Video", href: "#how-it-works" },
    ],
  },
  {
    title: "Our Services",
    links: [
      { label: "Facebook SMM Panel", href: "#services" },
      { label: "Youtube SMM Channel", href: "#services" },
      { label: "TikTok SMM Channel", href: "#services" },
      { label: "X(Twitter) SMM Channel", href: "#services" },
      { label: "Telegram SMM Channel", href: "#services" },
      { label: "Spotify SMM Channel", href: "#services" },
    ],
  },
  {
    title: "Service Area",
    links: [
      { label: "SMM Panel BD", href: "#countries" },
      { label: "SMM Panel UK", href: "#countries" },
      { label: "SMM Panel India", href: "#countries" },
      { label: "SMM Panel Indonesia", href: "#countries" },
      { label: "SMM Panel Thailand", href: "#countries" },
      { label: "SMM Panel Pakistan", href: "#countries" },
    ],
  },
];

const glassStrips = Array.from({ length: 6 });

export default function Footer() {
  return (
    <footer
      className="relative w-full overflow-hidden bg-[#050505] pt-20 sm:pt-24 min-[1260px]:pt-[120px]"
      id="contact"
    >
      {/* Full-bleed composite flare backdrop matching Figma #1:12370 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          alt=""
          className="object-cover object-top"
          fill
          sizes="100vw"
          src="/images/footer/footer-flare.png"
        />
      </div>

      {/* Main Footer Content */}
      <Container className="relative z-10 flex flex-col gap-12">
        {/* Top Row: Brand + Social Links */}
        <div className="footer-top-divider flex flex-col items-start justify-between gap-8 pb-6 lg:flex-row lg:items-center">
          <div className="flex max-w-[480px] flex-col gap-4">
            <a aria-label="Inforisen home" className="w-fit" href="#home">
              <Image
                alt="Inforisen"
                className="h-auto w-[220px] sm:w-[275px]"
                height={53}
                src="/icons/inforisen-logo.svg"
                width={280}
              />
            </a>
            <p className="font-sans text-[14px] font-normal leading-[1.5] text-[#D2D2D2]">
              We are the World&apos;s best and cheapest wholesale SMM Panel
              services provider. All of our panels are cost-effective and
              genuine, with no bots or fake content.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-sans text-[18px] font-normal leading-6 text-[#FF8A3D]">
              Follow Us On Social Media
            </h2>
            <ul className="flex flex-wrap items-center gap-2">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    aria-label={social.name}
                    className="footer-social-btn relative flex h-10 w-10 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8A3D]"
                    href={social.href}
                  >
                    <Image
                      alt=""
                      className="h-5 w-5 object-contain"
                      height={20}
                      src={social.src}
                      width={20}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Middle Row: Address/Email + 4 Link Columns */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:flex lg:flex-row lg:justify-between lg:gap-8">
          {/* Address & Email */}
          <div className="flex w-full flex-col gap-5 sm:col-span-2 lg:max-w-[254px]">
            <div className="flex flex-col gap-3">
              <h3 className="font-sans text-[18px] font-semibold leading-[1.5] text-[#FF8A3D]">
                Address
              </h3>
              <p className="font-sans text-[16px] font-normal leading-[1.5] text-[#D2D2D2]">
                Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="font-sans text-[18px] font-semibold leading-[1.5] text-[#FF8A3D]">
                Email
              </h3>
              <a
                className="w-fit font-sans text-[16px] font-normal leading-[1.5] text-[#D2D2D2] transition-colors hover:text-[#FF8A3D]"
                href="mailto:info@dummy.com"
              >
                info@dummy.com
              </a>
            </div>
          </div>

          {linkColumns.map((column) => (
            <div className="flex flex-col gap-6" key={column.title}>
              <h3 className="font-sans text-[18px] font-semibold leading-[1.5] text-[#FF8A3D]">
                {column.title}
              </h3>
              <ul className="flex flex-col gap-[14px]">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      className="font-sans text-[16px] font-normal leading-[1.5] text-[#D2D2D2] transition-colors hover:text-[#FF8A3D]"
                      href={link.href}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright Row */}
        <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
          <p className="font-sans text-[14px] font-normal leading-[1.5] text-[#F7F2F2]">
            © Copyright 2026 inforisen | Owned and Operated by IT ORM | Trade
            License (TRAD/CHTG/001212/2025)
          </p>
          <div className="flex shrink-0 items-center gap-5">
            <a
              className="font-sans text-[14px] font-normal leading-[1.5] text-[#F7F2F2] transition-colors hover:text-[#FF8A3D]"
              href="#privacy"
            >
              Privacy Policy
            </a>
            <a
              className="font-sans text-[14px] font-normal leading-[1.5] text-[#F7F2F2] transition-colors hover:text-[#FF8A3D]"
              href="#terms"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </Container>

      {/* Bottom Giant Glowing Watermark + 6 Frosted Glass Strips */}
      <div
        aria-hidden="true"
        className="relative z-10 mt-16 h-[170px] w-full overflow-hidden sm:mt-24 sm:h-[260px] min-[1260px]:mt-[120px] min-[1260px]:h-[364px]"
      >
        <div className="flex w-full justify-center px-4">
          <Image
            alt=""
            className="h-auto w-[min(1095px,92vw)] max-w-none select-none"
            height={207}
            src="/icons/inforisen-watermark.svg"
            width={1111}
          />
        </div>

        {/* 6 Horizontal Frosted Glass Louvers */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col">
          {glassStrips.map((_, index) => (
            <div
              className="h-[18px] w-full bg-white/[0.04] shadow-[inset_0_4px_4px_rgb(255_255_255/16%)] backdrop-blur-[6px] sm:h-[28px] min-[1260px]:h-[40px]"
              key={index}
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
