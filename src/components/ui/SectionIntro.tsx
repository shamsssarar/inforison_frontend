import Image from "next/image";
import type { ReactNode } from "react";

const sparkles = [
  { src: "/icons/sparkle-5.svg", size: 10 },
  { src: "/icons/sparkle-3.svg", size: 20 },
  { src: "/icons/sparkle-1.svg", size: 30 },
  { src: "/icons/sparkle-2.svg", size: 20 },
  { src: "/icons/sparkle-4.svg", size: 10 },
];

type SectionTagProps = {
  label: string;
  align?: "center" | "start";
};

/** Sparkle row + bordered tag pill used above every section heading. */
export function SectionTag({ label, align = "center" }: SectionTagProps) {
  return (
    <div
      className={`flex flex-col gap-2 ${align === "center" ? "items-center" : "items-start"}`}
    >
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
          {label}
        </span>
      </div>
    </div>
  );
}

type SectionHeadingProps = {
  label: string;
  title: ReactNode;
  description?: ReactNode;
  titleId?: string;
};

/** Centered tag + 28px mono heading + body copy block. */
export default function SectionIntro({
  label,
  title,
  description,
  titleId,
}: SectionHeadingProps) {
  return (
    <header className="flex w-full max-w-[885px] flex-col items-center gap-2 text-center">
      <SectionTag label={label} />
      <div className="flex w-full flex-col items-center gap-4">
        <h2
          className="font-mono text-[22px] font-medium leading-[1.4] tracking-[-0.04em] text-[#F7F2F2] sm:text-[26px] lg:text-[28px]"
          id={titleId}
        >
          {title}
        </h2>
        {description ? (
          <p className="max-w-[800px] font-sans text-[14px] font-medium leading-[1.5] text-[#D2D2D2]">
            {description}
          </p>
        ) : null}
      </div>
    </header>
  );
}
