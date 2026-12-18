import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function EducationExperienceSection() {
  return (
    <>
      {/* Education Timeline Section */}
      <section
        id="education"
        className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-[#1E3561]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-400">
              Education
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Academic qualification timeline
            </h2>
          </div>

          {/* Clean Vertical Timeline */}
          <div className="relative mt-10 pl-7 sm:pl-9">
            <div
              className="absolute top-2 bottom-2 left-2.5 w-px bg-slate-200 sm:left-3.5 dark:bg-[#1E3561]"
              aria-hidden="true"
            />

            <div className="space-y-8">
              {portfolioData.education.map((edu) => (
                <div key={edu.id} className="relative">
                  <div
                    className="absolute top-6 -left-7 flex h-5 w-5 items-center justify-center rounded-full border border-sky-600 bg-white text-sky-700 sm:-left-9 dark:border-sky-400 dark:bg-[#071124] dark:text-sky-400"
                    aria-hidden="true"
                  >
                    <GraduationCap className="h-3 w-3" />
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-[#1E3561] dark:bg-[#0F1F3D]">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-medium text-sky-700 dark:text-sky-400">
                        {edu.level}
                      </span>
                      <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                        {[edu.currentYear, edu.durationOrYear].filter(Boolean).join(' · ')}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                      {edu.degreeOrBoard}
                      {edu.department ? ` — ${edu.department}` : ''}
                    </h3>

                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {edu.institution}
                      {edu.location ? `, ${edu.location}` : ''}
                    </p>

                    <div className="mt-4 border-t border-slate-100 pt-3 text-sm font-medium text-slate-700 tabular-nums dark:border-[#1E3561] dark:text-slate-200">
                      {edu.scoreLabel}: <span className="text-sky-700 dark:text-sky-400">{edu.scoreValue}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Internships, Experience & Training Section */}
      <section
        id="experience"
        className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-[#1E3561]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Ongoing Internship */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-400">
                Internships &amp; Experience
              </p>
              <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Current industry training
              </h2>

              <div className="mt-8 space-y-6">
                {portfolioData.internships.map((intern) => (
                  <div
                    key={intern.id}
                    className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-[#1E3561] dark:bg-[#0F1F3D]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sky-700 dark:bg-[#0B1730] dark:text-sky-400">
                          <Briefcase className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                            {intern.role}
                          </h3>
                          <p className="text-sm font-medium text-sky-700 dark:text-sky-400">
                            {intern.organization}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {intern.duration}
                      </span>
                    </div>

                    <div className="mt-5 space-y-4 border-t border-slate-100 pt-5 text-sm dark:border-[#1E3561]">
                      <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white">
                          Technologies Used
                        </h4>
                        <p className="mt-1 text-slate-600 dark:text-slate-300">
                          {intern.technologies.join(' · ')}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white">
                          Responsibilities
                        </h4>
                        <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">
                          {intern.responsibilities}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white">
                          Key Learning &amp; Outcomes
                        </h4>
                        <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">
                          {intern.outcomes}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications & Training Progress */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-400">
                Certifications &amp; Training
              </p>
              <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Skill development programs
              </h2>

              <div className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-[#1E3561] dark:border-[#1E3561] dark:bg-[#0F1F3D]">
                {portfolioData.certificationsAndTraining.map((item) => (
                  <div key={item.id} className="flex items-start gap-3.5 p-5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sky-700 dark:bg-[#0B1730] dark:text-sky-400">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {item.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
