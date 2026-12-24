import { useState } from 'react';
import { Phone, ArrowRight, UtensilsCrossed } from 'lucide-react';
import { BUSINESS, COPY, type Language } from '../data/content';

interface HeroProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

const HERO_IMAGE = '/src/assets/images/satvik_hero_thali_1798047966695.jpg';

export function Hero({ lang, onLanguageChange }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="bg-cream border-b border-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 sm:pt-10 sm:pb-12 lg:pt-12 lg:pb-14">
        {/* Inline language switcher & quiet location line */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-sand/80">
          <p className="text-xs sm:text-sm font-medium text-tulsi-700">
            {COPY.hero.kicker[lang]}
          </p>

          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center p-0.5 bg-white border border-sand rounded-md"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('hi')}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'hi'
                  ? 'bg-tulsi-700 text-white'
                  : 'text-ink-muted hover:text-ink'
              }`}
              aria-pressed={lang === 'hi'}
            >
              हिन्दी
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-tulsi-700 text-white'
                  : 'text-ink-muted hover:text-ink'
              }`}
              aria-pressed={lang === 'en'}
            >
              English
            </button>
          </div>
        </div>

        {/* Main Hero Split */}
        <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Text column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <h1 className="font-display font-bold text-ink tracking-tight leading-[1.15] text-[clamp(2.25rem,4.4vw,3.5rem)]">
              {COPY.hero.heading[lang]}
            </h1>

            <p className="mt-4 font-display text-lg sm:text-xl lg:text-2xl font-medium text-saffron-600 leading-snug">
              “{COPY.hero.tagline[lang]}”
            </p>

            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed max-w-lg">
              {COPY.hero.subtitle[lang]}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a
                href="#tiffin-booking"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-saffron-500 hover:bg-saffron-600 rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <span>{COPY.hero.primaryCta[lang]}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#catering-booking"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-tulsi-700 bg-white border border-tulsi-600 hover:bg-tulsi-50 rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <span>{COPY.hero.secondaryCta[lang]}</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
              <a
                href={`tel:${BUSINESS.phoneE164}`}
                className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-saffron-600 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-tulsi-600 shrink-0" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <span aria-hidden="true">·</span>
              <span>
                {lang === 'hi' ? 'लंच एवं डिनर टिफिन सेवा' : 'Daily Lunch & Dinner Tiffins'}
              </span>
            </div>
          </div>

          {/* Media column */}
          <div className="lg:col-span-7 relative">
            <div className="relative w-full h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden border border-sand bg-cream-deep">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt={
                    lang === 'hi'
                      ? 'श्रीजी सात्विक रसोई की शुद्ध शाकाहारी संपूर्ण सात्विक थाली — बिना प्याज-लहसुन'
                      : 'Complete pure vegetarian Satvik thali with dal tadka, matar paneer, seasonal sabzi, chapati, steamed rice, salad and kheer'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-cream to-saffron-100">
                  <UtensilsCrossed className="w-12 h-12 text-saffron-600 mb-3" aria-hidden="true" />
                  <p className="font-display text-xl font-semibold text-ink">
                    {COPY.hero.heading[lang]}
                  </p>
                  <p className="text-sm text-ink-muted mt-1">{COPY.hero.tagline[lang]}</p>
                </div>
              )}

              {/* Subtle bottom scrim caption for accessibility */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4 sm:p-5">
                <p className="text-xs sm:text-sm font-medium text-white">
                  {lang === 'hi'
                    ? 'शुद्ध देसी घी · दाल तड़का · मटर पनीर · मौसमी सब्ज़ी · ताज़ी रोटी · खीर'
                    : 'Pure Desi Ghee · Dal Tadka · Matar Paneer · Seasonal Sabzi · Chapati · Kheer'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip */}
        <div className="mt-8 lg:mt-10 pt-6 border-t border-sand grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4">
          {COPY.hero.facts.map((fact, idx) => (
            <div key={idx} className="min-w-0">
              <p className="text-xs font-medium text-ink-soft">{fact.label[lang]}</p>
              <p
                className={`mt-1 text-sm sm:text-base font-semibold text-ink ${
                  idx === 3 ? 'tabular-nums' : ''
                }`}
              >
                {idx === 3 ? (
                  <a
                    href={`tel:${BUSINESS.phoneE164}`}
                    className="hover:text-saffron-600 transition-colors"
                  >
                    {fact.value[lang]}
                  </a>
                ) : (
                  fact.value[lang]
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
