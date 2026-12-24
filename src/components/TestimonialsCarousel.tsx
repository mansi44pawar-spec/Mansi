import { useEffect, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { COPY, TESTIMONIALS, type Language } from '../data/content';

interface TestimonialsCarouselProps {
  lang: Language;
}

function getVisibleCount(): number {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

export function TestimonialsCarousel({ lang }: TestimonialsCarouselProps) {
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    const handleResize = () => {
      const next = getVisibleCount();
      setVisibleCount(next);
      setActiveIndex((prev) => Math.min(prev, Math.max(0, TESTIMONIALS.length - next)));
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, TESTIMONIALS.length - visibleCount);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const stepPercent = 100 / visibleCount;

  return (
    <section
      id="testimonials"
      className="bg-cream border-b border-sand"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        {/* Header + carousel controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-saffron-600 tracking-wide">
              {COPY.testimonials.eyebrow[lang]}
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-ink leading-tight"
            >
              {COPY.testimonials.heading[lang]}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
              {COPY.testimonials.subtitle[lang]}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label={COPY.testimonials.prevLabel[lang]}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border border-sand text-ink hover:border-saffron-500 hover:text-saffron-600 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={COPY.testimonials.nextLabel[lang]}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border border-sand text-ink hover:border-saffron-500 hover:text-saffron-600 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Carousel viewport */}
        <div
          className="mt-8 overflow-hidden"
          role="region"
          aria-roledescription="carousel"
          aria-label={COPY.testimonials.eyebrow[lang]}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') goPrev();
            if (e.key === 'ArrowRight') goNext();
          }}
        >
          <div
            className="flex -mx-3 transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(-${activeIndex * stepPercent}%, 0, 0)`,
            }}
          >
            {TESTIMONIALS.map((review) => (
              <div
                key={review.id}
                className="px-3 shrink-0"
                style={{ width: `${stepPercent}%` }}
              >
                <article className="h-full bg-white border border-sand rounded-xl p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    {/* Star rating row + subtle quote icon */}
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? 'fill-saffron-500 text-saffron-500'
                                : 'text-sand'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                        <span className="ml-2 text-xs font-semibold text-ink-soft tabular-nums">
                          {review.rating}.0
                        </span>
                      </div>

                      <Quote
                        className="w-5 h-5 text-sand shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-ink leading-relaxed">
                      “{review.quote[lang]}”
                    </p>
                  </div>

                  {/* Clean unboxed attribution */}
                  <div className="mt-6 pt-4 border-t border-cream-deep">
                    <p className="font-display text-base font-semibold text-ink">
                      {review.name[lang]}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-soft">
                      {review.location[lang]}
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-tulsi-700 font-medium">
                        {review.service[lang]}
                      </span>
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination dots */}
        <div className="mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Review slides">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              aria-label={`Slide ${idx + 1} of ${maxIndex + 1}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                activeIndex === idx
                  ? 'w-7 bg-saffron-500'
                  : 'w-2.5 bg-sand hover:bg-ink-soft/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
