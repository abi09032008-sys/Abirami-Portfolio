import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface FooterProps {
  linkedinUrl: string;
  githubUrl: string;
  onOpenCustomize: () => void;
}

export function Footer({ linkedinUrl, githubUrl, onOpenCustomize }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print border-t border-slate-200 bg-white py-10 dark:border-[#1E3561] dark:bg-[#050D1C]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
              {portfolioData.profile.shortName} ({portfolioData.profile.logoName})
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {portfolioData.profile.degree} · {portfolioData.profile.department} · {portfolioData.profile.college}
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-300"
          >
            {portfolioData.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-sky-700 dark:hover:text-sky-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {linkedinUrl ? (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-[#1E3561] dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenCustomize}
                aria-label="Configure LinkedIn Link"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-[#1E3561] dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                <Linkedin className="h-4 w-4" />
              </button>
            )}

            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-[#1E3561] dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                <Github className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenCustomize}
                aria-label="Configure GitHub Link"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-[#1E3561] dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
                <Github className="h-4 w-4" />
              </button>
            )}

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-[#1E3561] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-[#1E3561] dark:text-slate-400">
          © {new Date().getFullYear()} {portfolioData.profile.shortName} ({portfolioData.profile.logoName}). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
