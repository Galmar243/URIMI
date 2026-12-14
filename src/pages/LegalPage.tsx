import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BRAND } from '../data/brand';
import { usePageMeta } from '../hooks/usePageMeta';

interface LegalPageProps {
  type: 'aviso' | 'privacidad' | 'cookies';
}

const LEGAL_COPY = {
  aviso: {
    title: 'Aviso Legal',
    description: 'Información legal y datos identificativos de URUMI Berango.',
    sections: [
      {
        heading: 'Datos identificativos del establecimiento',
        body: `Denominación comercial: ${BRAND.fullName}. Dirección: ${BRAND.address.full}. Teléfono de contacto: ${BRAND.phone}. Titularidad fiscal y datos registrales: PENDIENTE DE CONFIRMAR.`,
      },
      {
        heading: 'Objeto del sitio web',
        body: 'Este sitio web tiene carácter informativo sobre la actividad gastronómica de URUMI Berango y facilita el acceso a su sistema externo de reservas.',
      },
    ],
  },
  privacidad: {
    title: 'Política de Privacidad',
    description: 'Información sobre el tratamiento de datos personales en URUMI Berango.',
    sections: [
      {
        heading: 'Responsable del tratamiento',
        body: `El tratamiento de los datos facilitados a través de los canales de contacto corresponde al titular de ${BRAND.fullName} (${BRAND.address.full}). Los datos registrales completos figuran pendientes de confirmación oficial.`,
      },
      {
        heading: 'Reservas a través de plataforma externa',
        body: 'La gestión de reservas online se realiza mediante el proveedor externo enlazado desde los botones de reserva de esta web, sujeto a sus propias condiciones y política de privacidad.',
      },
    ],
  },
  cookies: {
    title: 'Política de Cookies',
    description: 'Información sobre el uso de cookies técnicas en el sitio web de URUMI Berango.',
    sections: [
      {
        heading: 'Uso de cookies',
        body: 'Este sitio web utiliza únicamente recursos técnicos necesarios para su correcta navegación y visualización. En caso de incorporarse cookies analíticas o de terceros en el futuro, se habilitará el panel de configuración y consentimiento correspondiente.',
      },
    ],
  },
};

export function LegalPage({ type }: LegalPageProps) {
  const content = LEGAL_COPY[type];

  usePageMeta({
    title: `${content.title} | URUMI Berango`,
    description: content.description,
  });

  return (
    <section className="py-16 lg:py-24 bg-white text-[#063F3A]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#173D59] hover:text-[#075B53] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Volver al inicio</span>
        </Link>

        <div className="space-y-2 border-b border-[#063F3A]/15 pb-6">
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#173D59]">
            Texto legal provisional
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#063F3A]">{content.title}</h1>
        </div>

        <div className="space-y-8">
          {content.sections.map((section) => (
            <div key={section.heading} className="space-y-2">
              <h2 className="text-xl font-bold text-[#063F3A]">{section.heading}</h2>
              <p className="text-base text-[#063F3A]/85 leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
