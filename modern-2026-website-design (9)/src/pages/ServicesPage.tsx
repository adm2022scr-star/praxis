import PageHero from "../components/PageHero";
import CTA from "../components/CTA";
import { useReveal } from "../hooks/useReveal";
import { useContent } from "../content/ContentContext";
import { useQuoteModal } from "../components/contact/QuoteModalContext";

export default function ServicesPage() {
  useReveal();
  const { services } = useContent();
  const { openModal } = useQuoteModal();

  return (
    <>
      <PageHero title={services.titulo} subtitle={services.subtitulo} />

      {/* Grid de servicios */}
      <section className="bg-navy-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="reveal text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-500">
              Lo que hacemos
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-navy-900 sm:text-3xl">
              Soluciones a la medida de tu municipio
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 bg-gold-500" />
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.servicios.map((s, i) => (
              <div
                key={i}
                className="reveal group flex flex-col rounded-2xl bg-white p-7 shadow-[0_10px_30px_rgba(16,26,47,0.06)] transition-all hover:-translate-y-1.5 hover:shadow-xl"
                data-delay={(i % 4) * 80}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-navy-50 text-3xl ring-1 ring-navy-100 transition-colors group-hover:bg-gold-500 group-hover:ring-gold-500">
                  {s.icon}
                </div>
                <h3 className="mt-5 font-display text-base font-bold leading-snug text-navy-900">
                  {s.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-500">{s.desc}</p>
                <button
                  onClick={() => openModal(s.title)}
                  className="mt-5 inline-flex items-center gap-1.5 self-start text-xs font-bold text-gold-500 transition-colors hover:text-gold-600"
                >
                  Solicitar cotización <span>→</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="reveal text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-500">
              Nuestro proceso
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-navy-900 sm:text-3xl">
              Metodología clara, resultados medibles
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 bg-gold-500" />
          </div>

          <div className="relative mt-16 grid gap-8 md:grid-cols-4">
            <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent md:block" />
            {services.proceso.map((p, i) => (
              <div key={i} className="reveal relative text-center" data-delay={i * 120}>
                <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-900 font-display text-2xl font-bold text-gold-400 shadow-lg">
                  {p.n}
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-navy-900">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-500">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
