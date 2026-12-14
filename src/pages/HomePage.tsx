import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, ChevronDown, Pause, Play } from 'lucide-react';
import { ASSETS, BRAND } from '../data/brand';
import { FEATURED_DISHES } from '../data/dishes';
import { SafeImage } from '../components/SafeImage';
import { MenuTiersSection } from '../components/MenuTiersSection';
import { TestimonialSection } from '../components/TestimonialSection';
import { ReservationSection } from '../components/ReservationSection';
import { BlogCarousel } from '../components/BlogCarousel';
import { GalleryCarousel } from '../components/GalleryCarousel';
import { FaqSection } from '../components/FaqSection';
import { usePageMeta } from '../hooks/usePageMeta';

const HOME_HIGHLIGHT_IDS = [
  'sushi-uramaki',
  'sashimi-pescado',
  'dim-sum-bocados',
  'especialidades-calientes',
];

export function HomePage() {
  usePageMeta({
    title: 'URUMI Berango | Buffet Sushi y Restaurante Asiático en Bizkaia',
    description:
      'Descubre URUMI en Berango: buffet asiático con más de 200 propuestas gastronómicas, sushi, dim sum, arroces y noodles. Consulta nuestros menús y reserva mesa.',
  });

  const [videoPaused, setVideoPaused] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const toggleHeroVideo = () => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setVideoPaused(false);
    } else {
      video.pause();
      setVideoPaused(true);
    }
  };

  const highlightDishes = FEATURED_DISHES.filter((dish) =>
    HOME_HIGHLIGHT_IDS.includes(dish.id),
  );

  return (
    <div>
      {/* SECCIÓN 01 — HERO PRINCIPAL CON VÍDEO DE FONDO */}
      <section
        aria-label="Presentación principal de URUMI"
        className="relative min-h-[88svh] sm:min-h-[86vh] lg:min-h-[90vh] flex items-end lg:items-center bg-[#063F3A] overflow-hidden"
      >
        <div className="absolute inset-0">
          <video
            ref={heroVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={ASSETS.realDiningToast}
            aria-label="Vídeo de presentación de URUMI Berango"
            className="w-full h-full object-cover object-center"
          >
            <source src={BRAND.heroVideoPath} type="video/mp4" />
          </video>

          {/* Scrim equilibrado para que el vídeo se vea con nitidez y el texto tenga contraste AA */}
          <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#063F3A] via-[#063F3A]/75 via-48% to-[#063F3A]/20" />
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#063F3A]/90 via-[#075B53]/55 to-[#063F3A]/20" />
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#063F3A]/75 via-transparent to-[#063F3A]/20" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-40 pb-14 sm:pt-56 sm:pb-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl space-y-5 sm:space-y-6"
          >
            <h1 className="text-[38px] sm:text-5xl lg:text-[58px] font-extrabold tracking-[-0.025em] leading-[1.03] text-white text-balance drop-shadow-[0_2px_14px_rgba(6,63,58,0.65)]">
              UNA EXPERIENCIA ASIÁTICA{' '}
              <span className="text-[#E8E2D5]">PARA DISFRUTAR.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#E8E2D5]/95 leading-[1.55] max-w-xl drop-shadow-[0_1px_8px_rgba(6,63,58,0.6)]">
              Descubre URUMI, tu restaurante asiático en Berango. Un espacio donde disfrutar de una
              amplia variedad de sushi, especialidades japonesas y propuestas gastronómicas
              asiáticas para descubrir y compartir.
            </p>

            <div className="pt-2 sm:pt-3 grid grid-cols-1 sm:flex sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={BRAND.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:order-2 inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-4 bg-[#E8E2D5] text-[#063F3A] text-sm font-bold tracking-[0.12em] uppercase rounded-sm hover:bg-white transition-colors duration-150 whitespace-nowrap shadow-sm"
              >
                <span>RESERVAR MESA</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#sobre-nosotros"
                className="sm:order-1 inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-4 bg-[#075B53]/85 backdrop-blur-xs border border-white/30 text-white text-sm font-bold tracking-[0.12em] uppercase rounded-sm hover:bg-[#173D59] transition-colors duration-150 whitespace-nowrap"
              >
                <span>DESCUBRE URUMI</span>
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Control discreto para pausar/reproducir el vídeo */}
        <button
          type="button"
          onClick={toggleHeroVideo}
          aria-label={videoPaused ? 'Reproducir vídeo de fondo' : 'Pausar vídeo de fondo'}
          className="hidden sm:inline-flex absolute bottom-12 right-6 z-20 items-center justify-center w-11 h-11 rounded-sm bg-[#063F3A]/65 backdrop-blur-xs border border-white/20 text-white/90 hover:bg-[#063F3A] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8E2D5]"
        >
          {videoPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
        </button>

        {/* Transición elegante hacia la siguiente sección */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-8 sm:h-10 bg-gradient-to-b from-transparent to-[#E8E2D5]"
        />
      </section>

      {/* SECCIÓN 02 — SOBRE NOSOTROS */}
      <section
        id="sobre-nosotros"
        aria-labelledby="sobre-nosotros-heading"
        className="py-12 sm:py-16 lg:py-28 bg-[#E8E2D5] text-[#063F3A] relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6 flex flex-col justify-center space-y-4 sm:space-y-5"
            >
              <div className="flex items-center gap-3 text-xs font-bold tracking-[0.18em] uppercase text-[#173D59]">
                <svg
                  width="24"
                  height="12"
                  viewBox="0 0 24 12"
                  fill="none"
                  aria-hidden="true"
                  className="text-[#173D59]"
                >
                  <path
                    d="M1 11C4.5 4 8.5 4 12 11C15.5 4 19.5 4 23 11"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
                <span>Sobre nosotros</span>
              </div>

              <h2
                id="sobre-nosotros-heading"
                className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#063F3A] text-balance"
              >
                MUCHO MÁS QUE SUSHI.
              </h2>

              <div className="space-y-3 sm:space-y-4 text-sm sm:text-base lg:text-lg text-[#063F3A]/85 leading-relaxed">
                <p>
                  En URUMI queremos que cada visita sea una oportunidad para descubrir nuevos
                  sabores y disfrutar de la gastronomía asiática.
                </p>
                <p>
                  Situado en Berango, URUMI reúne una amplia variedad de propuestas gastronómicas en
                  un concepto de buffet pensado para disfrutar en compañía.
                </p>
                <p>
                  Desde sushi y especialidades japonesas hasta arroces, noodles y dim sum, nuestra
                  propuesta invita a explorar diferentes sabores en un mismo lugar.
                </p>
                <p className="font-medium text-[#063F3A]">
                  Ven con tu familia, amigos o pareja y descubre una experiencia gastronómica
                  diferente en Bizkaia.
                </p>
              </div>

              <div className="pt-1 sm:pt-2">
                <Link
                  to="/urumi"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#173D59] hover:text-[#075B53] border-b border-[#173D59]/35 pb-1 transition-colors"
                >
                  <span>Conoce URUMI Berango</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[480px] rounded-sm overflow-hidden border border-[#063F3A]/15 shadow-sm">
                <SafeImage
                  src={ASSETS.realDiningToast}
                  alt="Experiencia gastronómica en mesa en URUMI Berango con sushi y platos asiáticos"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 03 — TIPOS DE MENÚS Y PRECIOS */}
      <MenuTiersSection />

      {/* SECCIÓN 04 — ESPACIOS Y COCINA */}
      <section
        id="espacios-cocina"
        aria-labelledby="universo-urumi-heading"
        className="py-12 sm:py-16 lg:py-28 bg-washi-petrol text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8 sm:mb-12 lg:mb-16">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#E8E2D5] mb-2.5">
              El restaurante
            </p>
            <h2
              id="universo-urumi-heading"
              className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance"
            >
              DESCUBRE EL UNIVERSO URUMI.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
            {/* Bloque ESPACIOS */}
            <article className="bg-[#063F3A]/85 border border-white/15 rounded-sm overflow-hidden flex flex-col">
              <div className="aspect-[16/10] w-full">
                <SafeImage
                  src={ASSETS.realInteriorSalon}
                  alt="Salón interior real de URUMI Berango con mesas amplias, celosías y luminarias"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5 sm:p-9 flex-1 flex flex-col justify-between space-y-5 sm:space-y-6">
                <div className="space-y-2.5 sm:space-y-3">
                  <div className="text-xs font-bold tracking-[0.16em] uppercase text-[#E8E2D5]">
                    01 · Espacios
                  </div>
                  <h3 className="text-xl sm:text-3xl font-bold text-white">
                    DESCUBRE LOS ESPACIOS DE URUMI.
                  </h3>
                  <p className="text-sm sm:text-base text-[#E8E2D5]/85 leading-relaxed">
                    Un espacio pensado para disfrutar de la gastronomía asiática en buena compañía.
                    En URUMI encontrarás un amplio entorno de restauración en Berango, con
                    instalaciones preparadas para comidas y cenas con familia, amigos o grupos,
                    además de parking gratuito para que llegar sea todavía más cómodo.
                  </p>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-4 sm:pt-5 border-t border-white/15 text-xs">
                  <div>
                    <dt className="uppercase tracking-wider text-white/65">Ubicación</dt>
                    <dd className="mt-1 font-semibold text-white">
                      Landaida Goikoa · Berango
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wider text-white/65">Comodidad</dt>
                    <dd className="mt-1 font-semibold text-[#E8E2D5]">
                      Parking gratuito y acceso para grupos
                    </dd>
                  </div>
                </dl>
              </div>
            </article>

            {/* Bloque COCINA */}
            <article className="bg-[#063F3A]/85 border border-white/15 rounded-sm overflow-hidden flex flex-col">
              <div className="aspect-[16/10] w-full">
                <SafeImage
                  src={ASSETS.realPlatosSpread}
                  alt="Presentación real de sushi, uramaki, especialidades de carne y platos asiáticos en URUMI"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5 sm:p-9 flex-1 flex flex-col justify-between space-y-5 sm:space-y-6">
                <div className="space-y-2.5 sm:space-y-3">
                  <div className="text-xs font-bold tracking-[0.16em] uppercase text-[#E8E2D5]">
                    02 · Cocina
                  </div>
                  <h3 className="text-xl sm:text-3xl font-bold text-white">
                    UNA PROPUESTA GASTRONÓMICA LLENA DE VARIEDAD.
                  </h3>
                  <p className="text-sm sm:text-base text-[#E8E2D5]/85 leading-relaxed">
                    Nuestra oferta reúne más de 200 propuestas de la cocina asiática. Descubre
                    sushi, arroces, noodles, dim sum y otros platos pedidos en rondas cómodamente
                    desde tu mesa para disfrutar siempre al punto.
                  </p>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-4 sm:pt-5 border-t border-white/15 text-xs">
                  <div>
                    <dt className="uppercase tracking-wider text-white/65">Variedad anunciada</dt>
                    <dd className="mt-1 font-semibold text-white">Más de 200 platos</dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wider text-white/65">Dinámica en mesa</dt>
                    <dd className="mt-1 font-semibold text-[#E8E2D5]">
                      Pedido por rondas en mesa
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECCIÓN 05 — NUESTROS PLATOS (4 destacados + CTA al menú completo) */}
      <section
        id="nuestros-platos"
        aria-labelledby="nuestros-platos-heading"
        className="py-12 sm:py-16 lg:py-28 bg-[#F5F2EB] text-[#063F3A]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#173D59] mb-2">
                Propuesta gastronómica
              </p>
              <h2
                id="nuestros-platos-heading"
                className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#063F3A] text-balance"
              >
                CONOCE NUESTROS MEJORES PLATOS.
              </h2>
              <p className="mt-2.5 text-sm sm:text-lg text-[#063F3A]/80">
                Una selección de nuestras más de 200 propuestas de sushi y cocina asiática.
              </p>
            </div>

            <Link
              to="/menu"
              className="hidden lg:inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#075B53] text-white text-xs font-bold tracking-[0.12em] uppercase rounded-sm hover:bg-[#173D59] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>CONSULTA NUESTRO MENÚ COMPLETO</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 4 tarjetas destacadas en fila (2x2 en móvil, 4 en escritorio) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {highlightDishes.map((dish) => (
              <article
                key={dish.id}
                className="group bg-white border border-[#063F3A]/12 rounded-sm overflow-hidden hover:border-[#173D59]/40 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <SafeImage
                    src={dish.image}
                    alt={dish.imageAlt}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 sm:p-5">
                  <div className="text-[10px] sm:text-xs font-semibold tracking-[0.12em] uppercase text-[#173D59] truncate">
                    {dish.category}
                  </div>
                  <h3 className="mt-1 text-sm sm:text-base font-bold text-[#063F3A] leading-snug">
                    {dish.name}
                  </h3>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-7 lg:hidden">
            <Link
              to="/menu"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#075B53] text-white text-xs font-bold tracking-[0.12em] uppercase rounded-sm hover:bg-[#173D59] transition-colors duration-150"
            >
              <span>CONSULTA NUESTRO MENÚ COMPLETO</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECCIÓN 06 — TESTIMONIO */}
      <TestimonialSection />

      {/* SECCIÓN 07 — RESERVA */}
      <ReservationSection />

      {/* SECCIÓN 08 — BLOG EN CARRUSEL */}
      <BlogCarousel />

      {/* SECCIÓN 09 — GALERÍA FOTOGRÁFICA */}
      <GalleryCarousel />

      {/* PREGUNTAS FRECUENTES SEO */}
      <FaqSection />
    </div>
  );
}
