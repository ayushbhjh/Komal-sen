import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ExpertiseSection } from "@/components/sections/expertise-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ThoughtLeadershipSection } from "@/components/sections/thought-leadership-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { VenturesSection } from "@/components/sections/ventures-section";
import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { PremiumCursor } from "@/components/ui/premium-cursor";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <PremiumCursor />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <VenturesSection />
      <ExpertiseSection />
      <ThoughtLeadershipSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
