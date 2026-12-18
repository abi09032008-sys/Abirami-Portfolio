import { getTechnologiesLearnedCount, portfolioData } from '../data/portfolioData';

export function AboutSection() {
  const techCount = getTechnologiesLearnedCount();

  const stats = [
    {
      value: portfolioData.about.projectsCompletedCount,
      label: 'Projects Completed',
      context: 'Currently practicing web design fundamentals',
    },
    {
      value: portfolioData.about.certificationsEarnedCount,
      label: 'Certifications Earned',
      context: 'Web Design Boot Camp currently in progress',
    },
    {
      value: techCount,
      label: 'Technologies Learned',
      context: 'Languages, frontend basics, tools, and AI utilities',
    },
  ];

  return (
    <section
      id="about"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-[#1E3561]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-400">
              About Me
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Building a strong foundation in Computer Science and Web Development
            </h2>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {portfolioData.about.intro}
            </p>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {portfolioData.about.objective}
            </p>
          </div>
        </div>

        {/* Three Key Metric Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-6 transition-colors dark:border-[#1E3561] dark:bg-[#0F1F3D]"
            >
              <div className="font-mono text-3xl font-bold tracking-tight text-sky-700 tabular-nums sm:text-4xl dark:text-sky-400">
                {stat.value}
              </div>
              <h3 className="mt-2 text-base font-semibold text-slate-900 dark:text-white">
                {stat.label}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {stat.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
