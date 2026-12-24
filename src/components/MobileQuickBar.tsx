import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl, type Language } from '../data/content';

interface MobileQuickBarProps {
  lang: Language;
}

/**
 * Compact 44px sticky mobile bar (combined with 56px header = 100px,
 * safely <= 15% height cap on mobile viewports while preserving >= 44px touch targets).
 */
export function MobileQuickBar({ lang }: MobileQuickBarProps) {
  const whatsappUrl = buildWhatsAppUrl(
    lang === 'hi'
      ? 'नमस्ते श्रीजी सात्विक रसोई, मुझे टिफिन ऑर्डर करना है।'
      : 'Namaste Shreeji Satvik Rasoi, I would like to order a Satvik tiffin.'
  );

  return (
    <div
      className="md:hidden fixed inset-x-0 bottom-0 z-30 bg-white/95 backdrop-blur-sm border-t border-sand grid grid-cols-3 h-11"
      aria-label="Quick actions"
    >
      <a
        href={`tel:${BUSINESS.phoneE164}`}
        className="flex items-center justify-center gap-1.5 text-xs font-semibold text-ink hover:bg-cream transition-colors whitespace-nowrap"
      >
        <Phone className="w-3.5 h-3.5 text-saffron-600 shrink-0" aria-hidden="true" />
        <span>{lang === 'hi' ? 'कॉल' : 'Call'}</span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 text-xs font-semibold text-white bg-tulsi-600 hover:bg-tulsi-700 transition-colors whitespace-nowrap"
      >
        <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <a
        href="#tiffin-booking"
        className="flex items-center justify-center text-xs font-semibold text-white bg-saffron-500 hover:bg-saffron-600 transition-colors whitespace-nowrap"
      >
        {lang === 'hi' ? 'टिफिन बुक करें' : 'Order Tiffin'}
      </a>
    </div>
  );
}
