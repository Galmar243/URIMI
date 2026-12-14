import { Link } from 'react-router-dom';
import { MapPin, Phone, ExternalLink, ArrowRight, Car, Clock } from 'lucide-react';
import { ASSETS, BRAND } from '../data/brand';
import { SafeImage } from '../components/SafeImage';
import { UrumiLogo } from '../components/UrumiLogo';
import { GalleryCarousel } from '../components/GalleryCarousel';
import { ReservationSection } from '../components/ReservationSection';
import { FaqSection } from '../components/FaqSection';
import { usePageMeta } from '../hooks/usePageMeta';

export function UrumiPage() {
  usePageMeta({
    title: 'Sobre URUMI Berango | Restaurante Japonés y Buffet Asiático en Bizkaia',
    description:
      'Conoce URUMI Berango en Landaida Goikoa (Errementariena Kalea, 6): más de 200 platos de cocina asiática y sushi, parking gratuito y horarios publicados.',
  });

  return (
    <div>
      {/* Cabecera */}
      <section className="py-12 sm:py-16 lg:py-24 bg-washi-petrol text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#E8E2D5]">
              {BRAND.zoneNote} · Bizkaia
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance">
              MUCHO MÁS QUE SUSHI.
            </h1>
            <p className="text-sm sm:text-lg text-[#E8E2D5] leading-relaxed">
              En URUMI queremos que cada visita sea una oportunidad para descubrir nuevos sabores y
              disfrutar de la gastronomía asiática. Situado en Berango, reúne más de 200 propuestas
              en un concepto de buffet pensado para disfrutar en compañía.
            </p>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="p-6 sm:p-8 bg-[#063F3A] border border-white/15 rounded-sm space-y-4 sm:space-y-5 w-full max-w-md">
              <UrumiLogo variant="on-dark" size="hero" />
              <div className="space-y-2.5 text-sm text-[#E8E2D5]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0 mt-1" aria-hidden="true" />
                  <span>{BRAND.address.full}</span>
                </div>
                <div className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <a href={BRAND.phoneHref} className="hover:text-white transition-colors">
                    {BRAND.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Car className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{BRAND.parkingNote}</span>
                </div>
              </div>
              <div className="pt-2 grid grid-cols-2 gap-3">
                <a
                  href={BRAND.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#E8E2D5] text-[#063F3A] text-xs font-bold tracking-[0.12em] uppercase rounded-sm hover:bg-white transition-colors"
                >
                  <span>Reservar</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <Link
                  to="/contacto"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-white/25 text-white text-xs font-bold tracking-[0.12em] uppercase rounded-sm hover:bg-white/10 transition-colors"
                >
                  <span>Contacto</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Espacios y Cocina en detalle */}
      <section className="py-12 sm:py-16 lg:py-28 bg-white text-[#063F3A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 aspect-[16/10] rounded-sm overflow-hidden border border-[#063F3A]/15">
              <SafeImage
                src={ASSETS.realInteriorSalon}
                alt="Salón interior real de URUMI Berango con sillones mostaza, celosías y mesas"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 space-y-4">
              <div className="text-xs font-bold tracking-[0.16em] uppercase text-[#173D59]">
                01 · Espacios y comodidad
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#063F3A]">
                DESCUBRE LOS ESPACIOS DE URUMI.
              </h2>
              <p className="text-sm sm:text-base text-[#063F3A]/80 leading-relaxed">
                Situado en Errementariena Kalea, 6 (zona comercial de Landaida Goikoa, Berango),
                URUMI ofrece un amplio entorno de restauración preparado para comidas y cenas con
                familia, amigos o grupos, junto con parking gratuito para mayor comodidad de acceso
                desde Uribe Kosta, Getxo y Bilbao.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 lg:order-2 aspect-[16/10] rounded-sm overflow-hidden border border-[#063F3A]/15">
              <SafeImage
                src={ASSETS.realPlatosSpread}
                alt="Platos reales servidos en URUMI Berango con sushi, uramaki y especialidades"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 lg:order-1 space-y-4">
              <div className="text-xs font-bold tracking-[0.16em] uppercase text-[#173D59]">
                02 · Cocina y dinámica
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#063F3A]">
                MÁS DE 200 PROPUESTAS PARA EXPLORAR.
              </h2>
              <p className="text-sm sm:text-base text-[#063F3A]/80 leading-relaxed">
                Nuestra oferta reúne sushi y uramaki, nigiri, sashimi, dim sum, gyozas, tempura,
                arroces, fideos y especialidades calientes. El servicio permite solicitar platos por
                rondas desde la propia mesa para disfrutar cada propuesta recién preparada.
              </p>
              <div className="pt-2">
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#075B53] hover:text-[#173D59] border-b border-[#075B53]/35 pb-1 transition-colors"
                >
                  <span>Consultar el menú completo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Horarios publicados */}
      <section className="py-12 sm:py-16 bg-[#F5F2EB] text-[#063F3A] border-t border-[#063F3A]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase text-[#173D59] mb-2">
            <Clock className="w-4 h-4" aria-hidden="true" />
            <span>Horarios publicados</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#063F3A] mb-6">
            HORARIO SEMANAL DE APERTURA.
          </h2>
          <div className="bg-white border border-[#063F3A]/15 rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#063F3A] text-white text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 font-semibold">Día</th>
                  <th className="py-3 px-4 font-semibold">Mediodía</th>
                  <th className="py-3 px-4 font-semibold">Noche</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#063F3A]/10 tabular-nums">
                {BRAND.weeklySchedule.map((row) => (
                  <tr key={row.day} className="hover:bg-[#F5F2EB]/60">
                    <td className="py-3 px-4 font-semibold text-[#063F3A]">{row.day}</td>
                    <td className="py-3 px-4 text-[#063F3A]/85">{row.lunch}</td>
                    <td className="py-3 px-4 text-[#063F3A]/85">{row.dinner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[#063F3A]/70">{BRAND.openingHoursNote}</p>
        </div>
      </section>

      <GalleryCarousel />
      <FaqSection />
      <ReservationSection />
    </div>
  );
}
