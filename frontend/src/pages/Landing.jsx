import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import BenefitsRibbon from "@/components/BenefitsRibbon";
import DetailedBenefits from "@/components/DetailedBenefits";
import Ingredients from "@/components/Ingredients";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import EmailSignup from "@/components/EmailSignup";
import Footer from "@/components/Footer";

export default function Landing() {
  return (
    <main data-testid="landing-page" className="bg-[#F6F1EA] text-[#1B1B1B] font-body">
      <Nav />
      <Hero />
      <BenefitsRibbon />
      <DetailedBenefits />
      <Ingredients />
      <Testimonials />
      <Faq />
      <EmailSignup />
      <Footer />
    </main>
  );
}
