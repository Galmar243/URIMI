import { useState, useEffect, useRef, type TouchEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';

export function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const total = TESTIMONIALS.length;

  const goTo = (index: number) => {
    setActiveIndex(((index % total) + total) % total);
  };

  useEffect(() => {
    if (paused || total <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [paused, total]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setPaused(true);
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const distance = touchStartX.current - touchEndX.current;
      if (distance > 40) {
        goTo(activeIndex + 1);
      } else if (distance < -40) {
        goTo(activeIndex - 1);
      }
    }
    setPaused(false);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section
      aria-labelledby="testimonio-heading"
      className="py-12 sm:py-16 lg:py-24 bg-[#173D59] text-white bg-seigaiha-subtle"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2.5">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#E8E2D5]">
            Reseñas reales en Google
          </p>
          <h2
            id="testimonio-heading"
            className="text-2xl sm:text-4xl font-bold tracking-tight text-white text-balance"
          >
            LO QUE DICEN DE NOSOTROS.
          </h2>
          <p className="text-sm sm:text-base text-[#E8E2D5]/85">
            La experiencia de quienes ya han visitado URUMI Berango.
          </p>
        </div>

        {/* Carrusel automático continuo sin flechas inferiores */}
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          role="region"
          aria-roledescription="carrusel"
          aria-label="Testimonios de clientes"
        >
          <div className="bg-[#063F3A]/95 border border-white/15 rounded-sm p-6 sm:p-10 lg:p-12 min-h-[260px] sm:min-h-[280px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.article
                key={current.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between gap-6 text-center"
              >
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`Valoración ${current.rating} de 5`}
                  >
                    {[0, 1, 2, 3, 4].map((starIndex) => (
                      <Star
                        key={starIndex}
                        className="w-4 h-4 text-[#E8E2D5] fill-[#E8E2D5]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  {current.visitContext && (
                    <>
                      <span className="text-white/40" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-xs font-medium text-[#E8E2D5]/90">
                        {current.visitContext}
                      </span>
                    </>
                  )}
                </div>

                <div className="relative max-w-3xl mx-auto">
                  <Quote
                    className="hidden sm:block w-6 h-6 text-[#E8E2D5]/25 mx-auto mb-3"
                    aria-hidden="true"
                  />
                  <blockquote className="text-base sm:text-xl lg:text-[22px] font-medium leading-relaxed text-white text-balance">
                    “{current.quote}”
                  </blockquote>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-1">
                  <div className="text-sm sm:text-base font-bold text-[#E8E2D5]">
                    {current.author}
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-white/70">
                    <span>{current.authorMeta}</span>
                    <span aria-hidden="true">·</span>
                    <span>{current.timeAgo}</span>
                    <span aria-hidden="true">·</span>
                    <span>{current.source}</span>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
