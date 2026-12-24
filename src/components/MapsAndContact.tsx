import { useState } from 'react';
import { MapPin, Phone, MessageCircle, Copy, Check, ExternalLink } from 'lucide-react';
import { BUSINESS, COPY, buildWhatsAppUrl, type Language } from '../data/content';

interface MapsAndContactProps {
  lang: Language;
}

export function MapsAndContact({ lang }: MapsAndContactProps) {
  const [showMapsNotice, setShowMapsNotice] = useState(false);
  const [copied, setCopied] = useState(false);

  const hasOfficialMapsUrl = Boolean(BUSINESS.googleBusinessProfileUrl.trim());
  const fullAddress = lang === 'hi' ? BUSINESS.addressHi : BUSINESS.addressEn;

  const locationWhatsAppUrl = buildWhatsAppUrl(
    lang === 'hi'
      ? 'नमस्ते श्रीजी सात्विक रसोई, कृपया रुक्मिणी विहार, वृंदावन की लाइव लोकेशन साझा करें।'
      : 'Namaste Shreeji Satvik Rasoi, please share your live Google Maps location in Rukmini Vihar, Vrindavan.'
  );

  const generalWhatsAppUrl = buildWhatsAppUrl(
    lang === 'hi'
      ? 'नमस्ते श्रीजी सात्विक रसोई, मुझे टिफिन / कैटरिंग सेवा की जानकारी चाहिए।'
      : 'Namaste Shreeji Satvik Rasoi, I would like to enquire about your Satvik tiffin / catering services.'
  );

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${BUSINESS.nameEn}, ${BUSINESS.addressEn}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="maps" className="bg-cream border-b border-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Google Maps Section */}
          <div className="lg:col-span-7 bg-white border border-sand rounded-xl overflow-hidden flex flex-col">
            {/* Clean illustrative Vrindavan locality header graphic (no fake map pin/coordinates) */}
            <div className="relative bg-tulsi-50 border-b border-sand p-6 sm:p-8 overflow-hidden">
              <svg
                viewBox="0 0 600 180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-36 sm:h-44 opacity-90"
                aria-hidden="true"
              >
                {/* Gentle stylized road / grid lines */}
                <path d="M0 130C120 110 210 155 340 120C440 94 520 115 600 95" stroke="#B7D2C0" strokeWidth="2.5" strokeDasharray="6 6" />
                <path d="M40 0L185 180M290 0L270 180M480 0L410 180" stroke="#D7E7DC" strokeWidth="2" />
                <path d="M0 55H600M0 148H600" stroke="#DCE9DF" strokeWidth="1.5" />
                {/* Subtle circular locality marker ring */}
                <circle cx="300" cy="88" r="46" fill="#FAF6EE" fillOpacity="0.85" stroke="#E6DAC4" strokeWidth="1.5" />
                <circle cx="300" cy="88" r="26" fill="#FFFFFF" stroke="#1E5A38" strokeWidth="1.75" />
                <circle cx="300" cy="88" r="6" fill="#C85E12" />
              </svg>
              <div className="absolute inset-x-0 bottom-3 flex justify-center px-4">
                <span className="bg-white/95 border border-sand px-3.5 py-1.5 rounded-md text-xs font-semibold text-ink">
                  {lang === 'hi'
                    ? 'रुक्मिणी विहार, वृंदावन · उत्तर प्रदेश'
                    : 'Rukmini Vihar, Vrindavan · Uttar Pradesh'}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-tulsi-700 tracking-wide">
                  {COPY.maps.eyebrow[lang]}
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-ink leading-tight">
                  {COPY.maps.heading[lang]}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                  {COPY.maps.body[lang]}
                </p>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  {hasOfficialMapsUrl ? (
                    <a
                      href={BUSINESS.googleBusinessProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-saffron-500 hover:bg-saffron-600 rounded-md transition-colors min-h-[46px]"
                    >
                      <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{COPY.maps.buttonLabel[lang]}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowMapsNotice((prev) => !prev)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-saffron-500 hover:bg-saffron-600 rounded-md transition-colors min-h-[46px] cursor-pointer"
                    >
                      <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{COPY.maps.buttonLabel[lang]}</span>
                    </button>
                  )}

                  <a
                    href={locationWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-tulsi-700 bg-tulsi-50 border border-tulsi-600 hover:bg-tulsi-100 rounded-md transition-colors min-h-[46px]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{COPY.maps.whatsappLocationLabel[lang]}</span>
                  </a>
                </div>

                {!hasOfficialMapsUrl && showMapsNotice && (
                  <p
                    role="status"
                    className="text-xs sm:text-sm text-ink-muted bg-cream border border-sand rounded-md px-4 py-3 leading-relaxed"
                  >
                    {COPY.maps.placeholderNotice[lang]}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft hover:text-saffron-600 transition-colors cursor-pointer pt-1"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-tulsi-600" aria-hidden="true" />
                      <span className="text-tulsi-700">{COPY.maps.copiedLabel[lang]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{COPY.maps.copyAddressLabel[lang]}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Contact Us Card */}
          <div
            id="contact"
            className="scroll-mt-24 lg:col-span-5 bg-white border border-sand rounded-xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold text-saffron-600 tracking-wide">
                {COPY.maps.contactHeading[lang]}
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-ink">
                {lang === 'hi' ? BUSINESS.nameHi : BUSINESS.nameEn}
              </h3>

              <dl className="mt-6 space-y-5 border-t border-cream-deep pt-5">
                <div>
                  <dt className="text-xs font-semibold text-ink-soft">
                    {lang === 'hi' ? 'पता' : 'Address'}
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-medium text-ink leading-relaxed">
                    {fullAddress}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold text-ink-soft">
                    {lang === 'hi' ? 'फ़ोन / कॉल करें' : 'Call Now'}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${BUSINESS.phoneE164}`}
                      className="text-lg font-bold text-ink hover:text-saffron-600 transition-colors tabular-nums"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold text-ink-soft">WhatsApp</dt>
                  <dd className="mt-1">
                    <a
                      href={generalWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-bold text-tulsi-700 hover:text-tulsi-800 transition-colors tabular-nums"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold text-ink-soft">
                    {lang === 'hi' ? 'सेवा क्षेत्र' : 'Service Area'}
                  </dt>
                  <dd className="mt-1 text-sm text-ink-muted">
                    {lang === 'hi'
                      ? 'रुक्मिणी विहार एवं संपूर्ण वृंदावन'
                      : 'Rukmini Vihar & across Vrindavan'}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-5 border-t border-cream-deep flex flex-col gap-3">
              <a
                href={`tel:${BUSINESS.phoneE164}`}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-white bg-saffron-500 hover:bg-saffron-600 rounded-md transition-colors min-h-[48px]"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {COPY.maps.callNow[lang]}: {BUSINESS.phoneDisplay}
                </span>
              </a>

              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-white bg-tulsi-600 hover:bg-tulsi-700 rounded-md transition-colors min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{COPY.maps.whatsappNow[lang]}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
