import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-12 sm:py-16 lg:py-24 bg-white text-[#063F3A] border-t border-[#075B53]/10"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#173D59] mb-2">
            Información práctica
          </p>
          <h2
            id="faq-heading"
            className="text-2xl sm:text-4xl font-bold tracking-tight text-[#063F3A] text-balance"
          >
            PREGUNTAS FRECUENTES SOBRE URUMI BERANGO.
          </h2>
        </div>

        <div className="divide-y divide-[#063F3A]/15 border-y border-[#063F3A]/15">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left text-sm sm:text-base font-bold text-[#063F3A] hover:text-[#075B53] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D59]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#173D59] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-5 pr-8 text-sm sm:text-base text-[#063F3A]/80 leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
