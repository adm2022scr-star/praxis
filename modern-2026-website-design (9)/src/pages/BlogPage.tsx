import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CTA from "../components/CTA";
import { useReveal } from "../hooks/useReveal";
import { useContent } from "../content/ContentContext";

export default function BlogPage() {
  useReveal();
  const { home } = useContent();

  return (
    <>
      <PageHero
        title="Noticias y Recursos"
        subtitle="Artículos y guías prácticas sobre gestión municipal y empresarial."
      />

      <section className="bg-navy-50 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {home.articulos.map((a, i) => (
              <Link
                key={i}
                to={`/blog/${a.slug}`}
                className="reveal group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(16,26,47,0.06)] transition-all hover:-translate-y-1.5 hover:shadow-xl"
                data-delay={(i % 3) * 100}
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={a.img}
                    alt={a.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="text-[0.68rem] font-semibold uppercase tracking-wider text-gold-500">
                    {a.tag}
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold leading-snug text-navy-900 group-hover:text-gold-600">
                    {a.title}
                  </h3>
                  <div className="mt-2 text-[0.68rem] text-navy-500">{a.date}</div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-500">{a.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-gold-500 transition-colors group-hover:text-gold-600">
                    Leer artículo <span>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
