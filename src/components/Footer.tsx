import { BUSINESS, COPY, buildWhatsAppUrl, type Language } from '../data/content';
import { BrandMark } from './BrandMark';

interface FooterProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Footer({ lang, onLanguageChange }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(
    lang === 'hi'
      ? 'नमस्ते श्रीजी सात्विक रसोई, मुझे सात्विक भोजन की जानकारी चाहिए।'
      : 'Namaste Shreeji Satvik Rasoi, I would like information about your Satvik meals.'
  );

  const mapsHref = BUSINESS.googleBusinessProfileUrl.trim() || '#maps';

  const footerLinks = [
    { href: '#home', label: COPY.footer.links.home[lang] },
    { href: '#about', label: COPY.footer.links.about[lang] },
    { href: '#tiffin-booking', label: COPY.footer.links.tiffin[lang] },
    { href: '#catering-booking', label: COPY.footer.links.catering[lang] },
    { href: '#gallery', label: COPY.footer.links.gallery[lang] },
    { href: '#contact', label: COPY.footer.links.contact[lang] },
    {
      href: mapsHref,
      label: COPY.footer.links.maps[lang],
      external: Boolean(BUSINESS.googleBusinessProfileUrl.trim()),
    },
    { href: whatsappUrl, label: COPY.footer.links.whatsapp[lang], external: true },
  ];

  return (
    <footer className="bg-tulsi-900 text-cream pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Brand & Tagline */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-white hover:text-saffron-100 transition-colors"
            >
              <BrandMark className="w-7 h-7 text-saffron-100 shrink-0" />
              <span className="font-display text-xl font-semibold">
                {lang === 'hi' ? BUSINESS.nameHi : BUSINESS.nameEn}
              </span>
            </a>

            <p className="mt-4 font-display text-base sm:text-lg text-saffron-100 leading-relaxed max-w-md">
              “{COPY.footer.tagline[lang]}”
            </p>

            <p className="mt-3 text-xs sm:text-sm text-cream/75 leading-relaxed max-w-md">
              {COPY.footer.seoLine[lang]}
            </p>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-cream/60 mb-3">
              {lang === 'hi' ? 'त्वरित लिंक' : 'Quick Links'}
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="text-cream/85 hover:text-saffron-100 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct contact + language toggle */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div>
              <p className="text-xs font-semibold text-cream/60 mb-1.5">
                {lang === 'hi' ? 'कॉल / WhatsApp' : 'Call / WhatsApp'}
              </p>
              <a
                href={`tel:${BUSINESS.phoneE164}`}
                className="text-base font-semibold text-white hover:text-saffron-100 transition-colors tabular-nums"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>

            <div className="inline-flex w-fit items-center p-0.5 bg-white/10 rounded-md border border-white/15">
              <button
                type="button"
                onClick={() => onLanguageChange('hi')}
                className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  lang === 'hi' ? 'bg-white text-tulsi-900' : 'text-cream/80 hover:text-white'
                }`}
              >
                हिन्दी
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  lang === 'en' ? 'bg-white text-tulsi-900' : 'text-cream/80 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-cream/65">
          <p>
            © {new Date().getFullYear()} {BUSINESS.nameEn} · {BUSINESS.addressEn}
          </p>
          <p>
            {lang === 'hi' ? '100% शुद्ध शाकाहारी · बिना प्याज-लहसुन' : '100% Pure Vegetarian · No Onion, No Garlic'}
          </p>
        </div>
      </div>
    </footer>
  );
}
