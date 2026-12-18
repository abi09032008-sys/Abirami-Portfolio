import { ArrowUpRight, FolderCode, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function ProjectsSection() {
  const hasProjects = portfolioData.projects.length > 0;
  const hasHackathons = portfolioData.hackathons.length > 0;

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-[#1E3561]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-400">
              Projects &amp; Hackathons
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Practical development progress and hackathon focus
            </h2>
          </div>

          <div className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
            Completed Projects: {portfolioData.about.projectsCompletedCount}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Projects Status / Grid */}
          <div className="lg:col-span-7">
            {hasProjects ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {portfolioData.projects.map((project) => (
                  <article
                    key={project.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-[#1E3561] dark:bg-[#0F1F3D]"
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.summary}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      {project.technologies.join(' · ')}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-[#1E3561] dark:bg-[#0F1F3D]">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-sky-700 dark:bg-[#0B1730] dark:text-sky-400">
                    <FolderCode className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                    Projects In Progress During Training
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Currently completing hands-on web page design exercises using HTML, CSS, and JavaScript as a Web Design Trainee at IDM Technology.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-[#1E3561]">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Open to fresher internships &amp; guided project opportunities
                  </span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-sky-700 transition-colors hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
                  >
                    <span>Offer Internship</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Hackathons Card */}
          {hasHackathons && (
            <div className="lg:col-span-5">
              {portfolioData.hackathons.map((hackathon) => (
                <div
                  key={hackathon.id}
                  className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-[#1E3561] dark:bg-[#0F1F3D]"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-sky-700 dark:bg-[#0B1730] dark:text-sky-400">
                      <Sparkles className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-4 text-xs font-medium text-sky-700 dark:text-sky-400">
                      {hackathon.category}
                    </p>
                    <h3 className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {hackathon.topic}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      Hackathon topic submission focused on applying Computer Science fundamentals to accessible technology concepts.
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-200 pt-5 text-xs text-slate-500 dark:border-[#1E3561] dark:text-slate-400">
                    B.E. Computer Science &amp; Engineering · PET Engineering College
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
