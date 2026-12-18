import { portfolioData } from '../data/portfolioData';
import { SkillIcon } from './SkillIcon';

export function SkillsSection() {
  // Automatically hide categories that have no learned items yet
  const visibleCategories = portfolioData.skillCategories.filter(
    (category) => category.items.length > 0
  );

  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-[#1E3561]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-400">
            Technical Skills
          </p>
          <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Core languages, web fundamentals, and tools
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Organized by technologies currently learned and applied in coursework and web design training.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 dark:border-[#1E3561] dark:bg-[#0F1F3D]"
            >
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {category.title}
              </h3>

              <ul className="mt-4 divide-y divide-slate-100 dark:divide-[#1E3561]">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-3 py-2.5 first:pt-1 last:pb-0"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sky-700 dark:bg-[#0B1730] dark:text-sky-400">
                      <SkillIcon iconKey={item.iconKey} className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                      {item.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
