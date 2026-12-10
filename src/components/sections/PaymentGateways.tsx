"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Container from "@/components/ui/Container";

type GatewayCard = {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  rounded?: boolean;
};

const payStationCards: GatewayCard[] = [
  // Row 1 (8)
  { id: "ps-visa", name: "Visa", src: "/icons/gateways/visa.svg", width: 72, height: 40 },
  { id: "ps-mc", name: "Mastercard", src: "/icons/gateways/mastercard.svg", width: 66, height: 40 },
  { id: "ps-amex", name: "American Express", src: "/icons/gateways/amex.svg", width: 107, height: 30 },
  { id: "ps-up", name: "UnionPay", src: "/icons/gateways/unionpay.svg", width: 63, height: 40 },
  { id: "ps-bkash", name: "bKash", src: "/icons/gateways/bkash.svg", width: 90, height: 40 },
  { id: "ps-nagad", name: "Nagad", src: "/icons/gateways/nagad.svg", width: 90, height: 40 },
  { id: "ps-rocket", name: "Rocket", src: "/images/gateways/rocket-6577df.png", width: 66, height: 40 },
  { id: "ps-upay", name: "Upay", src: "/images/payments/upay.png", width: 55, height: 55 },
  // Row 2 (8)
  { id: "ps-ok", name: "OK Wallet", src: "/images/gateways/pay-36.png", width: 76, height: 50 },
  { id: "ps-tap", name: "Tap", src: "/images/gateways/pay-35-3a2d55.png", width: 50, height: 50 },
  { id: "ps-islamic", name: "Islamic Wallet", src: "/images/gateways/pay-30-767793.png", width: 70, height: 50, rounded: true },
  { id: "ps-cellfin", name: "CellFin", src: "/images/gateways/pay-31.png", width: 92, height: 45, rounded: true },
  { id: "ps-mtb", name: "MTB", src: "/images/gateways/pay-32.png", width: 100, height: 25 },
  { id: "ps-city", name: "CityTouch", src: "/images/gateways/city-touch.png", width: 60, height: 60 },
  { id: "ps-dmoney", name: "Dmoney", src: "/images/gateways/pay-33.png", width: 120, height: 25 },
  { id: "ps-meghna", name: "MeghnaPay", src: "/images/gateways/pay-34.png", width: 102, height: 40 },
];

const epsCards: GatewayCard[] = [
  // Row 1 (7)
  { id: "eps-visa", name: "Visa", src: "/icons/gateways/visa.svg", width: 72, height: 40 },
  { id: "eps-mc", name: "Mastercard", src: "/icons/gateways/mastercard.svg", width: 66, height: 40 },
  { id: "eps-amex", name: "American Express", src: "/icons/gateways/amex.svg", width: 107, height: 30 },
  { id: "eps-nexus", name: "DBBL Nexus", src: "/images/gateways/pay-37-220e0b.png", width: 80, height: 40 },
  { id: "eps-up", name: "UnionPay", src: "/icons/gateways/unionpay.svg", width: 63, height: 40 },
  { id: "eps-rocket", name: "Rocket", src: "/images/gateways/rocket-6577df.png", width: 66, height: 40 },
  { id: "eps-ok", name: "OK Wallet", src: "/images/gateways/pay-36.png", width: 76, height: 50 },
  // Row 2 (7)
  { id: "eps-bkash", name: "bKash", src: "/icons/gateways/bkash.svg", width: 90, height: 40 },
  { id: "eps-tap", name: "Tap", src: "/images/gateways/pay-35-3a2d55.png", width: 50, height: 50 },
  { id: "eps-mcash", name: "MCash", src: "/images/gateways/pay-38.png", width: 80, height: 80 },
  { id: "eps-nagad", name: "Nagad", src: "/icons/gateways/nagad.svg", width: 90, height: 40 },
  { id: "eps-meghna", name: "MeghnaPay", src: "/images/gateways/pay-34.png", width: 102, height: 40 },
  { id: "eps-upay", name: "Upay", src: "/images/payments/upay.png", width: 55, height: 55 },
  { id: "eps-cellfin", name: "CellFin", src: "/images/gateways/pay-31.png", width: 92, height: 45, rounded: true },
];

function PaymentLogoTile({ card }: { card: GatewayCard }) {
  return (
    <motion.li
      className="group relative flex h-[100px] items-center justify-center overflow-hidden rounded-xl border border-[#8F542E] bg-black px-3 transition-colors duration-200 hover:border-[#FF8A3D]"
      whileHover={{ y: -3 }}
    >
      <Image
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-[25px] top-0 h-[221px] w-[221px] max-w-none select-none opacity-50 transition-opacity duration-200 group-hover:opacity-75"
        height={221}
        src="/icons/gateways/card-flash.svg"
        width={221}
      />
      <Image
        alt={card.name}
        className={`relative z-10 max-h-[80px] max-w-[85%] object-contain ${
          card.rounded ? "rounded-lg" : ""
        }`}
        height={card.height}
        src={card.src}
        style={{ width: card.width, height: card.height }}
        width={card.width}
      />
    </motion.li>
  );
}

export default function PaymentGateways() {
  return (
    <section
      aria-label="Verified payment gateways"
      className="relative w-full overflow-x-clip bg-[#050505] pb-16 pt-20 sm:pb-24 sm:pt-28 min-[1260px]:py-[110px]"
      id="payment-gateways"
    >
      <Container className="flex flex-col gap-28 sm:gap-36 min-[1260px]:gap-[150px]">
        {/* Pay Station Verified Gateway Box */}
        <motion.div
          className="relative w-full rounded-[20px] border-2 border-[#FF8A3D] bg-black px-5 pb-8 pt-12 sm:p-10"
          initial={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.15 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          {/* Floating "Verified by PayStation" Badge */}
          <div className="absolute -top-[52px] left-5 flex h-[87px] w-[210px] flex-col justify-center rounded-2xl bg-[#050505] px-3.5 py-1.5 sm:-top-[62px] sm:left-[120px]">
            <span className="pl-1.5 font-sans text-[16px] font-bold leading-[1.5] text-[#F7F2F2]">
              Verified by
            </span>
            <Image
              alt="PayStation"
              className="h-[57px] w-[183px] object-contain"
              height={57}
              src="/images/gateways/paystation-logo-16f69b.png"
              width={183}
            />
          </div>

          <ul className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8 lg:gap-y-10">
            {payStationCards.map((card) => (
              <PaymentLogoTile card={card} key={card.id} />
            ))}
          </ul>
        </motion.div>

        {/* EPS Gateway Box */}
        <motion.div
          className="relative w-full rounded-[20px] border-2 border-[#FF8A3D] bg-black px-5 pb-8 pt-14 sm:p-10"
          initial={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.15 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          {/* Floating "Pay With EPS" Badge */}
          <div className="absolute -top-[54px] left-5 flex items-end rounded-2xl bg-[#050505] px-3 sm:-top-[78px] sm:left-[120px] sm:px-0">
            <div className="flex h-[56px] items-center rounded-2xl bg-[#050505] px-3 sm:h-[75px] sm:w-[210px] sm:px-[18px]">
              <span className="whitespace-nowrap font-sans text-[26px] font-bold leading-[1.5] text-[#0D6B4F] sm:text-[40px]">
                Pay With
              </span>
            </div>
            <div className="flex h-[74px] items-center justify-center rounded-2xl bg-[#050505] px-2 sm:h-[108px] sm:w-[200px] sm:px-[11px]">
              <Image
                alt="EPS Easy Payment System"
                className="h-[70px] w-auto object-contain sm:h-[108px] sm:w-[178px]"
                height={108}
                src="/images/gateways/eps-logo-1e7053.png"
                width={178}
              />
            </div>
          </div>

          <ul className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 lg:gap-y-10">
            {epsCards.map((card) => (
              <PaymentLogoTile card={card} key={card.id} />
            ))}
          </ul>
        </motion.div>
      </Container>
    </section>
  );
}
