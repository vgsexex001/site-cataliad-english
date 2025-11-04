import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { HowItWorks } from "@/components/HowItWorks";
import { Services } from "@/components/Services";
import { Cases } from "@/components/Cases";
import { Differentials } from "@/components/Differentials";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustBar />
      <HowItWorks />
      <Services />
      <Cases />
      <Differentials />
      <Testimonials />
      <Faq />
      <FinalCta />
      <Footer />
    </div>
  );
};

export default Index;
