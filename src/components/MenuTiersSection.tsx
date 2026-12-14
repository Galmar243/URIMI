import { motion } from 'motion/react';
import { MENU_TIERS } from '../data/menus';
import { BRAND } from '../data/brand';
import { ExternalLink, Clock, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface MenuTiersSectionProps {
  compactHeading?: boolean;
}

const BUFFET_HIGHLIGHTS = [
  'Más de 200 platos de cocina japonesa y asiática',
  'Pedido cómodo por rondas desde la mesa',
  'Parking gratuito en Landaida Goikoa',
];

export function MenuTiersSection({ compactHeading = false }: MenuTiersSectionProps) {
  return (
    <section
      id="menus"
      className="py-12 sm:py-16 lg:py-28 bg-white text-[#063F3A] border-t border-[#075B53]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#173D59] mb-2.5">
              Menús y tarifas de buffet
            </p>
            <h2
              className={`${
                compactHeading ? 'text-2xl sm:text-3xl' : 'text-2xl sm:text-4xl lg:text-5xl'
              } font-bold tracking-tight text-[#063F3A] text-balance`}
            >
              ELIGE TU EXPERIENCIA.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#063F3A]/80 leading-relaxed">
              Disfruta de la variedad gastronómica de URUMI con diferentes tarifas según el día y
              el horario de tu visita.
            </p>
          </div>

          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#173D59] hover:text-[#075B53] border-b border-[#173D59]/35 pb-1 transition-colors self-start lg:self-auto whitespace-nowrap"
          >
            <span>Explorar categorías de carta</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Tres tarjetas principales de menú */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {MENU_TIERS.map((tier, idx) => {
            const isFeatured = tier.id === 'fin-de-semana';
            return (
              <motion.article
                key={tier.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] },
                }}
                whileTap={{
                  scale: 0.995,
                  transition: { duration: 0.12, ease: [0.16, 1, 0.3, 1] },
                }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative flex flex-col justify-between rounded-sm p-6 sm:p-8 border transition-[background-color,border-color,box-shadow] duration-200 overflow-hidden ${
                  isFeatured
                    ? 'bg-[#063F3A] text-white border-[#063F3A] hover:border-[#173D59] hover:shadow-lg'
                    : 'bg-[#F5F2EB] hover:bg-white text-[#063F3A] border-[#075B53]/15 hover:border-[#075B53]/45 hover:shadow-md'
                }`}
              >
                {/* Línea superior animada en hover */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 inset-x-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200 ease-out ${
                    isFeatured ? 'bg-[#E8E2D5]' : 'bg-[#075B53]'
                  }`}
                />

                <div>
                  <div
                    className={`flex items-baseline justify-between gap-2 pb-3.5 border-b ${
                      isFeatured ? 'border-white/15' : 'border-[#075B53]/15'
                    }`}
                  >
                    <span
                      className={`text-xs font-bold tracking-wider tabular-nums ${
                        isFeatured ? 'text-[#E8E2D5]' : 'text-[#173D59]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-[11px] font-medium text-right ${
                        isFeatured ? 'text-[#E8E2D5]/80' : 'text-[#063F3A]/75'
                      }`}
                    >
                      {tier.daysLabel}
                    </span>
                  </div>

                  <h3
                    className={`mt-5 text-xl sm:text-2xl font-bold ${
                      isFeatured ? 'text-white' : 'text-[#063F3A]'
                    }`}
                  >
                    {tier.name}
                  </h3>

                  {/* Bloque destacado de precios */}
                  <div
                    className={`mt-4 py-4 border-y flex items-end justify-between gap-4 ${
                      isFeatured ? 'border-white/15' : 'border-[#075B53]/12'
                    }`}
                  >
                    <div>
                      <div
                        className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${
                          isFeatured ? 'text-[#E8E2D5]/80' : 'text-[#173D59]'
                        }`}
                      >
                        Tarifa adulto
                      </div>
                      <div
                        className={`mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums ${
                          isFeatured ? 'text-white' : 'text-[#075B53]'
                        }`}
                      >
                        {tier.adultPrice}
                      </div>
                    </div>

                    <div
                      className={`text-right pl-4 border-l ${
                        isFeatured ? 'border-white/15' : 'border-[#075B53]/12'
                      }`}
                    >
                      <div
                        className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${
                          isFeatured ? 'text-[#E8E2D5]/75' : 'text-[#063F3A]/65'
                        }`}
                      >
                        Infantil
                      </div>
                      <div
                        className={`mt-1 text-lg sm:text-xl font-bold tabular-nums ${
                          isFeatured ? 'text-[#E8E2D5]' : 'text-[#063F3A]'
                        }`}
                      >
                        {tier.childPrice}
                      </div>
                    </div>
                  </div>

                  {/* Horario + detalles */}
                  <div className="mt-5 space-y-4 text-xs sm:text-sm">
                    <div
                      className={`flex items-start gap-2.5 ${
                        isFeatured ? 'text-[#E8E2D5]' : 'text-[#063F3A]/85'
                      }`}
                    >
                      <Clock className="w-4 h-4 shrink-0 mt-0.5 opacity-80" aria-hidden="true" />
                      <span className="font-medium tabular-nums">{tier.schedule}</span>
                    </div>

                    <ul className="space-y-2 pt-1">
                      {BUFFET_HIGHLIGHTS.map((highlight) => (
                        <li
                          key={highlight}
                          className={`flex items-start gap-2 text-xs sm:text-sm ${
                            isFeatured ? 'text-white/85' : 'text-[#063F3A]/80'
                          }`}
                        >
                          <Check
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              isFeatured ? 'text-[#E8E2D5]' : 'text-[#075B53]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 pt-4">
                  <a
                    href={BRAND.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-bold tracking-[0.12em] uppercase rounded-sm transition-colors duration-150 ${
                      isFeatured
                        ? 'bg-[#E8E2D5] text-[#063F3A] hover:bg-white'
                        : 'bg-[#075B53] text-white hover:bg-[#173D59]'
                    }`}
                  >
                    <span>RESERVA TU MESA EN URUMI</span>
                    <ExternalLink
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
