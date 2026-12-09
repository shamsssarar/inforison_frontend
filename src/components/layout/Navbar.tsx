"use client";

import Image from "next/image";
import { useState } from "react";
import Container from "@/components/ui/Container";

const navigationLinks = [
  ["Home", "#home"],
  ["Service", "#services"],
  ["API", "#api"],
  ["About Us", "#about"],
  ["Contact Us", "#contact"],
  ["Blog", "#blog"],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-30 h-[88px] bg-white/[0.04]">
      <Container className="flex h-full items-center justify-between">
        <a className="font-brand text-[24px] font-extrabold leading-[1.2] text-white" href="#home">
          Inforisen
        </a>

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-9 text-[14px] leading-[1.5] text-[#F7F2F2] max-[800px]:hidden"
        >
          {navigationLinks.map(([label, href]) => (
            <a className="whitespace-nowrap transition-colors hover:text-[#FF8A3D]" href={href} key={label}>
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a
            className="flex items-center gap-[6px] whitespace-nowrap text-[14px] font-semibold leading-[1.5] text-[#F7F2F2] transition-colors hover:text-[#FF8A3D] max-[359px]:hidden"
            href="#signup"
          >
            <Image
              alt=""
              className="h-4 w-4"
              height={16}
              src="/images/icons/lock.svg"
              width={16}
            />
            Sign Up
          </a>

          <div
            aria-label="Theme selector"
            className="relative h-8 w-[62px] overflow-hidden rounded-full bg-[#F7F2F2] max-[359px]:hidden"
          >
            <Image
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              height={32}
              src="/images/icons/toggle-background.png"
              width={62}
            />
            <Image
              alt=""
              className="absolute right-[2px] top-[2px] h-7 w-7"
              height={28}
              src="/images/icons/toggle-knob.png"
              width={28}
            />
          </div>

          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="hidden h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-lg border border-white/20 text-white max-[800px]:flex"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            type="button"
          >
            <span className="h-px w-5 bg-current" />
            <span className="h-px w-5 bg-current" />
            <span className="h-px w-5 bg-current" />
          </button>
        </div>
      </Container>

      {menuOpen && (
        <Container className="absolute inset-x-0 top-[76px]">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-4 rounded-xl border border-white/10 bg-[#171414] p-5 text-sm text-[#F7F2F2] shadow-xl min-[801px]:hidden"
          >
            {navigationLinks.map(([label, href]) => (
              <a
                href={href}
                key={label}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
        </Container>
      )}
    </header>
  );
}
