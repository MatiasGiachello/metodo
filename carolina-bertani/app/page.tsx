import { About } from "@/components/About";
import { ContactCTA } from "@/components/ContactCTA";
import { FAQ } from "@/components/FAQ";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { PainPoints } from "@/components/PainPoints";
import { Services } from "@/components/Services";
import { StatsBar } from "@/components/StatsBar";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <PainPoints />
      <Services />
      <HowItWorks />
      <About />
      <Testimonials />
      <FAQ />
      <ContactCTA />
    </>
  );
}
