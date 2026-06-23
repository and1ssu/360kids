import Hero from "@/components/sections/Hero";
import PainSolution from "@/components/sections/PainSolution";
import Benefits from "@/components/sections/Benefits";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import Guarantee from "@/components/sections/Guarantee";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";
import StickyCTA from "@/components/StickyCTA";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Hero />
      <PainSolution />
      <Benefits />
      <HowItWorks />
      <Testimonials />
      <Guarantee />
      <FinalCTA />
      <Footer />
      <StickyCTA />
    </main>
  );
}
