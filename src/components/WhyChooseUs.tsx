import { COPY, type Language } from '../data/content';

interface WhyChooseUsProps {
  lang: Language;
}

export function WhyChooseUs({ lang }: WhyChooseUsProps) {
  return (
    <section id="why-us" className="bg-tulsi-800 text-cream border-b border-tulsi-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-saffron-100 tracking-wide">
            {COPY.whyUs.eyebrow[lang]}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-white leading-tight">
            {COPY.whyUs.heading[lang]}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 border-t border-white/15 pt-8">
          {COPY.whyUs.reasons.map((item, index) => (
            <div
              key={index}
              className={`pb-6 border-b border-white/10 ${
                index === 6 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <span className="font-display text-sm font-semibold text-saffron-100 tabular-nums">
                {String(index + 1).padStart(2, '0')}.
              </span>
              <h3 className="mt-1.5 font-display text-lg sm:text-xl font-semibold text-white">
                {item.title[lang]}
              </h3>
              <p className="mt-2 text-sm text-cream/85 leading-relaxed">
                {item.desc[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
