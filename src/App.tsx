import { HeroSection } from './components/HeroSection';
import { ScreenshotRowsSection } from './components/ScreenshotRowsSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';

export function App() {
  return (
    <main className="w-full min-h-screen bg-[#0A0A0A] text-[#D7E2EA] overflow-x-clip">
      <HeroSection />
      <ScreenshotRowsSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}

export default App;
