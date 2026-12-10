import Image from "next/image";
import Container from "@/components/ui/Container";

const statistics = [
  {
    icon: "/images/icons/counter-active-users.svg",
    iconHeight: 35.3679,
    iconLeft: 2.87,
    iconTop: 9.37,
    iconWidth: 57.6023,
    iconFrameWidth: 62,
    label: "Total active users",
    value: "13,485",
  },
  {
    icon: "/images/icons/counter-support.svg",
    iconHeight: 50,
    iconLeft: 0,
    iconTop: 0,
    iconWidth: 50,
    iconFrameWidth: 50,
    label: "Total Services",
    value: "4,298",
  },
  {
    icon: "/images/icons/counter-users.svg",
    iconHeight: 35.3679,
    iconLeft: 5.21,
    iconTop: 9.37,
    iconWidth: 44.7921,
    iconFrameWidth: 50,
    label: "Total Users",
    value: "13,590",
  },
  {
    icon: "/images/icons/counter-orders.svg",
    iconHeight: 49.9999,
    iconLeft: 10.72,
    iconTop: 0,
    iconWidth: 39.2828,
    iconFrameWidth: 50,
    label: "Total Orders",
    value: "13,90,199",
  },
  {
    icon: "/images/icons/counter-completed-orders.svg",
    iconHeight: 45.3187,
    iconLeft: 4.69,
    iconTop: 4.68,
    iconWidth: 45.2888,
    iconFrameWidth: 50,
    label: "Total completed orders",
    value: "11,09,869",
  },
  {
    icon: "/images/icons/counter-ticket.svg",
    iconHeight: 41.6473,
    iconLeft: 2.08,
    iconTop: 8.37,
    iconWidth: 47.917,
    iconFrameWidth: 50,
    label: "Total Ticket",
    value: "10,561",
  },
];

export default function Counter() {
  return (
    <section
      aria-label="Platform statistics"
      className="counter-section relative flex w-full flex-col justify-end overflow-x-hidden overflow-y-hidden bg-[#050505]"
      id="statistics"
    >
      <div aria-hidden="true" className="counter-background absolute inset-0">
        <Image
          alt=""
          className="absolute left-[-8.3%] top-[-8.16%] max-w-none"
          height={781.84}
          src="/images/backgrounds/counter-glow.svg"
          width={2239.21}
        />
      </div>

      <Container className="counter-content relative z-10 flex flex-col items-center">
        <ul className="counter-grid w-full">
          {statistics.map((statistic) => (
            <li
              className="counter-card relative h-[186px] min-w-0"
              key={statistic.label}
            >
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-7 h-[50px] -translate-x-1/2"
                style={{ width: statistic.iconFrameWidth }}
              >
                <Image
                  alt=""
                  className="absolute max-w-none"
                  height={statistic.iconHeight}
                  src={statistic.icon}
                  style={{
                    left: `${statistic.iconLeft}%`,
                    top: `${statistic.iconTop}%`,
                  }}
                  width={statistic.iconWidth}
                />
              </div>

              <div className="absolute inset-x-0 top-[100px] flex flex-col items-center gap-1 text-center">
                <span
                  className={`whitespace-nowrap font-sans text-[14px] font-medium leading-[18px] text-[#D2D2D2] ${
                    statistic.label === "Total active users" ||
                    statistic.label === "Total completed orders"
                      ? "capitalize"
                      : ""
                  }`}
                >
                  {statistic.label}
                </span>
                <span className="font-sans text-[28px] font-semibold leading-9 text-[#FF8A3D]">
                  {statistic.value}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <a
          className="gradient-button relative mt-[60px] flex h-14 w-[280px] items-center justify-center gap-2 overflow-hidden rounded-xl border border-white px-6 py-3 text-[16px] font-semibold leading-6 text-[#F7F2F2]"
          href="#services"
        >
          <span aria-hidden="true" className="button-texture absolute inset-0" />
          <span className="relative flex items-center gap-2">
            Starting Prices
            <Image
              alt=""
              height={16}
              src="/images/icons/arrow-up-right.svg"
              width={16}
            />
          </span>
        </a>
      </Container>
    </section>
  );
}
