import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS, COPY, type Language } from '../data/content';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Header({ lang, onLanguageChange }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#about', label: COPY.nav.about[lang] },
    { href: '#services', label: COPY.nav.services[lang] },
    { href: '#gallery', label: COPY.nav.gallery[lang] },
    { href: '#catering-booking', label: COPY.nav.catering[lang] },
    { href: '#contact', label: COPY.nav.contact[lang] },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-ink hover:text-saffron-600 transition-colors whitespace-nowrap shrink-0"
          aria-label={BUSINESS.nameEn}
        >
          <BrandMark className="w-6 h-6 text-saffron-500 shrink-0" />
          <span className="font-display text-base sm:text-lg font-semibold tracking-tight whitespace-nowrap shrink-0">
            {lang === 'hi' ? BUSINESS.nameHi : BUSINESS.nameEn}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-ink-muted"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-saffron-600 transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-saffron-500"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#tiffin-booking"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-saffron-500 hover:bg-saffron-600 rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            {COPY.nav.orderCta[lang]}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-ink hover:text-saffron-600 hover:bg-cream rounded-md transition-colors shrink-0"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-white border-t border-sand px-4 pt-3 pb-5 shadow-md"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-cream-deep">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="py-3 text-base font-medium text-ink hover:text-saffron-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-sand flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-ink-soft">
                {lang === 'hi' ? 'भाषा चुनें' : 'Language'}
              </span>
              <div className="inline-flex items-center p-1 bg-cream rounded-md border border-sand">
                <button
                  type="button"
                  onClick={() => {
                    onLanguageChange('hi');
                    closeMenu();
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 ${
                    lang === 'hi'
                      ? 'bg-tulsi-700 text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  हिन्दी
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onLanguageChange('en');
                    closeMenu();
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 ${
                    lang === 'en'
                      ? 'bg-tulsi-700 text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <a
              href="#tiffin-booking"
              onClick={closeMenu}
              className="inline-flex items-center justify-center w-full py-3 px-4 text-sm font-semibold text-white bg-saffron-500 hover:bg-saffron-600 rounded-md transition-colors"
            >
              {COPY.nav.orderCta[lang]}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
