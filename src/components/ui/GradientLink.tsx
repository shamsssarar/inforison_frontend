"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type GradientLinkProps = {
  href: string;
  children: string;
  leftIcon?: string;
  rightIcon?: string;
  className?: string;
};

/** Orange textured CTA button from the Figma design system. */
export default function GradientLink({
  href,
  children,
  leftIcon,
  rightIcon,
  className = "",
}: GradientLinkProps) {
  return (
    <motion.a
      className={`gradient-button relative inline-flex h-14 max-w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-white px-7 py-3 font-sans text-[16px] font-semibold leading-[1.5] text-[#F7F2F2] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#F7F2F2] ${className}`}
      href={href}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
    >
      <span
        aria-hidden="true"
        className="button-texture absolute inset-0 rounded-xl"
      />
      {leftIcon ? (
        <Image
          alt=""
          className="relative z-10 h-4 w-4 shrink-0"
          height={16}
          src={leftIcon}
          width={16}
        />
      ) : null}
      <span className="relative z-10">{children}</span>
      {rightIcon ? (
        <Image
          alt=""
          className="relative z-10 h-4 w-4 shrink-0"
          height={16}
          src={rightIcon}
          width={16}
        />
      ) : null}
    </motion.a>
  );
}
