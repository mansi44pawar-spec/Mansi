import { useState, useEffect, type FormEvent } from 'react';
import { MessageCircle, CheckCircle2, Phone } from 'lucide-react';
import { BUSINESS, COPY, buildWhatsAppUrl, type Language } from '../data/content';

interface BookingSectionProps {
  lang: Language;
  prefilledDish?: string;
}

type TiffinServiceOption = 'Lunch' | 'Dinner' | 'Both';

interface TiffinFormData {
  name: string;
  mobile: string;
  address: string;
  service: TiffinServiceOption;
  quantity: number;
  startDate: string;
  instructions: string;
}

interface CateringFormData {
  name: string;
  mobile: string;
  eventDate: string;
  location: string;
  guests: string;
  occasion: string;
  requirements: string;
  message: string;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function validatePhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 12 && digits.startsWith('91'));
}

export function BookingSection({ lang, prefilledDish }: BookingSectionProps) {
  const [tiffin, setTiffin] = useState<TiffinFormData>({
    name: '',
    mobile: '',
    address: '',
    service: 'Both',
    quantity: 1,
    startDate: getTodayIso(),
    instructions: '',
  });
  const [tiffinError, setTiffinError] = useState<string | null>(null);
  const [tiffinSubmitted, setTiffinSubmitted] = useState<string | null>(null);

  const [catering, setCatering] = useState<CateringFormData>({
    name: '',
    mobile: '',
    eventDate: getTodayIso(),
    location: '',
    guests: '30',
    occasion: 'Religious Ceremony & Pooja',
    requirements: '',
    message: '',
  });
  const [cateringError, setCateringError] = useState<string | null>(null);
  const [cateringSubmitted, setCateringSubmitted] = useState<string | null>(null);

  useEffect(() => {
    if (!prefilledDish) return;
    setTiffin((prev) => ({
      ...prev,
      instructions: prev.instructions
        ? prev.instructions.includes(prefilledDish)
          ? prev.instructions
          : `${prev.instructions}, ${prefilledDish}`
        : lang === 'hi'
          ? `कृपया ${prefilledDish} शामिल करें`
          : `Please include ${prefilledDish}`,
    }));
  }, [prefilledDish, lang]);

  const serviceLabels: Record<TiffinServiceOption, Record<Language, string>> = {
    Lunch: { hi: 'लंच (दोपहर)', en: 'Lunch' },
    Dinner: { hi: 'डिनर (रात्रि)', en: 'Dinner' },
    Both: { hi: 'दोनों (लंच एवं डिनर)', en: 'Both (Lunch & Dinner)' },
  };

  const occasionOptions = [
    { value: 'Small Family Function', hi: 'छोटा पारिवारिक समारोह', en: 'Small Family Function' },
    { value: 'Birthday Celebration', hi: 'जन्मदिन समारोह', en: 'Birthday Celebration' },
    { value: 'Religious Ceremony & Pooja', hi: 'धार्मिक अनुष्ठान एवं पूजा', en: 'Religious Ceremony & Pooja' },
    { value: 'Bhajan & Kirtan Program', hi: 'भजन एवं कीर्तन कार्यक्रम', en: 'Bhajan & Kirtan Program' },
    { value: 'Special Occasion / Gathering', hi: 'विशेष अवसर एवं मिलन', en: 'Special Occasion / Gathering' },
    { value: 'Bulk Satvik Food Order', hi: 'बल्क सात्विक भोजन ऑर्डर', en: 'Bulk Satvik Food Order' },
  ];

  const handleTiffinSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!tiffin.name.trim()) {
      setTiffinError(lang === 'hi' ? 'कृपया अपना नाम दर्ज करें।' : 'Please enter your full name.');
      return;
    }
    if (!validatePhone(tiffin.mobile)) {
      setTiffinError(
        lang === 'hi'
          ? 'कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें।'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }
    if (!tiffin.address.trim()) {
      setTiffinError(
        lang === 'hi' ? 'कृपया वृंदावन का पूरा पता दर्ज करें।' : 'Please enter your full delivery address.'
      );
      return;
    }

    setTiffinError(null);
    const message = [
      '🙏 नमस्ते श्रीजी सात्विक रसोई (Shreeji Satvik Rasoi)',
      '📌 *नई टिफिन बुकिंग (New Tiffin Booking)*',
      `नाम / Name: ${tiffin.name.trim()}`,
      `मोबाइल / Mobile: ${tiffin.mobile.trim()}`,
      `पता / Address: ${tiffin.address.trim()}`,
      `सेवा / Service: ${serviceLabels[tiffin.service].hi} (${tiffin.service})`,
      `टिफिन संख्या / Number of Tiffins: ${tiffin.quantity}`,
      `प्रारंभ तिथि / Start Date: ${tiffin.startDate}`,
      `विशेष निर्देश / Instructions: ${tiffin.instructions.trim() || 'None (No onion, no garlic Satvik)'}`,
    ].join('\n');

    setTiffinSubmitted(message);
    try {
      localStorage.setItem('shreeji_last_tiffin_booking', JSON.stringify({ ...tiffin, savedAt: Date.now() }));
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleCateringSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!catering.name.trim()) {
      setCateringError(lang === 'hi' ? 'कृपया अपना नाम दर्ज करें।' : 'Please enter your full name.');
      return;
    }
    if (!validatePhone(catering.mobile)) {
      setCateringError(
        lang === 'hi'
          ? 'कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें।'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }
    if (!catering.location.trim()) {
      setCateringError(
        lang === 'hi' ? 'कृपया कार्यक्रम का स्थान दर्ज करें।' : 'Please enter the event location.'
      );
      return;
    }

    setCateringError(null);
    const selectedOccasion = occasionOptions.find((o) => o.value === catering.occasion);
    const message = [
      '🙏 नमस्ते श्रीजी सात्विक रसोई (Shreeji Satvik Rasoi)',
      '🎉 *सात्विक कैटरिंग पूछताछ (Catering Enquiry)*',
      `नाम / Name: ${catering.name.trim()}`,
      `मोबाइल / Mobile: ${catering.mobile.trim()}`,
      `कार्यक्रम तिथि / Event Date: ${catering.eventDate}`,
      `स्थान / Location: ${catering.location.trim()}`,
      `अतिथि संख्या / Guests: ${catering.guests || 'Not specified'}`,
      `अवसर / Occasion: ${selectedOccasion ? `${selectedOccasion.hi} (${selectedOccasion.en})` : catering.occasion}`,
      `भोजन आवश्यकता / Food Requirements: ${catering.requirements.trim() || 'Pure Satvik Vegetarian Menu'}`,
      `संदेश / Message: ${catering.message.trim() || 'Please share menu details and pricing.'}`,
    ].join('\n');

    setCateringSubmitted(message);
    try {
      localStorage.setItem('shreeji_last_catering_enquiry', JSON.stringify({ ...catering, savedAt: Date.now() }));
    } catch {
      // Ignore storage quota issues
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm sm:text-base text-ink bg-white border border-sand rounded-md placeholder:text-ink-soft/70 focus:border-saffron-500 transition-colors min-h-[44px]';
  const labelClass = 'block text-xs sm:text-sm font-semibold text-ink mb-1.5';

  return (
    <section className="bg-white border-b border-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-tulsi-700 tracking-wide">
            {COPY.booking.eyebrow[lang]}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-ink leading-tight">
            {COPY.booking.heading[lang]}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
            {COPY.booking.subnote[lang]}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* 1. Online Tiffin Booking Form */}
          <div
            id="tiffin-booking"
            className="scroll-mt-24 bg-cream border border-sand rounded-xl p-6 sm:p-8"
          >
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink">
              {COPY.booking.tiffinTitle[lang]}
            </h3>
            <p className="mt-1 text-sm text-ink-soft">{COPY.booking.tiffinSubtitle[lang]}</p>

            <form onSubmit={handleTiffinSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="tiffin-name" className={labelClass}>
                    {lang === 'hi' ? 'ग्राहक का नाम *' : 'Customer Name *'}
                  </label>
                  <input
                    id="tiffin-name"
                    type="text"
                    required
                    value={tiffin.name}
                    onChange={(e) => setTiffin({ ...tiffin, name: e.target.value })}
                    placeholder={lang === 'hi' ? 'आपका पूरा नाम' : 'Enter your name'}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="tiffin-mobile" className={labelClass}>
                    {lang === 'hi' ? 'मोबाइल नंबर *' : 'Mobile Number *'}
                  </label>
                  <input
                    id="tiffin-mobile"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={tiffin.mobile}
                    onChange={(e) => setTiffin({ ...tiffin, mobile: e.target.value })}
                    placeholder="9935647638"
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="tiffin-address" className={labelClass}>
                  {lang === 'hi' ? 'पूरा पता (वृंदावन) *' : 'Full Address *'}
                </label>
                <input
                  id="tiffin-address"
                  type="text"
                  required
                  value={tiffin.address}
                  onChange={(e) => setTiffin({ ...tiffin, address: e.target.value })}
                  placeholder={
                    lang === 'hi'
                      ? 'मकान नं., गली / कॉलोनी, रुक्मिणी विहार, वृंदावन'
                      : 'House no., locality, Rukmini Vihar, Vrindavan'
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <span className={labelClass}>
                  {lang === 'hi' ? 'सेवा चुनें *' : 'Select Service *'}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['Lunch', 'Dinner', 'Both'] as TiffinServiceOption[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setTiffin({ ...tiffin, service: opt })}
                      className={`py-2.5 px-2 text-xs sm:text-sm font-semibold rounded-md border transition-colors min-h-[44px] cursor-pointer ${
                        tiffin.service === opt
                          ? 'bg-tulsi-700 text-white border-tulsi-700'
                          : 'bg-white text-ink-muted border-sand hover:border-tulsi-600'
                      }`}
                    >
                      {opt === 'Both'
                        ? lang === 'hi'
                          ? 'दोनों'
                          : 'Both'
                        : opt === 'Lunch'
                          ? lang === 'hi'
                            ? 'लंच'
                            : 'Lunch'
                          : lang === 'hi'
                            ? 'डिनर'
                            : 'Dinner'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="tiffin-qty" className={labelClass}>
                    {lang === 'hi' ? 'टिफिन की संख्या *' : 'Number of Tiffins *'}
                  </label>
                  <input
                    id="tiffin-qty"
                    type="number"
                    min={1}
                    max={100}
                    required
                    value={tiffin.quantity}
                    onChange={(e) =>
                      setTiffin({ ...tiffin, quantity: Math.max(1, Number(e.target.value) || 1) })
                    }
                    className={`${inputClass} tabular-nums`}
                  />
                </div>

                <div>
                  <label htmlFor="tiffin-date" className={labelClass}>
                    {lang === 'hi' ? 'प्रारंभ तिथि *' : 'Start Date *'}
                  </label>
                  <input
                    id="tiffin-date"
                    type="date"
                    required
                    value={tiffin.startDate}
                    onChange={(e) => setTiffin({ ...tiffin, startDate: e.target.value })}
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="tiffin-notes" className={labelClass}>
                  {lang === 'hi' ? 'विशेष निर्देश (वैकल्पिक)' : 'Special Instructions (Optional)'}
                </label>
                <textarea
                  id="tiffin-notes"
                  rows={2}
                  value={tiffin.instructions}
                  onChange={(e) => setTiffin({ ...tiffin, instructions: e.target.value })}
                  placeholder={
                    lang === 'hi'
                      ? 'जैसे: कम मिर्च, खिचड़ी, डिलीवरी समय आदि'
                      : 'E.g. less spice, soft rotis, delivery time preference'
                  }
                  className={inputClass}
                />
              </div>

              {tiffinError && (
                <p
                  role="alert"
                  className="text-sm font-medium text-red-800 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5"
                >
                  {tiffinError}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm sm:text-base font-semibold text-white bg-saffron-500 hover:bg-saffron-600 rounded-md transition-colors min-h-[48px] cursor-pointer"
              >
                {lang === 'hi' ? 'बुकिंग सबमिट करें' : 'Submit Booking'}
              </button>
            </form>

            {tiffinSubmitted && (
              <div
                role="status"
                className="mt-5 p-4 bg-white border border-tulsi-600 rounded-lg space-y-3"
              >
                <div className="flex items-start gap-2.5 text-tulsi-700">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {lang === 'hi'
                        ? 'आपकी टिफिन बुकिंग विवरण तैयार है!'
                        : 'Your tiffin booking details are ready!'}
                    </p>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {lang === 'hi'
                        ? 'पुष्टि के लिए नीचे बटन दबाकर सीधे हमारे WhatsApp नंबर 9935647638 पर भेजें।'
                        : 'Tap below to send your complete booking straight to our WhatsApp (9935647638).'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={buildWhatsAppUrl(tiffinSubmitted)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-tulsi-600 hover:bg-tulsi-700 rounded-md transition-colors min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {lang === 'hi'
                        ? 'WhatsApp पर भेजें (9935647638)'
                        : 'Send on WhatsApp (9935647638)'}
                    </span>
                  </a>
                  <a
                    href={`tel:${BUSINESS.phoneE164}`}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-ink border border-sand hover:border-saffron-500 rounded-md transition-colors min-h-[44px]"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'कॉल करें' : 'Call'}</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* 2. Catering Enquiry Form */}
          <div
            id="catering-booking"
            className="scroll-mt-24 bg-cream border border-sand rounded-xl p-6 sm:p-8"
          >
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink">
              {COPY.booking.cateringTitle[lang]}
            </h3>
            <p className="mt-1 text-sm text-ink-soft">{COPY.booking.cateringSubtitle[lang]}</p>

            <form onSubmit={handleCateringSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cat-name" className={labelClass}>
                    {lang === 'hi' ? 'ग्राहक का नाम *' : 'Customer Name *'}
                  </label>
                  <input
                    id="cat-name"
                    type="text"
                    required
                    value={catering.name}
                    onChange={(e) => setCatering({ ...catering, name: e.target.value })}
                    placeholder={lang === 'hi' ? 'आपका पूरा नाम' : 'Enter your name'}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="cat-mobile" className={labelClass}>
                    {lang === 'hi' ? 'मोबाइल नंबर *' : 'Mobile Number *'}
                  </label>
                  <input
                    id="cat-mobile"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={catering.mobile}
                    onChange={(e) => setCatering({ ...catering, mobile: e.target.value })}
                    placeholder="9935647638"
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cat-date" className={labelClass}>
                    {lang === 'hi' ? 'कार्यक्रम की तिथि *' : 'Event Date *'}
                  </label>
                  <input
                    id="cat-date"
                    type="date"
                    required
                    value={catering.eventDate}
                    onChange={(e) => setCatering({ ...catering, eventDate: e.target.value })}
                    className={`${inputClass} tabular-nums`}
                  />
                </div>

                <div>
                  <label htmlFor="cat-guests" className={labelClass}>
                    {lang === 'hi' ? 'अतिथियों की संख्या' : 'Number of Guests'}
                  </label>
                  <input
                    id="cat-guests"
                    type="number"
                    min={10}
                    max={1000}
                    value={catering.guests}
                    onChange={(e) => setCatering({ ...catering, guests: e.target.value })}
                    placeholder="30"
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cat-location" className={labelClass}>
                  {lang === 'hi' ? 'कार्यक्रम का स्थान *' : 'Event Location *'}
                </label>
                <input
                  id="cat-location"
                  type="text"
                  required
                  value={catering.location}
                  onChange={(e) => setCatering({ ...catering, location: e.target.value })}
                  placeholder={
                    lang === 'hi'
                      ? 'रुक्मिणी विहार / आश्रम / घर का पता, वृंदावन'
                      : 'Venue, ashram, or home address in Vrindavan'
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="cat-occasion" className={labelClass}>
                  {lang === 'hi' ? 'अवसर का प्रकार' : 'Type of Occasion'}
                </label>
                <select
                  id="cat-occasion"
                  value={catering.occasion}
                  onChange={(e) => setCatering({ ...catering, occasion: e.target.value })}
                  className={inputClass}
                >
                  {occasionOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {lang === 'hi' ? opt.hi : opt.en}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="cat-req" className={labelClass}>
                  {lang === 'hi' ? 'भोजन की आवश्यकताएं' : 'Food Requirements'}
                </label>
                <input
                  id="cat-req"
                  type="text"
                  value={catering.requirements}
                  onChange={(e) => setCatering({ ...catering, requirements: e.target.value })}
                  placeholder={
                    lang === 'hi'
                      ? 'जैसे: मटर पनीर, दाल तड़का, पूड़ी/रोटी, चावल, खीर'
                      : 'E.g. Matar Paneer, Dal Tadka, Puri/Roti, Rice, Kheer'
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="cat-msg" className={labelClass}>
                  {lang === 'hi' ? 'अतिरिक्त संदेश (वैकल्पिक)' : 'Additional Message (Optional)'}
                </label>
                <textarea
                  id="cat-msg"
                  rows={2}
                  value={catering.message}
                  onChange={(e) => setCatering({ ...catering, message: e.target.value })}
                  placeholder={
                    lang === 'hi'
                      ? 'भोजन का समय या कोई विशेष अनुरोध लिखें'
                      : 'Serving time or any custom dietary preferences'
                  }
                  className={inputClass}
                />
              </div>

              {cateringError && (
                <p
                  role="alert"
                  className="text-sm font-medium text-red-800 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5"
                >
                  {cateringError}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm sm:text-base font-semibold text-white bg-tulsi-600 hover:bg-tulsi-700 rounded-md transition-colors min-h-[48px] cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'hi'
                    ? 'WhatsApp कैटरिंग पूछताछ तैयार करें'
                    : 'Prepare WhatsApp Catering Enquiry'}
                </span>
              </button>
            </form>

            {cateringSubmitted && (
              <div
                role="status"
                className="mt-5 p-4 bg-white border border-tulsi-600 rounded-lg space-y-3"
              >
                <div className="flex items-start gap-2.5 text-tulsi-700">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {lang === 'hi'
                        ? 'कैटरिंग पूछताछ संदेश तैयार है!'
                        : 'Your catering enquiry message is ready!'}
                    </p>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {lang === 'hi'
                        ? 'नीचे बटन दबाकर सीधे व्हाट्सएप पर भेजें।'
                        : 'Tap below to send your event requirements directly to WhatsApp.'}
                    </p>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(cateringSubmitted)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-tulsi-600 hover:bg-tulsi-700 rounded-md transition-colors min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'hi'
                      ? 'WhatsApp पर कैटरिंग पूछताछ भेजें'
                      : 'Send Catering Enquiry on WhatsApp'}
                  </span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
