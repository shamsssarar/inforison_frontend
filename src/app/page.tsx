import Navbar from "@/components/layout/Navbar";
import Counter from "@/components/sections/Counter";
import GlobalGrowth from "@/components/sections/GlobalGrowth";
import Hero from "@/components/sections/Hero";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] font-sans">
      <Navbar />
      <Hero />
      <GlobalGrowth />
      <Counter />
    </main>
  );
}
