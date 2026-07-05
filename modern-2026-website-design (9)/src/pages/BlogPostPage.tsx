import { Link, useParams } from "react-router-dom";
import CTA from "../components/CTA";
import ArticleBody from "../components/ArticleBody";
import { useReveal } from "../hooks/useReveal";
import { useContent } from "../content/ContentContext";
import { useQuoteModal } from "../components/contact/QuoteModalContext";

export default function BlogPostPage() {
  useReveal();
  const { slug } = useParams();
  const { home } = useContent();
  const { openModal } = useQuoteModal();

  const article = home.articulos.find((a) => a.slug === slug);

  // Otros artículos para "Sigue leyendo"
  const others = home.articulos.filter((a) => a.slug !== slug).slice(0, 2);

  if (!article) {
    return (
      <section className="bg-white pt-32 pb-24 text-center">
        <div className="mx-auto max-w-xl px-6">
          <h1 className="font-display text-2xl font-bold text-navy-900">Artículo no encontrado</h1>
          <p className="mt-4 text-navy-500">El artículo que buscas no existe o fue movido.</p>
          <Link
            to="/blog"
            className="mt-8 inline-block rounded-md bg-gold-500 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-gold-600"
          >
            Ver todos los artículos
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Encabezado del artículo */}
      <section className="relative bg-navy-900 pt-28 pb-16 lg:pt-36">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="relative mx-auto max-w-3xl px-6 lg:px-8">
          <Link
            to="/blog"
            className="reveal inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-400 transition-colors hover:text-gold-300"
          >
            <span>←</span> Volver al blog
          </Link>
          <span className="reveal mt-6 inline-block rounded-full bg-gold-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-400">
            {article.tag}
          </span>
          <h1 className="reveal mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl" data-delay="100">
            {article.title}
          </h1>
          <p className="reveal mt-4 text-sm text-navy-100/60" data-delay="150">
            Publicado el {article.date}
          </p>
        </div>
      </section>

      {/* Cuerpo del artículo */}
      <article className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="reveal mb-10 overflow-hidden rounded-2xl">
            <img src={article.img} alt={article.title} className="h-64 w-full object-cover sm:h-80" />
          </div>
          <div className="reveal" data-delay="100">
            <ArticleBody content={article.content || article.excerpt} />
          </div>

          {/* Compartir / volver */}
          <div className="mt-12 flex items-center justify-between border-t border-navy-100 pt-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-gold-500 transition-colors hover:text-gold-600"
            >
              <span>←</span> Más artículos
            </Link>
            <button
              onClick={() => openModal("Consulta desde el blog")}
              className="rounded-md bg-gold-500 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-gold-600"
            >
              Contáctanos
            </button>
          </div>
        </div>
      </article>

      {/* Sigue leyendo */}
      {others.length > 0 && (
        <section className="bg-navy-50 py-16 lg:py-20">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <h2 className="reveal font-display text-xl font-bold uppercase tracking-wide text-navy-900">
              Sigue leyendo
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {others.map((a, i) => (
                <Link
                  key={i}
                  to={`/blog/${a.slug}`}
                  className="reveal group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(16,26,47,0.06)] transition-all hover:-translate-y-1 hover:shadow-xl"
                  data-delay={i * 120}
                >
                  <div className="h-40 overflow-hidden">
                    <img src={a.img} alt={a.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <div className="text-[0.68rem] text-navy-500">{a.date} • {a.tag}</div>
                    <h3 className="mt-2 text-sm font-bold leading-snug text-navy-900 group-hover:text-gold-600">{a.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA />
    </>
  );
}
