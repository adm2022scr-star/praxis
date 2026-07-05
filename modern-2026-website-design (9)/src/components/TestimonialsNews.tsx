import { Link } from "react-router-dom";
import { useContent } from "../content/ContentContext";

export default function TestimonialsNews() {
  const { home } = useContent();
  const testimonials = home.testimonios;
  const articles = home.articulos;

  return (
    <section id="soluciones" className="bg-navy-50 py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Testimonials */}
        <div className="reveal">
          <div className="text-center lg:text-left">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-500">
              Testimonios
            </span>
            <h2 className="mt-2 font-display text-xl font-bold uppercase tracking-wide text-navy-900 sm:text-2xl">
              Lo que dicen nuestros clientes
            </h2>
            <div className="mt-4 h-1 w-16 bg-gold-500 lg:mx-0 mx-auto" />
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="reveal flex flex-col rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(16,26,47,0.06)]"
                data-delay={i * 120}
              >
                <span className="font-display text-5xl leading-none text-gold-500">“</span>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-500">{t.quote}</p>
                <div className="mt-6">
                  <div className="text-sm font-bold text-navy-900">{t.name}</div>
                  <div className="text-xs text-navy-500">{t.role}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-center gap-2 lg:justify-start">
            {[0, 1, 2, 3].map((d) => (
              <span
                key={d}
                className={`h-2 rounded-full transition-all ${d === 0 ? "w-6 bg-gold-500" : "w-2 bg-navy-100"}`}
              />
            ))}
          </div>
        </div>

        {/* News */}
        <div className="reveal lg:border-l lg:border-navy-100 lg:pl-16" data-delay="150">
          <div className="text-center lg:text-left">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-500">
              Noticias y recursos
            </span>
            <h2 className="mt-2 font-display text-xl font-bold uppercase tracking-wide text-navy-900 sm:text-2xl">
              Artículos que te pueden interesar
            </h2>
            <div className="mt-4 h-1 w-16 bg-gold-500 lg:mx-0 mx-auto" />
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {articles.map((a, i) => (
              <Link
                key={i}
                to={`/blog/${a.slug}`}
                className="reveal group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(16,26,47,0.06)] transition-all hover:-translate-y-1 hover:shadow-xl"
                data-delay={i * 120}
              >
                <div className="h-36 overflow-hidden">
                  <img
                    src={a.img}
                    alt={a.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-sm font-bold leading-snug text-navy-900 group-hover:text-gold-600">{a.title}</h3>
                  <div className="mt-2 text-[0.68rem] text-navy-500">
                    {a.date} • {a.tag}
                  </div>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-navy-500">{a.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-gold-500 transition-colors group-hover:text-gold-600">
                    Leer más <span>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex justify-center lg:justify-start">
            <Link
              to="/blog"
              className="rounded-md border border-gold-500 px-6 py-2.5 text-[0.72rem] font-bold uppercase tracking-wider text-gold-500 transition-colors hover:bg-gold-500 hover:text-white"
            >
              Ver más artículos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
