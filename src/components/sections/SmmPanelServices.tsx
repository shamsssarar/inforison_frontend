"use client";

import Image from "next/image";
import { useState } from "react";
import Container from "@/components/ui/Container";

const platforms = [
  { name: "Facebook", icon: "facebook.webp" },
  { name: "Instagram", icon: "instagram.webp" },
  { name: "YouTube", icon: "youtube.webp" },
  { name: "LinkedIn", icon: "linkedin.webp" },
  { name: "X (Twitter)", icon: "x-twitter.webp" },
  { name: "TikTok", icon: "tiktok.webp" },
  { name: "Telegram", icon: "telegram.webp" },
  { name: "Spotify", icon: "spotify.webp" },
  { name: "Sound Cloud", icon: "soundcloud.webp" },
  { name: "Threads", icon: "threads.webp" },
  { name: "Discord", icon: "discord.webp" },
  { name: "Traffic", icon: "flickr.webp" },
  { name: "Shopee", icon: "reddit.webp" },
];

const descriptionFor = (platform: string) =>
  platform === "Facebook"
    ? "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts."
    : `Use our ${platform} SMM panel to extend your reach and drive meaningful conversations. Choose a reputable provider that prioritizes security and follows best practices to keep your account safe.`;

function PlatformIcon({ name, icon }: { name: string; icon: string }) {
  if (name === "Traffic") {
    return (
      <span className="service-tab-icon service-tab-icon-layered">
        <Image alt="" height={24} src="/images/services/flickr.webp" width={24} />
        <Image
          alt=""
          className="service-icon-overlay"
          height={12}
          src="/images/services/globe.webp"
          width={12}
        />
      </span>
    );
  }

  if (name === "Shopee") {
    return (
      <span className="service-tab-icon service-tab-icon-layered">
        <Image alt="" height={24} src="/images/services/reddit.webp" width={24} />
        <Image
          alt=""
          className="service-icon-overlay"
          height={10}
          src="/images/services/shopee.webp"
          width={10}
        />
      </span>
    );
  }

  return (
    <Image
      alt=""
      className="service-tab-icon"
      height={24}
      src={`/images/services/${icon}`}
      width={24}
    />
  );
}

function ServiceIllustration({ activeIcon }: { activeIcon: string }) {
  return (
    <div aria-hidden="true" className="service-illustration">
      <div className="service-orange-shape">
        <Image
          alt=""
          height={306}
          src="/images/services/art-mask.svg"
          width={440}
        />
      </div>
      <div className="service-heart">
        <Image
          alt=""
          height={181}
          src="/images/services/heart.png"
          width={181}
        />
      </div>
      <div className="service-target">
        <Image
          alt=""
          height={297}
          src="/images/services/target.png"
          width={297}
        />
      </div>
      <div className="service-feature-icon">
        <Image
          alt=""
          className="object-contain"
          fill
          sizes="(max-width: 640px) 28vw, 200px"
          src={
            activeIcon === "facebook.webp"
              ? "/images/services/extra-image.webp"
              : `/images/services/${activeIcon}`
          }
        />
      </div>
      <div className="service-woman service-woman-mask">
        <Image
          alt=""
          className="object-contain"
          fill
          sizes="(max-width: 640px) 48vw, 325px"
          src="/images/services/woman.png"
        />
      </div>
      <div className="service-woman">
        <Image
          alt=""
          className="object-contain"
          fill
          sizes="(max-width: 640px) 48vw, 325px"
          src="/images/services/woman.png"
        />
      </div>
      <div className="service-rocket">
        <Image
          alt=""
          className="object-contain"
          fill
          sizes="(max-width: 640px) 32vw, 204px"
          src="/images/services/rocket.png"
        />
      </div>
    </div>
  );
}

export default function SmmPanelServices() {
  const [selectedPlatform, setSelectedPlatform] = useState(platforms[0]);
  const firstRow = platforms.slice(0, 6);
  const secondRow = platforms.slice(6);

  return (
    <section
      aria-labelledby="services-title"
      className="service-section relative w-full overflow-hidden bg-[#050505]"
      id="services"
    >
      <div aria-hidden="true" className="service-backdrop absolute inset-0" />

      <Container className="service-layout relative z-10 flex flex-col">
        <div aria-hidden="true" className="service-divider" />

        <div className="service-content flex flex-col items-center">
          <header className="service-heading flex flex-col items-center">
            <div className="service-heading-intro flex flex-col items-center">
              <div aria-hidden="true" className="service-sparkles">
                <Image
                  alt=""
                  height={10}
                  src="/images/services/sparkle-small.svg"
                  width={10}
                />
                <Image
                  alt=""
                  height={20}
                  src="/images/services/sparkle-medium.svg"
                  width={20}
                />
                <Image
                  alt=""
                  height={30}
                  src="/images/services/sparkle-large.svg"
                  width={30}
                />
                <Image
                  alt=""
                  height={20}
                  src="/images/services/sparkle-medium.svg"
                  width={20}
                />
                <Image
                  alt=""
                  height={10}
                  src="/images/services/sparkle-small.svg"
                  width={10}
                />
              </div>
              <div className="service-tag">
                <span>SMM Panel Services</span>
              </div>
            </div>

            <div className="service-heading-copy flex flex-col items-center text-center">
              <h2 className="font-mono" id="services-title">
                Our Affordable <span>SMM Panel Services</span> for Your Brand
                Success
              </h2>
              <p>
                Our social media marketing panel services cover every major
                platform at prices starting at $0.01. Resellers, creators, and
                businesses use our panel to grow their follower base, increase
                engagement, and drive conversions without overspending on social
                media marketing.
              </p>
            </div>
          </header>

          <div className="service-products flex w-full flex-col">
            <div
              aria-label="Choose a social platform"
              className="service-tabs flex flex-col"
            >
              {[firstRow, secondRow].map((row, rowIndex) => (
                <div className="service-tab-row" key={rowIndex}>
                  {row.map((platform) => {
                    const selected = selectedPlatform.name === platform.name;

                    return (
                      <button
                        aria-pressed={selected}
                        className={`service-tab ${
                          selected ? "service-tab-active" : ""
                        }`}
                        key={platform.name}
                        onClick={() => setSelectedPlatform(platform)}
                        type="button"
                      >
                        <PlatformIcon
                          icon={platform.icon}
                          name={platform.name}
                        />
                        <span>{platform.name}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            <article
              aria-live="polite"
              className="service-feature relative"
              id="service-panel"
            >
              <ServiceIllustration activeIcon={selectedPlatform.icon} />

              <div className="service-copy flex flex-col">
                <div className="service-copy-text flex flex-col">
                  <h3>Best SMM Panel for {selectedPlatform.name}</h3>
                  <p>{descriptionFor(selectedPlatform.name)}</p>
                </div>
                <a className="gradient-button service-action" href="#signup">
                  <span
                    aria-hidden="true"
                    className="button-texture absolute inset-0 rounded-xl"
                  />
                  <span className="relative">
                    {selectedPlatform.name === "Facebook"
                      ? "Our Facebook Service"
                      : `Our ${selectedPlatform.name} Service`}
                  </span>
                  <Image
                    alt=""
                    className="relative"
                    height={16}
                    src="/images/services/arrow-up-right.svg"
                    width={16}
                  />
                </a>
              </div>
            </article>
          </div>

          <a className="gradient-button service-view-more" href="#pricing">
            <span
              aria-hidden="true"
              className="button-texture absolute inset-0 rounded-xl"
            />
            <span className="relative">View More Services &amp; Prices</span>
            <Image
              alt=""
              className="relative"
              height={16}
              src="/images/services/arrow-up-right.svg"
              width={16}
            />
          </a>
        </div>

        <div aria-hidden="true" className="service-divider" />
      </Container>
    </section>
  );
}
