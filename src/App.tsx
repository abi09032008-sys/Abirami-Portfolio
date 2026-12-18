import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationExperienceSection } from './components/EducationExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProfileSettingsModal } from './components/ProfileSettingsModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { portfolioData } from './data/portfolioData';
import { downloadResumePdf } from './utils/resumePdf';

const STORAGE_THEME_KEY = 'abirami_portfolio_theme';
const STORAGE_PROFILE_KEY = 'abirami_portfolio_profile_prefs';

interface SavedProfilePrefs {
  avatarUrl: string;
  linkedinUrl: string;
  githubUrl: string;
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access restrictions
    }
    return 'dark';
  });

  const [profilePrefs, setProfilePrefs] = useState<SavedProfilePrefs>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PROFILE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedProfilePrefs>;
        return {
          avatarUrl: parsed.avatarUrl || portfolioData.profile.defaultAvatar,
          linkedinUrl: parsed.linkedinUrl || portfolioData.profile.defaultLinkedInUrl,
          githubUrl: parsed.githubUrl || portfolioData.profile.defaultGitHubUrl,
        };
      }
    } catch {
      // Ignore storage access restrictions
    }
    return {
      avatarUrl: portfolioData.profile.defaultAvatar,
      linkedinUrl: portfolioData.profile.defaultLinkedInUrl,
      githubUrl: portfolioData.profile.defaultGitHubUrl,
    };
  });

  const [resumeOpen, setResumeOpen] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // Ignore storage access restrictions
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSaveProfile = (next: SavedProfilePrefs) => {
    setProfilePrefs(next);
    try {
      localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleDownloadResume = () => {
    downloadResumePdf({
      linkedin: profilePrefs.linkedinUrl,
      github: profilePrefs.githubUrl,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#071124] dark:text-slate-50">
      <Navbar />

      <main className="no-print">
        <HeroSection
          avatarUrl={profilePrefs.avatarUrl}
          linkedinUrl={profilePrefs.linkedinUrl}
          githubUrl={profilePrefs.githubUrl}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onDownloadResume={handleDownloadResume}
          onOpenCustomize={() => setCustomizeOpen(true)}
        />

        <AboutSection />

        <SkillsSection />

        <ProjectsSection />

        <EducationExperienceSection />

        <ResumeSection
          onViewResume={() => setResumeOpen(true)}
          onDownloadResume={handleDownloadResume}
        />

        <ContactSection
          linkedinUrl={profilePrefs.linkedinUrl}
          githubUrl={profilePrefs.githubUrl}
          onOpenCustomize={() => setCustomizeOpen(true)}
        />
      </main>

      <Footer
        linkedinUrl={profilePrefs.linkedinUrl}
        githubUrl={profilePrefs.githubUrl}
        onOpenCustomize={() => setCustomizeOpen(true)}
      />

      <ResumeModal
        open={resumeOpen}
        linkedinUrl={profilePrefs.linkedinUrl}
        githubUrl={profilePrefs.githubUrl}
        onClose={() => setResumeOpen(false)}
        onDownloadPdf={handleDownloadResume}
      />

      <ProfileSettingsModal
        open={customizeOpen}
        avatarUrl={profilePrefs.avatarUrl}
        linkedinUrl={profilePrefs.linkedinUrl}
        githubUrl={profilePrefs.githubUrl}
        onClose={() => setCustomizeOpen(false)}
        onSave={handleSaveProfile}
      />
    </div>
  );
}
