import Image from "next/image";
import Container from "@/components/ui/Container";

const stars = [
  { left: 996, size: 14, src: "/images/decorations/star-14.svg", top: 25 },
  { left: 127, size: 21, src: "/images/decorations/star-21.svg", top: 328 },
  { left: 495, size: 56, src: "/images/decorations/star-56.svg", top: 300 },
  { left: 738.9375, size: 28, src: "/images/decorations/star-28.svg", top: 189 },
  { left: 249.0891, size: 15.82, src: "/images/decorations/star-16.svg", top: 98.0891 },
  { left: 1133, size: 28, src: "/images/decorations/star-28.svg", top: 272 },
  { left: 1427.8408, size: 14, src: "/images/decorations/star-14.svg", top: 173 },
  { left: 1780, size: 14, src: "/images/decorations/star-14.svg", top: 106 },
];

export default function GlobalGrowth() {
  return (
    <section
      aria-label="#1 Global Growth Platform"
      className="global-growth-section relative w-full overflow-x-hidden overflow-y-hidden bg-[#050505]"
      id="about"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[395px]"
      >
        {stars.map(({ left, size, src, top }, index) => (
          <Image
            alt=""
            className="absolute opacity-50"
            height={size}
            key={`${src}-${index}`}
            src={src}
            style={{
              left: `${(left / 1920) * 100}%`,
              top,
            }}
            width={size}
          />
        ))}
      </div>

      <Container className="growth-content relative z-10 flex items-center justify-center">
        <div className="growth-column flex shrink-0 flex-col items-start gap-4">
          <div className="flex h-7 items-center rounded-lg border border-[#8F542E] bg-[#231F20] px-4">
            <p className="font-sans text-center text-[12px] font-semibold leading-normal tracking-[1.8px] text-[#FF8A3D]">
              Global Leader in SMM
            </p>
          </div>

          <div className="flex w-full flex-col gap-2">
            <h2 className="growth-heading whitespace-nowrap font-mono text-[36px] font-semibold leading-[47.96px] tracking-[-1.44px] text-[#FF8A3D] max-[600px]:whitespace-normal max-[600px]:text-[clamp(16px,5.35vw,22px)]">
              #1 Global Growth Platform
              <span className="text-transparent">™</span>
            </h2>
            <p className="growth-subheading font-mono text-[32px] font-medium leading-[1.4] tracking-[-1.28px] text-[#F7F2F2] max-[600px]:text-[24px]">
              Join us&nbsp;today, and let&apos;s take
              <br />
              your social media expertise
              <br />
              to the next level!
            </p>
          </div>
        </div>

        <div className="growth-column flex shrink-0 flex-col items-start gap-6">
          <div className="w-full font-sans text-[16px] font-medium leading-6 text-[#D2D2D2]">
            <p>
              We started as a wholesale SMM panel built for resellers. We grew
              into a platform trusted by creators, agencies, and brands across
              20+ countries,
            </p>
            <p>
              with one dashboard, fast delivery, and pricing that actually
              leaves room for profit.
            </p>
          </div>

          <a
            className="gradient-button relative flex h-14 w-[176px] items-center justify-center gap-2 overflow-hidden rounded-xl border border-white px-7 py-3 text-[16px] font-semibold leading-6 text-[#F7F2F2]"
            href="#contact"
          >
            <span aria-hidden="true" className="button-texture absolute inset-0" />
            <span className="relative flex items-center gap-2">
              Get In Touch
              <Image
                alt=""
                height={16}
                src="/images/icons/arrow-up-right.svg"
                width={16}
              />
            </span>
          </a>
        </div>
      </Container>
    </section>
  );
}
