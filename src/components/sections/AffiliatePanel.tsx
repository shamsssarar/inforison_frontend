import Image from "next/image";
import Container from "@/components/ui/Container";
import GradientLink from "@/components/ui/GradientLink";
import { SectionTag } from "@/components/ui/SectionIntro";

export default function AffiliatePanel() {
  return (
    <section
      aria-labelledby="affiliate-title"
      className="relative w-full overflow-hidden bg-black py-16 sm:py-20 min-[1260px]:flex min-[1260px]:min-h-[674px] min-[1260px]:items-center"
      id="affiliate"
    >
      <Image
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[-3%] top-[-472px] max-w-none select-none"
        height={1124}
        src="/images/features/affiliate-bg.svg"
        width={1874}
      />

      <Container className="relative z-10 flex flex-col items-center gap-12 min-[1260px]:flex-row min-[1260px]:justify-between">
        <div className="flex w-full max-w-[520px] flex-col gap-8">
          <div className="flex flex-col gap-2">
            <SectionTag align="start" label="Affiliate & Child Panel" />
            <div className="flex flex-col gap-4">
              <h2
                className="font-mono text-[24px] font-medium capitalize leading-[1.4] tracking-[-0.04em] text-[#FF8A3D] sm:text-[28px]"
                id="affiliate-title"
              >
                <span className="text-white">Want to Earn Money with</span>{" "}
                Affiliate
                <br className="hidden sm:inline" /> &amp; Child Panel in
                Bangladesh?
              </h2>
              <div className="flex flex-col gap-2 font-sans text-[14px] font-medium leading-[1.5] text-[#D2D2D2]">
                <p>
                  If you&apos;re interested in partnering with us and starting
                  to earn through our Affiliate or Child Panel program, this is
                  the perfect opportunity for you. We provide high profit
                  margins, a private child panel setup, and a super easy
                  earning system — even if you have no technical skills.
                </p>
                <p>Contact Us Now &amp; Start Earning Instantly (Limited Offer).</p>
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

        {/* Hero composition, laid out on Figma's 557 x 586 canvas */}
        <div
          aria-hidden="true"
          className="relative w-full max-w-[557px] shrink-0 min-[1260px]:w-[min(557px,40vw)]"
          style={{ aspectRatio: "557 / 586" }}
        >
          <div
            className="absolute rounded-[40px] shadow-[0_8px_32px_rgb(255_107_0/50%)]"
            style={{
              left: "11.85%",
              top: "13.82%",
              width: "75.22%",
              aspectRatio: "1",
              background:
                "linear-gradient(90deg, #D87F16 0%, #FF6B00 50%, #82330C 100%)",
            }}
          />
          <Image
            alt=""
            className="absolute object-cover"
            height={500}
            src="/images/features/affiliate-character.png"
            style={{ left: "19.57%", top: 0, width: "59.78%", height: "85.32%" }}
            width={333}
          />
          <Image
            alt=""
            className="absolute object-cover"
            height={264}
            src="/images/features/affiliate-panel-icon.png"
            style={{ left: "-2.87%", top: "51.88%", width: "47.4%", height: "45.05%" }}
            width={264}
          />
          <Image
            alt=""
            className="absolute object-cover"
            height={223}
            src="/images/features/affiliate-network-icon.png"
            style={{ left: "56.38%", top: "4.61%", width: "40.04%", height: "38.05%" }}
            width={223}
          />
        </div>
      </Container>
    </section>
  );
}
