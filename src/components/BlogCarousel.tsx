import { useState, useEffect, useRef, type TouchEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blog';
import { SafeImage } from './SafeImage';

function getItemsPerView(): number {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

export function BlogCarousel() {
  const [itemsPerView, setItemsPerView] = useState<number>(getItemsPerView);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const total = BLOG_ARTICLES.length;
  const maxIndex = Math.max(0, total - itemsPerView);

  useEffect(() => {
    const handleResize = () => {
      const next = getItemsPerView();
      setItemsPerView(next);
      setActiveIndex((prev) => Math.min(prev, Math.max(0, total - next)));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [total]);

  const goTo = (index: number) => {
    if (maxIndex === 0) {
      setActiveIndex(0);
      return;
    }
    if (index > maxIndex) {
      setActiveIndex(0);
    } else if (index < 0) {
      setActiveIndex(maxIndex);
    } else {
      setActiveIndex(index);
    }
  };

  useEffect(() => {
    if (paused || maxIndex === 0) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 6000);

    return () => window.clearInterval(timer);
  }, [paused, maxIndex]);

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

  const pageCount = maxIndex + 1;

  return (
    <section
      id="blog-home"
      aria-labelledby="blog-heading"
      className="py-12 sm:py-16 lg:py-28 bg-white text-[#063F3A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#173D59] mb-2">
              Guías y cultura gastronómica
            </p>
            <h2
              id="blog-heading"
              className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#063F3A] text-balance"
            >
              EL BLOG DE URUMI.
            </h2>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-5">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#173D59] hover:text-[#075B53] border-b border-[#173D59]/35 pb-1 transition-colors whitespace-nowrap"
            >
              <span>Ver los {BLOG_ARTICLES.length} artículos</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                aria-label="Artículo anterior"
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm border border-[#063F3A]/20 bg-[#F5F2EB] text-[#063F3A] hover:bg-[#075B53] hover:text-white hover:border-[#075B53] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D59]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                aria-label="Artículo siguiente"
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm border border-[#063F3A]/20 bg-[#F5F2EB] text-[#063F3A] hover:bg-[#075B53] hover:text-white hover:border-[#075B53] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D59]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Carrusel horizontal de artículos del blog */}
        <div
          className="overflow-hidden -mx-2.5 sm:-mx-3.5"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          role="region"
          aria-roledescription="carrusel"
          aria-label="Artículos del blog de URUMI"
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${(activeIndex * 100) / itemsPerView}%)`,
            }}
          >
            {BLOG_ARTICLES.map((article) => (
              <div
                key={article.slug}
                className="w-full md:w-1/2 lg:w-1/3 shrink-0 px-2.5 sm:px-3.5 flex"
              >
                <article className="group flex flex-col w-full border border-[#063F3A]/12 rounded-sm overflow-hidden bg-[#F5F2EB]/45 hover:border-[#173D59]/40 transition-colors">
                  <Link
                    to={`/blog/${article.slug}`}
                    className="block aspect-[16/10] md:aspect-[4/3] overflow-hidden"
                  >
                    <SafeImage
                      src={article.image}
                      alt={article.imageAlt}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </Link>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4 sm:space-y-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#173D59] font-medium">
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#063F3A]/65">{article.readTime}</span>
                      </div>

                      <h3 className="mt-2 text-lg sm:text-xl font-bold text-[#063F3A] group-hover:text-[#075B53] transition-colors">
                        <Link to={`/blog/${article.slug}`}>{article.title}</Link>
                      </h3>

                      <p className="mt-2.5 text-sm text-[#063F3A]/80 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>

                    <div>
                      <Link
                        to={`/blog/${article.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#075B53] hover:text-[#173D59] transition-colors"
                      >
                        <span>LEER MÁS</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Indicadores de carrusel */}
        {pageCount > 1 && (
          <div className="mt-6 flex items-center justify-between sm:justify-center gap-3">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Artículo anterior"
              className="sm:hidden w-11 h-11 inline-flex items-center justify-center rounded-sm border border-[#063F3A]/20 bg-[#F5F2EB] text-[#063F3A] active:bg-[#075B53] active:text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center justify-center gap-2">
              {Array.from({ length: pageCount }).map((_, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`Ver grupo de artículos ${idx + 1}`}
                    aria-current={isActive ? 'true' : undefined}
                    className="py-2 px-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D59] rounded-xs"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-200 ${
                        isActive
                          ? 'w-7 sm:w-9 bg-[#075B53]'
                          : 'w-3 bg-[#063F3A]/20 hover:bg-[#063F3A]/45'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Artículo siguiente"
              className="sm:hidden w-11 h-11 inline-flex items-center justify-center rounded-sm border border-[#063F3A]/20 bg-[#F5F2EB] text-[#063F3A] active:bg-[#075B53] active:text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
