import { Download, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  linkedinUrl: string;
  githubUrl: string;
  onClose: () => void;
  onDownloadPdf: () => void;
}

export function ResumeModal({
  open,
  linkedinUrl,
  githubUrl,
  onClose,
  onDownloadPdf,
}: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const activeSkills = portfolioData.skillCategories.filter((c) => c.items.length > 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs print:static print:block print:bg-transparent print:p-0"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl print:max-h-none print:max-w-none print:overflow-visible print:rounded-none print:border-none print:shadow-none dark:border-[#1E3561] dark:bg-[#0B1730]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar */}
        <div className="no-print flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-3.5 dark:border-[#1E3561]">
          <h2
            id="resume-modal-title"
            className="text-sm font-semibold text-slate-900 dark:text-white"
          >
            Resume Preview — {portfolioData.profile.logoName}
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-sky-600 hover:text-sky-700 dark:border-[#1E3561] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              type="button"
              onClick={onDownloadPdf}
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-sky-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-sky-800 dark:bg-sky-400 dark:text-[#071124] dark:hover:bg-sky-300"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#13264A] dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Sheet */}
        <div className="overflow-y-auto bg-slate-100 p-4 sm:p-6 dark:bg-[#071124]">
          <div className="print-only-sheet mx-auto max-w-2xl rounded-lg border border-slate-200 bg-white p-6 text-slate-900 shadow-sm sm:p-9">
            <header className="border-b border-slate-900 pb-4">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                {portfolioData.profile.logoName}
              </h1>
              <p className="mt-1 text-sm font-medium text-sky-700">
                Second-Year B.E. Computer Science &amp; Engineering Student · Aspiring Web Developer
              </p>
              <p className="mt-1 text-xs text-slate-600">
                {portfolioData.profile.college}, {portfolioData.profile.location}
                {linkedinUrl ? ` · LinkedIn: ${linkedinUrl}` : ''}
                {githubUrl ? ` · GitHub: ${githubUrl}` : ''}
              </p>
            </header>

            <div className="mt-5 space-y-5 text-sm">
              <section>
                <h3 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-sky-700 uppercase">
                  Professional Summary
                </h3>
                <p className="mt-2 leading-relaxed text-slate-700">
                  {portfolioData.resumeSummary}
                </p>
              </section>

              <section>
                <h3 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-sky-700 uppercase">
                  Education
                </h3>
                <div className="mt-2 space-y-2.5">
                  {portfolioData.education.map((edu) => (
                    <div key={edu.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-semibold text-slate-900">
                          {edu.degreeOrBoard}
                          {edu.department ? ` — ${edu.department}` : ''}
                        </span>
                        <span className="text-xs text-slate-500 tabular-nums">
                          {[edu.currentYear, edu.durationOrYear].filter(Boolean).join(' · ')}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 tabular-nums">
                        {edu.institution}
                        {edu.location ? `, ${edu.location}` : ''} · {edu.scoreLabel}: {edu.scoreValue}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-sky-700 uppercase">
                  Technical &amp; Web Design Skills
                </h3>
                <div className="mt-2 space-y-1.5 text-xs text-slate-700">
                  {activeSkills.map((cat) => (
                    <p key={cat.id}>
                      <span className="font-semibold text-slate-900">{cat.title}: </span>
                      {cat.items.map((i) => i.name).join(', ')}
                    </p>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-sky-700 uppercase">
                  Internship &amp; Training
                </h3>
                {portfolioData.internships.map((intern) => (
                  <div key={intern.id} className="mt-2 text-xs text-slate-700">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900">
                        {intern.role} — {intern.organization}
                      </span>
                      <span className="text-slate-500">{intern.duration}</span>
                    </div>
                    <p className="mt-1 text-sky-700">
                      Technologies: {intern.technologies.join(', ')}
                    </p>
                    <p className="mt-1 leading-relaxed">{intern.responsibilities}</p>
                    <p className="mt-1 leading-relaxed">{intern.outcomes}</p>
                  </div>
                ))}
              </section>

              <section>
                <h3 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-sky-700 uppercase">
                  Training, Hackathons &amp; Projects
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-700">
                  {portfolioData.certificationsAndTraining.map((item) => (
                    <li key={item.id}>
                      {item.title} ({item.status})
                    </li>
                  ))}
                  {portfolioData.hackathons.map((hk) => (
                    <li key={hk.id}>
                      {hk.category}: {hk.topic}
                    </li>
                  ))}
                  <li>
                    Projects Completed: {portfolioData.about.projectsCompletedCount} (Practicing web design projects during ongoing training)
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
