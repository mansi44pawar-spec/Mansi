import { useState } from 'react';
import { MessageCircle, Plus, UtensilsCrossed } from 'lucide-react';
import {
  COPY,
  WINTER_PARATHAS,
  buildWhatsAppUrl,
  type Language,
  type ParathaItem,
} from '../data/content';

interface WinterSpecialParathasProps {
  lang: Language;
  onSelectDishForTiffin: (dishName: string) => void;
}

function ParathaCard({
  item,
  lang,
  onSelectDishForTiffin,
}: {
  item: ParathaItem;
  lang: Language;
  onSelectDishForTiffin: (dishName: string) => void;
}) {
  const [imgError, setImgError] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(
    lang === 'hi'
      ? `नमस्ते श्रीजी सात्विक रसोई, मुझे सर्दियों का स्पेशल "${item.name.hi}" (${item.name.en}) ऑर्डर करना है। कृपया उपलब्धता व समय बताएं।`
      : `Namaste Shreeji Satvik Rasoi, I would like to order your Winter Special "${item.name.en}" (${item.name.hi}). Please share availability and timing.`
  );

  return (
    <article className="group bg-white border border-sand rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-saffron-500">
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-deep">
          {!imgError ? (
            <img
              src={item.image}
              alt={`${item.name[lang]} — ${item.subtitle[lang]}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-cream to-saffron-100 p-6 text-center">
              <UtensilsCrossed className="w-8 h-8 text-saffron-600 mb-2" aria-hidden="true" />
              <p className="font-display text-base font-semibold text-ink">{item.name[lang]}</p>
            </div>
          )}
        </div>

        <div className="p-5">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-xl font-semibold text-ink">
              {item.name[lang]}
            </h3>
            <span className="text-xs font-medium text-saffron-600 whitespace-nowrap shrink-0">
              {lang === 'hi' ? item.name.en : item.name.hi}
            </span>
          </div>

          <p className="mt-1 text-xs font-medium text-tulsi-700">{item.subtitle[lang]}</p>

          <p className="mt-3 text-sm text-ink-muted leading-relaxed">
            {item.description[lang]}
          </p>

          <p className="mt-3 pt-3 border-t border-cream-deep text-xs text-ink-soft">
            {item.ingredients[lang]}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 flex flex-col sm:flex-row gap-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-tulsi-600 hover:bg-tulsi-700 rounded-md transition-colors whitespace-nowrap min-h-[42px]"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{COPY.winterParathas.orderWhatsApp[lang]}</span>
        </a>

        <button
          type="button"
          onClick={() =>
            onSelectDishForTiffin(
              lang === 'hi'
                ? `${item.name.hi} (सर्दियों का स्पेशल)`
                : `${item.name.en} (Winter Special)`
            )
          }
          className="inline-flex items-center justify-center gap-1 px-3 py-2.5 text-xs sm:text-sm font-semibold text-ink border border-sand hover:border-saffron-500 hover:text-saffron-600 rounded-md transition-colors whitespace-nowrap min-h-[42px] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{COPY.winterParathas.addToForm[lang]}</span>
        </button>
      </div>
    </article>
  );
}

export function WinterSpecialParathas({
  lang,
  onSelectDishForTiffin,
}: WinterSpecialParathasProps) {
  const comboWhatsAppUrl = buildWhatsAppUrl(
    lang === 'hi'
      ? 'नमस्ते श्रीजी सात्विक रसोई, मुझे सर्दियों के स्पेशल मिक्स पराठे (आलू, मूली, पनीर, गोभी, मेथी, बथुआ) ऑर्डर करने हैं। कृपया जानकारी साझा करें।'
      : 'Namaste Shreeji Satvik Rasoi, I would like to enquire about a Winter Special Paratha combo (Aloo, Mooli, Paneer, Gobhi, Methi & Bathua).'
  );

  return (
    <section
      id="winter-parathas"
      className="bg-cream border-b border-sand"
      aria-labelledby="winter-parathas-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-saffron-600 tracking-wide">
            {COPY.winterParathas.eyebrow[lang]}
          </p>
          <h2
            id="winter-parathas-heading"
            className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-ink leading-tight"
          >
            {COPY.winterParathas.heading[lang]}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
            {COPY.winterParathas.subtitle[lang]}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WINTER_PARATHAS.map((item) => (
            <ParathaCard
              key={item.id}
              item={item}
              lang={lang}
              onSelectDishForTiffin={onSelectDishForTiffin}
            />
          ))}
        </div>

        {/* Quiet mix/family combo strip */}
        <div className="mt-10 bg-white border border-sand rounded-xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h3 className="font-display text-lg sm:text-xl font-semibold text-ink">
              {COPY.winterParathas.comboTitle[lang]}
            </h3>
            <p className="mt-1 text-sm text-ink-muted leading-relaxed">
              {COPY.winterParathas.comboSubtitle[lang]}
            </p>
          </div>

          <a
            href={comboWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-saffron-500 hover:bg-saffron-600 rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[46px]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{COPY.winterParathas.comboCta[lang]}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
