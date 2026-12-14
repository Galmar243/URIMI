import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, ExternalLink, Phone, ArrowRight, MapPin } from 'lucide-react';
import { BRAND } from '../data/brand';
import { UrumiLogo } from './UrumiLogo';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1 text-sm font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8E2D5] rounded-xs ${
      isActive
        ? 'text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#E8E2D5]'
        : 'text-white/85 hover:text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#E8E2D5] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-150 after:origin-left'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 border-b border-white/15 ${
        scrolled || mobileOpen ? 'bg-[#063F3A]/98 backdrop-blur-md shadow-md' : 'bg-[#075B53]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[74px] flex items-center justify-between gap-3 sm:gap-8">
        {/* Zona 1: Logotipo original URUMI */}
        <Link
          to="/"
          aria-label="URUMI Berango — Ir al inicio"
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8E2D5] rounded-sm"
        >
          <UrumiLogo variant="on-dark" size="header" />
        </Link>

        {/* Zona 2: Navegación principal escritorio */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 lg:gap-10"
        >
          <NavLink to="/menu" className={navLinkClass}>
            MENÚ
          </NavLink>
          <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
          <NavLink to="/urumi" className={navLinkClass}>
            URUMI
          </NavLink>
          <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
          <NavLink to="/blog" className={navLinkClass}>
            BLOG
          </NavLink>
        </nav>

        {/* Zona 3: Botón RESERVAR + Hamburguesa móvil */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={BRAND.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 sm:py-2.5 bg-[#E8E2D5] text-[#063F3A] text-[11px] sm:text-xs font-bold tracking-[0.1em] sm:tracking-[0.12em] uppercase rounded-sm hover:bg-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>RESERVAR</span>
            <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:bg-white/10 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8E2D5]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable animado */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#063F3A] border-t border-white/15 px-4 pt-3 pb-6 space-y-5 shadow-xl"
          >
            <nav aria-label="Menú móvil" className="flex flex-col divide-y divide-white/10">
              {[
                { label: 'Inicio', to: '/' },
                { label: 'Menú', to: '/menu' },
                { label: 'URUMI', to: '/urumi' },
                { label: 'Blog', to: '/blog' },
                { label: 'Contacto', to: '/contacto' },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3.5 px-2 text-sm font-bold tracking-[0.14em] uppercase transition-colors ${
                      isActive ? 'text-[#E8E2D5]' : 'text-white/90 hover:text-white'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 opacity-60" aria-hidden="true" />
                </NavLink>
              ))}
            </nav>

            <div className="pt-2 space-y-3">
              <a
                href={BRAND.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#E8E2D5] text-[#063F3A] text-xs font-bold tracking-[0.14em] uppercase rounded-sm hover:bg-white transition-colors"
              >
                <span>RESERVAR MESA ONLINE</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-3 py-3 border border-white/25 text-white text-xs font-semibold rounded-sm hover:bg-white/10 transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{BRAND.phone}</span>
                </a>

                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-3 py-3 border border-white/25 text-[#E8E2D5] text-xs font-semibold rounded-sm hover:bg-white/10 transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Cómo llegar</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
