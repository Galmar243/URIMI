import { Link } from 'react-router-dom';
import { MapPin, Phone, ExternalLink } from 'lucide-react';
import { BRAND } from '../data/brand';
import { UrumiLogo } from './UrumiLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-washi-dark text-white border-t border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Columna marca y ubicación */}
          <div className="md:col-span-5 space-y-4 sm:space-y-5">
            <Link
              to="/"
              aria-label="URUMI Berango — Inicio"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8E2D5] rounded-sm"
            >
              <UrumiLogo variant="on-dark" size="footer" />
            </Link>

            <p className="text-sm leading-relaxed text-[#E8E2D5]/85 max-w-sm">
              Restaurante asiático buffet premium en Berango, Bizkaia. Una propuesta
              gastronómica pensada para disfrutar y compartir.
            </p>

            <div className="space-y-2.5 pt-1 text-sm text-white/90">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E8E2D5] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p>{BRAND.address.street}</p>
                  <p>
                    {BRAND.address.postalCode} {BRAND.address.city}, {BRAND.address.province}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#E8E2D5] shrink-0" aria-hidden="true" />
                <a
                  href={BRAND.phoneHref}
                  className="hover:text-[#E8E2D5] transition-colors tabular-nums"
                >
                  {BRAND.phone}
                </a>
              </div>

              <div className="pt-1">
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#E8E2D5] hover:text-white border-b border-[#E8E2D5]/40 pb-0.5 transition-colors"
                >
                  <span>Cómo llegar en Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Columna navegación */}
          <div className="md:col-span-3 space-y-3 sm:space-y-4">
            <h2 className="text-xs font-bold tracking-[0.16em] uppercase text-[#E8E2D5]">
              Navegación
            </h2>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2.5 text-sm">
              <li>
                <Link to="/menu" className="text-white/85 hover:text-white transition-colors">
                  Menú
                </Link>
              </li>
              <li>
                <Link to="/urumi" className="text-white/85 hover:text-white transition-colors">
                  URUMI
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-white/85 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="text-white/85 hover:text-white transition-colors">
                  Contacto
                </Link>
              </li>
              <li>
                <a
                  href={BRAND.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#E8E2D5] hover:text-white font-medium transition-colors"
                >
                  <span>Reservas</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Columna horarios y reservas */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-xs font-bold tracking-[0.16em] uppercase text-[#E8E2D5]">
              Horarios y reservas
            </h2>

            <div className="space-y-4">
              <dl className="divide-y divide-white/10 border-y border-white/10 text-xs sm:text-sm">
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="font-medium text-white/85">Lunes a sábado</dt>
                  <dd className="font-semibold text-white text-right tabular-nums">
                    13:00–16:30 · 20:00–23:30
                  </dd>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="font-medium text-white/85">Domingos</dt>
                  <dd className="font-semibold text-white text-right tabular-nums">
                    13:00–16:30 · 20:00–23:00
                  </dd>
                </div>
              </dl>

              <p className="text-xs text-[#E8E2D5]/75">
                Horarios orientativos. Recomendamos confirmar disponibilidad en festivos.
              </p>

              <a
                href={BRAND.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#E8E2D5] text-[#063F3A] text-xs font-bold tracking-[0.12em] uppercase rounded-sm hover:bg-white transition-colors"
              >
                <span>RESERVAR MESA</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Barra inferior legal */}
        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/70">
          <p>© {year} URUMI Berango. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/aviso-legal" className="hover:text-white transition-colors">
              Aviso legal
            </Link>
            <Link to="/privacidad" className="hover:text-white transition-colors">
              Política de privacidad
            </Link>
            <Link to="/cookies" className="hover:text-white transition-colors">
              Política de cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
