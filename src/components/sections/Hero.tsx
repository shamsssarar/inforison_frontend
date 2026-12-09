import Image from "next/image";
import Container from "@/components/ui/Container";

const socialLinks = [
  { alt: "Facebook", left: "25.21%", src: "/images/social/facebook.png" },
  { alt: "Instagram", left: "36.16%", src: "/images/social/instagram.png" },
  { alt: "LinkedIn", left: "46.99%", src: "/images/social/linkedin.png" },
  { alt: "Spotify", left: "57.95%", src: "/images/social/spotify.png" },
  { alt: "Telegram", left: "69.04%", src: "/images/social/telegram.png" },
  { alt: "TikTok", left: "79.86%", src: "/images/social/tiktok.png" },
];

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="hero-section relative w-full overflow-x-hidden overflow-y-hidden bg-[#050505]"
      id="home"
    >
      <div aria-hidden="true" className="hero-backdrop absolute inset-0" />

      <div className="hero-container relative">
        <Container className="hero-row flex items-center">
          <div className="hero-copy flex shrink-0 flex-col gap-12">
            <div className="flex w-full flex-col gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex w-fit items-center rounded-lg border border-[#8F542E] bg-[#231F20] px-4 py-[6px]">
                  <p className="font-sans text-center text-[12px] font-semibold leading-normal tracking-[1.8px] text-[#FF8A3D]">
                    World&apos;s #1 SMM PANEL
                  </p>
                </div>

                <h1
                  className="hero-heading font-display text-[48px] leading-[1.2] text-[#F7F2F2] max-[600px]:text-[36px]"
                  id="hero-title"
                >
                  World&apos;s Best and
                  <br />
                  <span className="text-[#FF8A3D]">Cheapest SMM Panel</span>
                  <br />
                  <span>Services Provider</span>
                </h1>
              </div>
              <div className="hero-description flex flex-col gap-2 font-sans text-[16px] font-medium leading-[1.6] text-[#D2D2D2]">
                <p>
                  4,562+ services across 12 platforms. 2.4M+ orders delivered.
                  Starting at $0.01/1K. Orders begin in 1 minute.
                </p>
                <p>Special Offer: Deposit $100 and get a 5% Bonus instantly.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 max-[520px]:w-full max-[520px]:flex-col">
              <a
                className="gradient-button relative flex h-14 w-[206px] items-center justify-center gap-2 overflow-hidden rounded-xl border border-white px-6 py-3 text-[16px] font-semibold leading-6 text-[#F7F2F2] max-[520px]:w-full"
                href="#signup"
              >
                <span aria-hidden="true" className="button-texture absolute inset-0" />
                <span className="relative flex items-center gap-2">
                  <Image
                    alt=""
                    className="h-4 w-4"
                    height={16}
                    src="/images/icons/lock.svg"
                    width={16}
                  />
                  Sign In
                </span>
              </a>
              <a
                className="relative flex h-14 w-[200px] items-center justify-center overflow-hidden rounded-xl border border-[#FDF5A6] px-6 py-3 text-[16px] font-semibold leading-6 text-[#F7F2F2] max-[520px]:w-full"
                href="#signup"
              >
                <span aria-hidden="true" className="button-texture absolute inset-0" />
                <span className="relative">Create An Account</span>
              </a>
            </div>
          </div>

          <div aria-hidden="true" className="hero-art relative shrink-0 overflow-hidden">
            <div className="absolute left-0 top-[52.92%] z-[2] aspect-[287.5/184.82] w-[39.38%] rotate-[-13.88deg]">
              <Image
                alt=""
                className="object-contain"
                fill
                sizes="(max-width: 1100px) 40vw, 288px"
                src="/images/hero/hero1.png"
              />
            </div>

            <div className="absolute left-[24.93%] top-0 z-[3] aspect-[2/3] w-[69.86%]">
              <Image
                alt=""
                className="object-contain"
                fill
                priority
                sizes="(max-width: 1100px) 70vw, 510px"
                src="/images/hero/hero.png"
              />
            </div>

            <div className="absolute left-[40%] top-[27.98%] z-[4] aspect-square w-[68.9%]">
              <Image
                alt=""
                className="object-contain"
                fill
                priority
                sizes="(max-width: 1100px) 70vw, 503px"
                src="/images/hero/hero2.png"
              />
            </div>

            <div className="absolute left-[20.82%] top-[83.02%] z-[5] h-[16.98%] w-[74.25%] rounded-[20px] bg-white/[0.04]" />

            {socialLinks.map(({ alt, left, src }) => (
              <div
                className="absolute top-[86.2%] z-[6] aspect-square w-[10.96%]"
                key={alt}
                style={{ left }}
              >
                <Image
                  alt=""
                  className="object-contain"
                  fill
                  sizes="(max-width: 1100px) 11vw, 80px"
                  src={src}
                />
              </div>
            ))}

            <div className="absolute left-[37.53%] top-[76.66%] z-[7] flex w-[43.7%] items-center justify-center rounded-[20px] bg-white/[0.04] px-7 py-5">
              <span className="font-brand text-[28px] font-bold leading-none tracking-[0.56px] text-[#F7F2F2]">
                Inforisen
              </span>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
