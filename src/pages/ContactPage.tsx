import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Clock, Car, ExternalLink, CheckCircle2 } from 'lucide-react';
import { BRAND } from '../data/brand';
import { FaqSection } from '../components/FaqSection';
import { usePageMeta } from '../hooks/usePageMeta';

export function ContactPage() {
  usePageMeta({
    title: 'Contacto y Ubicación | URUMI Berango, Bizkaia',
    description:
      'Encuentra URUMI en Errementariena Kalea, 6 (Landaida Goikoa, Berango). Parking gratuito, teléfono 944 26 71 41, horarios publicados y reservas online.',
  });

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Por favor, completa nombre, correo electrónico y mensaje antes de enviar.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Introduce un correo electrónico válido.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div>
      <section className="py-12 sm:py-16 lg:py-24 bg-washi-petrol text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-3 sm:space-y-4">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#E8E2D5]">
            {BRAND.zoneNote}
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance">
            CONTACTO Y CÓMO LLEGAR.
          </h1>
          <p className="text-sm sm:text-lg text-[#E8E2D5] leading-relaxed">
            Estamos en Berango, Bizkaia, muy cerca de Getxo. Disponemos de parking gratuito y
            reservas online o por teléfono.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24 bg-[#F5F2EB] text-[#063F3A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Información del restaurante */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#063F3A]/15 rounded-sm p-6 sm:p-7 space-y-5 sm:space-y-6">
              <h2 className="text-2xl font-bold text-[#063F3A]">URUMI Berango</h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#075B53] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#173D59]">
                      Dirección
                    </div>
                    <p className="mt-1 font-medium text-[#063F3A]">{BRAND.address.street}</p>
                    <p className="text-[#063F3A]/80">
                      {BRAND.address.postalCode} {BRAND.address.city}, {BRAND.address.province}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#075B53] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#173D59]">
                      Teléfono
                    </div>
                    <a
                      href={BRAND.phoneHref}
                      className="mt-1 inline-block font-semibold text-[#063F3A] hover:text-[#075B53] tabular-nums"
                    >
                      {BRAND.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Car className="w-5 h-5 text-[#075B53] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#173D59]">
                      Aparcamiento
                    </div>
                    <p className="mt-1 font-medium text-[#063F3A]">{BRAND.parkingNote}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#075B53] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#173D59]">
                      Horario publicado
                    </div>
                    <p className="mt-1 font-medium text-[#063F3A] tabular-nums">
                      {BRAND.openingHoursSummary}
                    </p>
                    <p className="mt-1 text-xs text-[#063F3A]/65">{BRAND.openingHoursNote}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#063F3A]/10 flex flex-col gap-3">
                <a
                  href={BRAND.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#075B53] text-white text-xs font-bold tracking-[0.12em] uppercase rounded-sm hover:bg-[#173D59] transition-colors"
                >
                  <span>RESERVAR MESA ONLINE</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#063F3A]/25 text-[#063F3A] text-xs font-bold tracking-[0.12em] uppercase rounded-sm hover:bg-[#F5F2EB] transition-colors"
                >
                  <span>ABRIR EN GOOGLE MAPS</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Formulario de consulta general */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#063F3A]/15 rounded-sm p-7 sm:p-9">
              <h2 className="text-2xl font-bold text-[#063F3A]">Envíanos una consulta</h2>
              <p className="mt-2 text-sm text-[#063F3A]/75">
                Para reservas de mesa, utiliza el sistema directo de reservas online o llámanos al{' '}
                <a href={BRAND.phoneHref} className="font-semibold text-[#075B53] tabular-nums">
                  {BRAND.phone}
                </a>
                .
              </p>

              {submitted ? (
                <div className="mt-8 p-6 bg-[#F5F2EB] border border-[#075B53]/25 rounded-sm space-y-3">
                  <div className="flex items-center gap-2.5 text-[#075B53] font-bold">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <span>Consulta registrada correctamente</span>
                  </div>
                  <p className="text-sm text-[#063F3A]/85">
                    Gracias, {name}. Para atención inmediata o confirmación de mesa, te
                    recomendamos utilizar nuestro teléfono{' '}
                    <span className="font-semibold tabular-nums">{BRAND.phone}</span> o el sistema
                    de reservas online.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="text-xs font-bold tracking-[0.12em] uppercase text-[#173D59] hover:text-[#075B53]"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {error && (
                    <div
                      role="alert"
                      className="p-3.5 bg-red-50 border border-red-200 text-red-800 text-sm rounded-sm"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#063F3A] mb-1.5"
                      >
                        Nombre completo *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-[#063F3A]/25 rounded-sm text-sm text-[#063F3A] focus:outline-none focus:border-[#075B53] focus:ring-1 focus:ring-[#075B53]"
                        placeholder="Tu nombre"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#063F3A] mb-1.5"
                      >
                        Teléfono
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-[#063F3A]/25 rounded-sm text-sm text-[#063F3A] focus:outline-none focus:border-[#075B53] focus:ring-1 focus:ring-[#075B53]"
                        placeholder="Opcional"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#063F3A] mb-1.5"
                    >
                      Correo electrónico *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#063F3A]/25 rounded-sm text-sm text-[#063F3A] focus:outline-none focus:border-[#075B53] focus:ring-1 focus:ring-[#075B53]"
                      placeholder="nombre@correo.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#063F3A] mb-1.5"
                    >
                      Mensaje *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#063F3A]/25 rounded-sm text-sm text-[#063F3A] focus:outline-none focus:border-[#075B53] focus:ring-1 focus:ring-[#075B53]"
                      placeholder="Escribe aquí tu consulta..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-7 py-3.5 bg-[#075B53] text-white text-xs font-bold tracking-[0.12em] uppercase rounded-sm hover:bg-[#173D59] transition-colors"
                  >
                    Enviar consulta
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      <FaqSection />
    </div>
  );
}
