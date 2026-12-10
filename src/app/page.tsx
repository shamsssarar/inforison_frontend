import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Counter from "@/components/sections/Counter";
import GlobalGrowth from "@/components/sections/GlobalGrowth";
import Hero from "@/components/sections/Hero";
import AffiliatePanel from "@/components/sections/AffiliatePanel";
import ClientFeedback from "@/components/sections/ClientFeedback";
import CountriesSection from "@/components/sections/CountriesSection";
import FaqSection from "@/components/sections/FaqSection";
import KeyFeatures from "@/components/sections/KeyFeatures";
import OurBlogs from "@/components/sections/OurBlogs";
import PaymentGateways from "@/components/sections/PaymentGateways";
import KeyPower from "@/components/sections/KeyPower";
import StoryBehind from "@/components/sections/StoryBehind";
import WhoCanBenefit from "@/components/sections/WhoCanBenefit";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import HowToUsePanel from "@/components/sections/HowToUsePanel";
import PaymentMethods from "@/components/sections/PaymentMethods";
import SmmPanelServices from "@/components/sections/SmmPanelServices";
import Preloader from "@/components/ui/Preloader";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] font-sans">
      <Preloader />
      <Navbar />
      <Hero />
      <GlobalGrowth />
      <Counter />
      <SmmPanelServices />
      <HowToUsePanel />
      <PaymentMethods />
      <KeyFeatures />
      <StoryBehind />
      <KeyPower />
      <WhoCanBenefit />
      <AffiliatePanel />
      <WhyChooseUs />
      <KeyFeatures
        id="key-features-bottom"
        titleId="key-features-bottom-title"
      />
      <ClientFeedback />
      <CountriesSection />
      <FaqSection />
      <OurBlogs />
      <PaymentGateways />
      <Footer />
    </main>
  );
}
