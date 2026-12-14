import { useState, useEffect, useRef, type TouchEvent } from 'react';
import { GALLERY_SLIDES } from '../data/dishes';
import { SafeImage } from './SafeImage';

export function GalleryCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const total = GALLERY_SLIDES.length;

  const goTo = (index: number) => {
    setActiveIndex(((index % total) + total) % total);
  };

  useEffect(() => {
    if (paused || total <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4000);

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

  return (
    <section
      id="galeria"
      aria-labelledby="galeria-heading"
      className="py-12 sm:py-16 lg:py-28 bg-[#E8E2D5] text-[#063F3A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-7 sm:mb-10 lg:mb-12">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#173D59] mb-2">
            Galería visual
          </p>
          <h2
            id="galeria-heading"
            className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#063F3A] text-balance"
          >
            URUMI EN IMÁGENES.
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#063F3A]/80">
            Platos, sushi, ambiente y detalles gastronómicos de URUMI Berango.
          </p>
        </div>

        {/* Carrusel automático limpio sin texto superpuesto, flechas ni indicadores */}
        <div
          className="relative overflow-hidden rounded-sm border border-[#063F3A]/15 bg-[#063F3A]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          role="region"
          aria-roledescription="carrusel"
          aria-label="Galería fotográfica de URUMI"
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {GALLERY_SLIDES.map((slide) => (
              <div key={slide.id} className="w-full shrink-0">
                <div className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] lg:max-h-[600px] w-full">
                  <SafeImage
                    src={slide.image}
                    alt={slide.alt}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                    fallbackTitle={slide.title}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
