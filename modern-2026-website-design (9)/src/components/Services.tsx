import { useContent } from "../content/ContentContext";

export default function Services() {
  const { home } = useContent();

  return (
    <section id="servicios" className="bg-navy-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="reveal text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-500">
            Nuestros servicios
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-navy-900 sm:text-3xl">
            {home.servicios_titulo}
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-gold-500" />
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
          {home.servicios.map((s, i) => (
            <div
              key={i}
              className="reveal group relative flex flex-col items-center px-2 text-center lg:border-r lg:border-navy-100 lg:last:border-r-0"
              data-delay={(i % 6) * 80}
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-3xl shadow-[0_8px_24px_rgba(16,26,47,0.08)] ring-1 ring-navy-100 transition-all group-hover:-translate-y-1.5 group-hover:ring-gold-500/40">
                {s.icon}
              </div>
              <h3 className="mt-5 text-sm font-bold leading-snug text-navy-900">{s.title}</h3>
              <p className="mt-2.5 text-xs leading-relaxed text-navy-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
