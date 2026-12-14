import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blog';
import { SafeImage } from '../components/SafeImage';
import { ReservationSection } from '../components/ReservationSection';
import { usePageMeta } from '../hooks/usePageMeta';

export function BlogPage() {
  usePageMeta({
    title: 'El Blog de URUMI | Sushi en Berango y Cultura Gastronómica Asiática',
    description:
      'Guías sobre dónde comer sushi en Berango, cómo funciona un buffet japonés, diferencias entre sushi, sashimi y nigiri y propuestas asiáticas en Bizkaia.',
  });

  const categories = ['Todos', ...Array.from(new Set(BLOG_ARTICLES.map((a) => a.category)))];
  const [selected, setSelected] = useState('Todos');

  const articles =
    selected === 'Todos'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.category === selected);

  return (
    <div>
      <section className="py-12 sm:py-16 lg:py-24 bg-washi-petrol text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-3 sm:space-y-4">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#E8E2D5]">
            Guías y artículos
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance">
            EL BLOG DE URUMI.
          </h1>
          <p className="text-sm sm:text-lg text-[#E8E2D5] leading-relaxed">
            Artículos sobre el universo del sushi, el funcionamiento de nuestro buffet asiático y
            planes gastronómicos en Berango y Uribe Kosta.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24 bg-white text-[#063F3A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filtrar artículos del blog"
            className="flex md:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 mb-8 sm:mb-12 pb-4 sm:pb-6 border-b border-[#063F3A]/15"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected === cat}
                onClick={() => setSelected(cat)}
                className={`px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-wider uppercase rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                  selected === cat
                    ? 'bg-[#075B53] text-white'
                    : 'bg-[#F5F2EB] border border-[#063F3A]/15 text-[#063F3A] hover:border-[#173D59]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col border border-[#063F3A]/12 rounded-sm overflow-hidden bg-[#F5F2EB]/45 hover:border-[#173D59]/40 transition-colors"
              >
                <Link
                  to={`/blog/${article.slug}`}
                  className="block aspect-[16/10] md:aspect-[4/3] overflow-hidden"
                >
                  <SafeImage
                    src={article.image}
                    alt={article.imageAlt}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </Link>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4 sm:space-y-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#173D59] font-medium">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#063F3A]/65">{article.readTime}</span>
                    </div>

                    <h2 className="mt-2 text-lg sm:text-xl font-bold text-[#063F3A] group-hover:text-[#075B53] transition-colors">
                      <Link to={`/blog/${article.slug}`}>{article.title}</Link>
                    </h2>

                    <p className="mt-2.5 text-sm text-[#063F3A]/80 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between border-t border-[#063F3A]/10">
                    <span className="text-[11px] text-[#063F3A]/60">{article.statusLabel}</span>
                    <Link
                      to={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] uppercase text-[#075B53] hover:text-[#173D59] transition-colors"
                    >
                      <span>LEER MÁS</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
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
