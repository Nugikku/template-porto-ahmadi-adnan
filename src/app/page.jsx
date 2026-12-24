import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { DocumentationSection } from '@/components/sections/DocumentationSection';
import { EducationSection } from '@/components/sections/EducationSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f6f4f0] text-[#171412]">
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <DocumentationSection />
        <EducationSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
