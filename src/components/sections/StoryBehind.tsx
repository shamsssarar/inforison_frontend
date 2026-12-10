import Image from "next/image";
import Container from "@/components/ui/Container";
import GradientLink from "@/components/ui/GradientLink";
import { SectionTag } from "@/components/ui/SectionIntro";

export default function StoryBehind() {
  return (
    <section
      aria-labelledby="story-title"
      className="relative w-full overflow-hidden bg-black py-16 sm:py-20 min-[1260px]:py-[62px]"
      id="story"
    >
      <Image
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-full w-[1920px] max-w-none -translate-x-1/2 select-none object-cover"
        height={705}
        src="/images/features/story-bg.svg"
        width={1920}
      />

      <Container className="relative z-10 flex flex-col items-center justify-between gap-12 min-[1260px]:flex-row min-[1260px]:gap-16 2xl:gap-[241px]">
        <div className="flex w-full max-w-[520px] flex-col gap-8">
          <div className="flex flex-col gap-2">
            <SectionTag align="start" label="SMM Panel Services Provider" />
            <div className="flex flex-col gap-4">
              <h2
                className="font-mono text-[24px] font-medium capitalize leading-[1.4] tracking-[-0.04em] text-[#F7F2F2] sm:text-[28px]"
                id="story-title"
              >
                The Story Behind{" "}
                <span className="text-[#FF8A3D]">Inforisen</span>
              </h2>
              <div className="flex flex-col gap-2 font-sans text-[14px] font-medium leading-[1.5] text-[#D2D2D2]">
                <p>
                  Inforisen started in 2020 after our founder experienced
                  overpriced panels, frequent scams, slow delivery, and poor
                  refunds firsthand. So we built what the market was missing.
                </p>
                <p>
                  Today, a team of 10 runs the platform 24/7, delivering 2.4M+
                  orders across 20+ countries, including the USA, UK, India,
                  Thailand, Philippines, and Nigeria. We never ask for your
                  password or bank details. Our Trade License is publicly
                  listed, and every transaction runs through verified payment
                  gateways.
                </p>
                <p>
                  We exist because resellers, creators, and businesses deserve
                  a panel they can actually trust.
                </p>
              </div>
            </div>
          </div>
          <GradientLink
            className="self-start"
            href="#signup"
            leftIcon="/icons/lock.svg"
          >
            Sign Up for Free
          </GradientLink>
        </div>

        <Image
          alt="Our services ensure your content receives the attention it merits."
          className="h-auto w-full max-w-[639px] shrink-0 min-[1260px]:w-[min(639px,44vw)]"
          height={580}
          src="/images/features/story-art.svg"
          width={639}
        />
      </Container>
    </section>
  );
}
