import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { DataStoriesSection } from '../components/DataStoriesSection';
import { EducationSection } from '../components/EducationSection';
import { CertificationsSection } from '../components/CertificationsSection';
import { ResumeSection } from '../components/ResumeSection';
import { ContactSection } from '../components/ContactSection';
import { PlaceholderNotice } from '../components/PlaceholderNoticeModal';

interface HomePageProps {
  onPlaceholderClick: (notice: PlaceholderNotice) => void;
}

export function HomePage({ onPlaceholderClick }: HomePageProps) {
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) {
      const target = document.getElementById(state.scrollTo);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    }
  }, [location.state]);

  return (
    <main>
      <Hero onPlaceholderClick={onPlaceholderClick} />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection onPlaceholderClick={onPlaceholderClick} />
      <DataStoriesSection />
      <EducationSection />
      <CertificationsSection />
      <ResumeSection />
      <ContactSection onPlaceholderClick={onPlaceholderClick} />
    </main>
  );
}
