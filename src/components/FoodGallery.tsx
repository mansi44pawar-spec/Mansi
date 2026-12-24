import { useState, useEffect } from 'react';
import { UtensilsCrossed, X, ArrowRight } from 'lucide-react';
import { COPY, GALLERY_ITEMS, type GalleryItem, type Language } from '../data/content';

interface FoodGalleryProps {
  lang: Language;
  onSelectDishForTiffin: (dishName: string) => void;
}

type FilterKey = 'all' | 'thali' | 'curry' | 'staple' | 'comfort';

function DishIllustration({ type }: { type: 'rice' | 'salad' }) {
  if (type === 'rice') {
    return (
      <svg
        viewBox="0 0 180 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-36 h-24 text-tulsi-700"
        aria-hidden="true"
      >
        {/* Brass katori */}
        <path
          d="M36 62H144C144 88 122 104 90 104C58 104 36 88 36 62Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="#FAF6EE"
        />
        {/* Mound of fluffy steamed basmati rice */}
        <path
          d="M44 62C49 42 68 30 90 30C112 30 131 42 136 62"
          stroke="#C85E12"
          strokeWidth="2"
          fill="#FFFFFF"
        />
        {/* Subtle rice grain strokes */}
        <path d="M72 48L78 44M92 42L99 44M106 50L113 47M65 55L71 53M84 53L90 50M116 56L122 54" stroke="#B7A384" strokeWidth="1.8" strokeLinecap="round" />
        {/* Delicate tulsi sprig on top */}
        <path d="M90 30C90 22 97 18 103 18C101 25 96 29 90 30Z" fill="#1E5A38" />
        <path d="M90 30C90 22 83 18 77 18C79 25 84 29 90 30Z" fill="#2A754A" />
        <path d="M40 108H140" stroke="#D8C8AC" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-36 h-24 text-tulsi-700"
      aria-hidden="true"
    >
      {/* Platter ellipse */}
      <ellipse cx="90" cy="70" rx="64" ry="30" fill="#FAF6EE" stroke="currentColor" strokeWidth="2" />
      {/* Cucumber slices */}
      <circle cx="62" cy="66" r="15" fill="#E6F2E9" stroke="#1E5A38" strokeWidth="2" />
      <circle cx="62" cy="66" r="10" stroke="#53936D" strokeWidth="1" strokeDasharray="2 3" />
      {/* Tomato wedge */}
      <path d="M84 52C98 50 112 58 112 72C96 78 82 70 84 52Z" fill="#FBE5D8" stroke="#C85E12" strokeWidth="2" />
      <path d="M92 60C97 60 101 63 102 67" stroke="#C85E12" strokeWidth="1.4" strokeLinecap="round" />
      {/* Carrot rounds */}
      <circle cx="122" cy="74" r="11" fill="#FCE9D2" stroke="#C85E12" strokeWidth="1.8" />
      <circle cx="122" cy="74" r="4" stroke="#E08234" strokeWidth="1.2" />
      {/* Lemon wedge */}
      <path d="M68 85C78 96 98 96 108 85Z" fill="#FEF6CC" stroke="#B78A0E" strokeWidth="1.8" />
      {/* Leaf garnish */}
      <path d="M78 46C83 37 92 34 99 36C96 44 87 48 78 46Z" fill="#1E5A38" />
    </svg>
  );
}

function GalleryCard({
  item,
  lang,
  onOpen,
}: {
  item: GalleryItem;
  lang: Language;
  onOpen: (item: GalleryItem) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className={`group text-left bg-white border border-sand rounded-xl overflow-hidden transition-colors hover:border-saffron-500 flex flex-col cursor-pointer ${
        item.featured ? 'md:col-span-2' : ''
      }`}
    >
      <div
        className={`relative w-full overflow-hidden bg-cream ${
          item.featured ? 'aspect-[16/10] md:aspect-[21/10]' : 'aspect-[4/3]'
        }`}
      >
        {item.image && !imgError ? (
          <img
            src={item.image}
            alt={`${item.name[lang]} — ${item.subtitle[lang]}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
              item.objectPosition ?? 'object-center'
            }`}
          />
        ) : item.illustration ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-cream via-white to-tulsi-50 p-6">
            <DishIllustration type={item.illustration} />
            <p className="mt-2 text-xs font-medium text-tulsi-700">
              {item.subtitle[lang]}
            </p>
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-cream to-saffron-100 p-6 text-center">
            <UtensilsCrossed className="w-8 h-8 text-saffron-600 mb-2" aria-hidden="true" />
            <p className="text-sm font-medium text-ink">{item.name[lang]}</p>
          </div>
        )}
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display text-lg font-semibold text-ink group-hover:text-saffron-600 transition-colors">
            {item.name[lang]}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-ink-soft">{item.subtitle[lang]}</p>
        </div>
        <p className="mt-3 pt-3 border-t border-cream-deep text-xs text-tulsi-700 font-medium">
          {item.ingredients[lang]}
        </p>
      </div>
    </button>
  );
}

export function FoodGallery({ lang, onSelectDishForTiffin }: FoodGalleryProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [modalImgError, setModalImgError] = useState(false);

  const visibleItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    setModalImgError(false);
  }, [selected]);

  useEffect(() => {
    if (!selected) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selected]);

  return (
    <section id="gallery" className="bg-white border-b border-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-tulsi-700 tracking-wide">
              {COPY.gallery.eyebrow[lang]}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-ink leading-tight">
              {COPY.gallery.heading[lang]}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
              {COPY.gallery.note[lang]}
            </p>
          </div>

          {/* Interactive filter controls */}
          <div
            role="tablist"
            aria-label="Gallery filter"
            className="flex items-center gap-1 p-1 bg-cream border border-sand rounded-lg overflow-x-auto no-scrollbar shrink-0"
          >
            {COPY.gallery.filters.map((f) => (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === f.key
                    ? 'bg-white text-ink shadow-xs border border-sand/60'
                    : 'text-ink-muted hover:text-ink border border-transparent'
                }`}
              >
                {f.label[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleItems.map((item) => (
            <GalleryCard
              key={item.id}
              item={filter === 'all' ? item : { ...item, featured: false }}
              lang={lang}
              onOpen={setSelected}
            />
          ))}
        </div>
      </div>

      {/* Dish Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
        >
          <div
            className="relative w-full max-w-xl bg-white rounded-xl overflow-hidden border border-sand shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={COPY.gallery.closeBtn[lang]}
              className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-9 h-9 bg-white/95 text-ink hover:text-saffron-600 rounded-full border border-sand transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/10] w-full bg-cream overflow-hidden">
              {selected.image && !modalImgError ? (
                <img
                  src={selected.image}
                  alt={selected.name[lang]}
                  referrerPolicy="no-referrer"
                  onError={() => setModalImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : selected.illustration ? (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cream to-tulsi-50">
                  <DishIllustration type={selected.illustration} />
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-cream-deep">
                  <UtensilsCrossed className="w-10 h-10 text-saffron-600" aria-hidden="true" />
                </div>
              )}
            </div>

            <div className="p-6">
              <p className="text-xs font-medium text-tulsi-700">{selected.subtitle[lang]}</p>
              <h3
                id="dish-modal-title"
                className="mt-1 font-display text-2xl font-semibold text-ink"
              >
                {selected.name[lang]}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                {selected.description[lang]}
              </p>
              <p className="mt-4 pt-3 border-t border-cream-deep text-xs font-medium text-ink-soft">
                {selected.ingredients[lang]}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const dishName = selected.name[lang];
                    setSelected(null);
                    onSelectDishForTiffin(dishName);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-saffron-500 hover:bg-saffron-600 rounded-md transition-colors cursor-pointer"
                >
                  <span>{COPY.gallery.orderDishBtn[lang]}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-ink-muted hover:text-ink border border-sand rounded-md transition-colors cursor-pointer"
                >
                  {COPY.gallery.closeBtn[lang]}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
