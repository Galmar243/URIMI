import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blog';
import { SafeImage } from '../components/SafeImage';
import { ReservationSection } from '../components/ReservationSection';
import { usePageMeta } from '../hooks/usePageMeta';

export function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = BLOG_ARTICLES.find((item) => item.slug === slug);

  usePageMeta({
    title: article
      ? `${article.title} | El Blog de URUMI`
      : 'Artículo no encontrado | El Blog de URUMI',
    description: article
      ? article.excerpt
      : 'Consulta los artículos sobre sushi y gastronomía asiática en el blog de URUMI Berango.',
  });

  if (!article) {
    return (
      <section className="py-24 bg-white text-[#063F3A]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <h1 className="text-3xl font-bold">Artículo no encontrado</h1>
          <p className="text-[#063F3A]/75">
            El artículo que buscas no está disponible o ha cambiado de ruta.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#075B53] text-white text-xs font-bold tracking-[0.12em] uppercase rounded-sm hover:bg-[#173D59] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver al blog</span>
          </Link>
        </div>
      </section>
    );
  }

  const related = BLOG_ARTICLES.filter((item) => item.slug !== article.slug);

  return (
    <div>
      <article className="bg-white text-[#063F3A]">
        {/* Cabecera del artículo */}
        <header className="py-14 lg:py-20 bg-[#F5F2EB] border-b border-[#063F3A]/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#173D59] hover:text-[#075B53] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Volver al blog</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#173D59]">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#063F3A]/70">{article.statusLabel}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#063F3A] text-balance">
              {article.title}
            </h1>

            <p className="text-lg text-[#063F3A]/85 leading-relaxed">{article.excerpt}</p>
          </div>
        </header>

        {/* Fotografía principal */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 pt-10">
          <div className="aspect-[16/9] rounded-sm overflow-hidden border border-[#063F3A]/15">
            <SafeImage
              src={article.image}
              alt={article.imageAlt}
              priority
              containerClassName="w-full h-full"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Cuerpo editorial */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-2xl font-bold text-[#063F3A]">{section.heading}</h2>
              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx} className="text-base sm:text-lg text-[#063F3A]/85 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* Artículos relacionados */}
        <aside className="py-16 bg-[#F5F2EB] border-t border-[#063F3A]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#063F3A] mb-8">Sigue leyendo en URUMI</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/blog/${item.slug}`}
                  className="group bg-white border border-[#063F3A]/12 rounded-sm p-6 flex flex-col justify-between gap-4 hover:border-[#173D59]/40 transition-colors"
                >
                  <div>
                    <div className="text-xs font-medium text-[#173D59]">{item.category}</div>
                    <h3 className="mt-1.5 text-lg font-bold text-[#063F3A] group-hover:text-[#075B53] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#063F3A]/75">{item.excerpt}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] uppercase text-[#075B53]">
                    <span>LEER MÁS</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </article>

      <ReservationSection />
    </div>
  );
}
