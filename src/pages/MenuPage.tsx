import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { BRAND } from '../data/brand';
import { DISH_CATEGORIES, FEATURED_DISHES, type DishCategory } from '../data/dishes';
import { SafeImage } from '../components/SafeImage';
import { MenuTiersSection } from '../components/MenuTiersSection';
import { ReservationSection } from '../components/ReservationSection';
import { usePageMeta } from '../hooks/usePageMeta';

export function MenuPage() {
  usePageMeta({
    title: 'Menú y Carta | URUMI Berango — Buffet Asiático y Sushi',
    description:
      'Explora las categorías gastronómicas de URUMI Berango: sushi, nigiri, sashimi, uramaki, gyozas, tempura, arroces, noodles y especialidades asiáticas.',
  });

  const [activeCategory, setActiveCategory] = useState<'Todas' | DishCategory>('Todas');

  const filtered =
    activeCategory === 'Todas'
      ? FEATURED_DISHES
      : FEATURED_DISHES.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Cabecera de página */}
      <section className="py-12 sm:py-16 lg:py-24 bg-washi-petrol text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8">
          <div className="max-w-2xl space-y-3 sm:space-y-4">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#E8E2D5]">
              Carta y modalidades
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance">
              NUESTRO MENÚ EN URUMI.
            </h1>
            <p className="text-sm sm:text-lg text-[#E8E2D5] leading-relaxed">
              Una selección estructurada de propuestas japonesas y asiáticas pensada para
              disfrutar en formato buffet en Berango, Bizkaia.
            </p>
          </div>

          <a
            href={BRAND.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-4 bg-[#E8E2D5] text-[#063F3A] text-xs font-bold tracking-[0.12em] uppercase rounded-sm hover:bg-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>RESERVAR MESA</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Modalidades de menú y tarifas */}
      <MenuTiersSection compactHeading />

      {/* Categorías de la carta */}
      <section className="py-12 sm:py-16 lg:py-24 bg-[#F5F2EB] text-[#063F3A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-7 sm:mb-10">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#173D59] mb-2">
              Categorías visuales
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#063F3A]">
              EXPLORA POR ESPECIALIDAD.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#063F3A]/80">
              Descubre nuestras especialidades japonesas y asiáticas disponibles en el buffet de
              URUMI Berango.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Categorías de platos"
            className="flex md:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 mb-6 sm:mb-10 pb-4 sm:pb-6 border-b border-[#063F3A]/15"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'Todas'}
              onClick={() => setActiveCategory('Todas')}
              className={`px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-wider uppercase rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'Todas'
                  ? 'bg-[#075B53] text-white'
                  : 'bg-white border border-[#063F3A]/15 text-[#063F3A] hover:border-[#173D59]'
              }`}
            >
              Todas las categorías
            </button>
            {DISH_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-wider uppercase rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === category
                    ? 'bg-[#075B53] text-white'
                    : 'bg-white border border-[#063F3A]/15 text-[#063F3A] hover:border-[#173D59]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {filtered.map((dish) => (
              <article
                key={dish.id}
                className="bg-white border border-[#063F3A]/12 rounded-sm overflow-hidden"
              >
                <div className="aspect-[4/3]">
                  <SafeImage
                    src={dish.image}
                    alt={dish.imageAlt}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3.5 sm:p-6 space-y-1 sm:space-y-1.5">
                  <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-[#173D59] truncate">
                    {dish.category}
                  </div>
                  <h3 className="text-sm sm:text-xl font-bold text-[#063F3A] leading-snug">
                    {dish.name}
                  </h3>
                  <p className="hidden sm:block text-xs text-[#063F3A]/65">{dish.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ReservationSection />
    </div>
  );
}
