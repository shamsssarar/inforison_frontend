import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Poetsen_One } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
});

const poetsenOne = Poetsen_One({
  variable: "--font-poetsen-one",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Inforisen | SMM Panel",
  description:
    "Discover affordable social media marketing services with Inforisen.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${poetsenOne.variable} h-full bg-[#050505] antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050505] font-sans">{children}</body>
    </html>
  );
}
