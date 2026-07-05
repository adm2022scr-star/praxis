import { useQuoteModal } from "./contact/QuoteModalContext";

export default function CTA() {
  const { openModal } = useQuoteModal();

  return (
    <section className="relative overflow-hidden bg-navy-900 py-16">
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 lg:flex-row lg:justify-between lg:px-8">
        <div className="reveal flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-gold-500 text-4xl text-gold-500">
            💬
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
              ¿Listo para <span className="text-gold-500">transformar</span> tu municipio?
            </h2>
            <p className="mt-2 max-w-md text-sm text-navy-100/60">
              Hablemos sobre cómo podemos ayudarte a lograr mejores resultados para tu comunidad.
            </p>
          </div>
        </div>

        <button
          onClick={() => openModal("Agenda una consulta")}
          className="reveal shrink-0 rounded-md bg-gold-500 px-8 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-black/20 transition-all hover:bg-gold-600"
          data-delay="100"
        >
          Agenda una consulta
        </button>
      </div>
    </section>
  );
}
