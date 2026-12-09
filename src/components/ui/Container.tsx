import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1280px] 2xl:max-w-[1400px] px-6 sm:px-8 lg:px-12 2xl:px-0 ${className}`}
    >
      {children}
    </div>
  );
}
