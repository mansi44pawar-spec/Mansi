import { ArrowUpRight, Check } from 'lucide-react';
import { COPY, type Language } from '../data/content';

interface ServicesAndAboutProps {
  lang: Language;
}

export function ServicesAndAbout({ lang }: ServicesAndAboutProps) {
  return (
    <>
      {/* About Section */}
      <section id="about" className="bg-white border-b border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-tulsi-700 tracking-wide">
                {COPY.about.eyebrow[lang]}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-ink leading-tight">
                {COPY.about.heading[lang]}
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                {COPY.about.body[lang]}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-ink-soft">
                <span>{lang === 'hi' ? 'सात्विक टिफिन सर्विस वृंदावन' : 'Satvik Tiffin Service in Vrindavan'}</span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'hi' ? 'शुद्ध शाकाहारी भोजन' : 'Pure Veg Tiffin in Vrindavan'}</span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'hi' ? 'रुक्मिणी विहार सेवा' : 'Tiffin Service Rukmini Vihar'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-cream border-b border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-saffron-600 tracking-wide">
              {COPY.services.eyebrow[lang]}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-ink leading-tight">
              {COPY.services.heading[lang]}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* A. Daily Satvik Tiffin Service */}
            <article className="bg-white border border-sand rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-lg font-semibold text-saffron-600 tabular-nums">
                    {COPY.services.tiffin.num}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink">
                    {COPY.services.tiffin.title[lang]}
                  </h3>
                </div>
                <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                  {COPY.services.tiffin.summary[lang]}
                </p>

                <ul className="mt-6 space-y-3 border-t border-cream-deep pt-5">
                  {COPY.services.tiffin.points[lang].map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-ink">
                      <Check
                        className="w-4 h-4 text-tulsi-600 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-cream-deep">
                <a
                  href="#tiffin-booking"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-saffron-500 hover:bg-saffron-600 rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>{COPY.services.tiffin.cta[lang]}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* B. Satvik Catering Services */}
            <article className="bg-white border border-sand rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-lg font-semibold text-tulsi-600 tabular-nums">
                    {COPY.services.catering.num}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink">
                    {COPY.services.catering.title[lang]}
                  </h3>
                </div>
                <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                  {COPY.services.catering.summary[lang]}
                </p>

                <ul className="mt-6 space-y-3 border-t border-cream-deep pt-5">
                  {COPY.services.catering.points[lang].map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-ink">
                      <Check
                        className="w-4 h-4 text-saffron-500 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-cream-deep">
                <a
                  href="#catering-booking"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-tulsi-700 bg-tulsi-50 border border-tulsi-600 hover:bg-tulsi-100 rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>{COPY.services.catering.cta[lang]}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
