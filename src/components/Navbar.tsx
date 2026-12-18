import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const sectionIds = portfolioData.navLinks.map((l) => l.href.replace('#', ''));
    const handleScroll = () => {
      const scrollY = window.scrollY + 120;
      let current = '#home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = `#${id}`;
        }
      }
      setActiveHash(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 w-full border-b border-slate-200/80 bg-slate-50/90 backdrop-blur-md dark:border-[#1E3561] dark:bg-[#071124]/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-slate-900 transition-colors hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 dark:text-white dark:hover:text-sky-400"
        >
          {portfolioData.profile.logoName}
        </a>

        {/* Zone 2: Six clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {portfolioData.navLinks.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 ${
                  isActive
                    ? 'text-sky-700 underline decoration-sky-600/70 decoration-2 underline-offset-8 dark:text-sky-400 dark:decoration-sky-400/80'
                    : 'text-slate-600 hover:text-slate-900 hover:underline hover:decoration-slate-300 hover:underline-offset-8 dark:text-slate-300 dark:hover:text-white dark:hover:decoration-slate-600'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden whitespace-nowrap shrink-0 rounded-lg bg-sky-700 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:bg-sky-400 dark:text-[#071124] dark:hover:bg-sky-300 sm:inline-flex"
          >
            Contact Me
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-sky-500 dark:border-[#1E3561] dark:text-slate-200 dark:hover:bg-[#0F1F3D] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white px-4 py-4 dark:border-[#1E3561] dark:bg-[#0B1730] md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {portfolioData.navLinks.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-[#13264A]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={handleNavClick}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-sky-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-800 dark:bg-sky-400 dark:text-[#071124] dark:hover:bg-sky-300 sm:hidden"
            >
              Contact Me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
