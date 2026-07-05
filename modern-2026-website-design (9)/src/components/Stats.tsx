import { useContent } from "../content/ContentContext";

export default function Stats() {
  const { home } = useContent();

  return (
    <section className="relative bg-navy-900">
      <div
        className="absolute -bottom-3 left-1/2 z-10 h-6 w-6 -translate-x-1/2 bg-gold-500"
        style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
      />
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid items-center gap-8 divide-navy-500/40 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
          {home.stats.map((s, i) => (
            <div key={i} className="reveal flex items-center justify-center gap-4" data-delay={i * 100}>
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full ring-2 ring-gold-500/60 text-2xl text-gold-400">
                {s.icon}
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-white">{s.value}</div>
                <div className="text-[0.68rem] font-semibold uppercase tracking-wider text-navy-100/60">
                  {s.label}
                </div>
              </div>
            </div>
          ))}
          <div className="reveal flex items-center justify-center gap-4 lg:justify-start lg:pl-8" data-delay="300">
            <div className="text-4xl">🤝</div>
            <div className="text-xs font-bold uppercase leading-tight tracking-wider text-navy-100/70">
              Comprometidos con
              <br />
              <span className="text-gold-400">mejores resultados</span>
              <br />
              para tu comunidad
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
