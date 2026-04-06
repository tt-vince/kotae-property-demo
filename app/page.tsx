import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import PropertiesSection from "@/components/PropertiesSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pb-20 md:pb-0">
        <HeroSection />
        <HowItWorks />
        <PropertiesSection />
        <FAQSection />
        <CTASection />
        <Footer />
      </main>
      <BottomNav />
    </>
  );
}
