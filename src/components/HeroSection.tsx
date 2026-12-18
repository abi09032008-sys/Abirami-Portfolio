import {
  ArrowRight,
  Camera,
  Download,
  Github,
  Linkedin,
  Moon,
  Settings2,
  Sun,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

interface HeroSectionProps {
  avatarUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onDownloadResume: () => void;
  onOpenCustomize: () => void;
}

export function HeroSection({
  avatarUrl,
  linkedinUrl,
  githubUrl,
  theme,
  onToggleTheme,
  onDownloadResume,
  onOpenCustomize,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative border-b border-slate-200/80 py-14 sm:py-20 lg:py-24 dark:border-[#1E3561]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Introduction & Actions */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-700 dark:text-sky-400">
              <span>{portfolioData.profile.degree}</span>
              <span aria-hidden="true">·</span>
              <span>{portfolioData.profile.department}</span>
              <span aria-hidden="true">·</span>
              <span>
                {portfolioData.profile.college}, {portfolioData.profile.location}
              </span>
            </div>

            <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] dark:text-white">
              {portfolioData.profile.headline}
            </h1>

            <p className="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-slate-700 sm:text-xl dark:text-slate-200">
              {portfolioData.profile.shortIntro}
            </p>

            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {portfolioData.profile.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-sky-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:bg-sky-400 dark:text-[#071124] dark:hover:bg-sky-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-sky-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-[#1E3561] dark:bg-[#0F1F3D] dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Social Links & Appearance Switch */}
            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-slate-200 pt-6 dark:border-[#1E3561]">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Connect
                </span>
                {linkedinUrl ? (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-sky-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-sky-500 dark:border-[#1E3561] dark:bg-[#0F1F3D] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenCustomize}
                    aria-label="Add LinkedIn Profile URL"
                    title="Add your LinkedIn URL"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:border-sky-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-sky-500 dark:border-[#1E3561] dark:bg-[#0F1F3D] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </button>
                )}

                {githubUrl ? (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-sky-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-sky-500 dark:border-[#1E3561] dark:bg-[#0F1F3D] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenCustomize}
                    aria-label="Add GitHub Profile URL"
                    title="Add your GitHub URL"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:border-sky-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-sky-500 dark:border-[#1E3561] dark:bg-[#0F1F3D] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </button>
                )}
              </div>

              <div className="h-5 w-px bg-slate-200 dark:bg-[#1E3561]" aria-hidden="true" />

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-sky-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-sky-500 dark:border-[#1E3561] dark:bg-[#0F1F3D] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-4 w-4 text-sky-400" aria-hidden="true" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-sky-700" aria-hidden="true" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Profile Portrait Placeholder with Upload Support */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="mx-auto w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-[#1E3561] dark:bg-[#0F1F3D]">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-[#0B1730]">
                {!imgError && avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt="Portrait of ABIRAMI.M, Computer Science and Engineering student"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 to-sky-50 p-6 text-center dark:from-[#0B1730] dark:to-[#13264A]">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-sky-600/30 bg-sky-50 text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300">
                      <User className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {portfolioData.profile.logoName}
                      </p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        Student Profile Photo Placeholder
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-[#1E3561]">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {portfolioData.profile.logoName}
                  </p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {portfolioData.profile.currentYear} · {portfolioData.profile.location}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenCustomize}
                  className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-sky-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-sky-500 dark:border-[#1E3561] dark:bg-[#0B1730] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                >
                  <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Update Photo</span>
                  <Settings2 className="h-3 w-3 opacity-60" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
