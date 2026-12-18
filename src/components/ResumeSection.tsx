import { Download, Eye, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface ResumeSectionProps {
  onViewResume: () => void;
  onDownloadResume: () => void;
}

export function ResumeSection({ onViewResume, onDownloadResume }: ResumeSectionProps) {
  const activeSkills = portfolioData.skillCategories.filter((c) => c.items.length > 0);

  return (
    <section
      id="resume"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-[#1E3561]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-[#1E3561] dark:bg-[#0F1F3D]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-400">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </div>

              <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Internship &amp; Campus Placement Resume
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {portfolioData.resumeSummary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onViewResume}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-sky-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-sky-500 dark:border-[#1E3561] dark:bg-[#0B1730] dark:text-white dark:hover:border-sky-400 dark:hover:text-sky-300"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>View Resume</span>
                </button>

                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-sky-500 dark:bg-sky-400 dark:text-[#071124] dark:hover:bg-sky-300"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm lg:col-span-5 dark:border-[#1E3561] dark:bg-[#0B1730]">
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Included Highlights
              </h3>
              <dl className="mt-4 space-y-3">
                <div className="border-b border-slate-200 pb-2.5 dark:border-[#1E3561]">
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Education
                  </dt>
                  <dd className="mt-0.5 text-slate-800 dark:text-slate-200">
                    B.E. CSE (2nd Year), PET Engineering College · HSC 69.8% · SSLC 69.2%
                  </dd>
                </div>

                <div className="border-b border-slate-200 pb-2.5 dark:border-[#1E3561]">
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Technical &amp; Web Design Skills
                  </dt>
                  <dd className="mt-0.5 text-slate-800 dark:text-slate-200">
                    {activeSkills
                      .slice(0, 3)
                      .flatMap((c) => c.items.map((i) => i.name))
                      .join(', ')}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Training &amp; Projects
                  </dt>
                  <dd className="mt-0.5 text-slate-800 dark:text-slate-200">
                    Web Design Trainee at IDM Technology · Hackathon Topic: AI Sign Care · 0 Completed Projects
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
