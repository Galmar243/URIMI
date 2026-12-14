import { ExternalLink, Phone, MapPin } from 'lucide-react';
import { BRAND } from '../data/brand';

export function ReservationSection() {
  return (
    <section
      aria-labelledby="reserva-heading"
      className="py-12 sm:py-16 lg:py-28 bg-washi-petrol text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-seigaiha-subtle opacity-80 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#E8E2D5] mb-3">
          Reservas online
        </p>

        <h2
          id="reserva-heading"
          className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance"
        >
          TU MESA TE ESTÁ ESPERANDO.
        </h2>

        <p className="mt-4 text-sm sm:text-lg text-[#E8E2D5] max-w-2xl mx-auto leading-relaxed">
          ¿Te apetece disfrutar de una experiencia gastronómica asiática? Ven a descubrir URUMI
          BERANGO y disfruta de una amplia variedad de sushi y especialidades asiáticas. Reserva tu
          mesa y prepárate para descubrir nuevos sabores.
        </p>

        <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <a
            href={BRAND.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#E8E2D5] text-[#063F3A] text-sm font-bold tracking-[0.12em] uppercase rounded-sm hover:bg-white transition-colors duration-150 shadow-sm"
          >
            <span>RESERVAR MESA</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={BRAND.phoneHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 border border-white/30 text-white text-sm font-semibold tracking-[0.08em] uppercase rounded-sm hover:bg-white/10 transition-colors duration-150 tabular-nums"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{BRAND.phone}</span>
          </a>
        </div>

        <div className="mt-8 inline-flex items-center gap-2 text-xs text-[#E8E2D5]/85">
          <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{BRAND.address.full}</span>
        </div>
      </div>
    </section>
  );
}
