import PageHero from "../components/PageHero";
import CTA from "../components/CTA";
import { useReveal } from "../hooks/useReveal";
import { useContent } from "../content/ContentContext";

export default function AboutPage() {
  useReveal();
  const { about } = useContent();

  return (
    <>
      <PageHero title={about.titulo} subtitle={about.subtitulo} />

      {/* Nuestra Historia */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="reveal font-display text-2xl font-bold text-navy-900 sm:text-3xl">
            {about.historia_titulo}
          </h2>
          <div className="reveal mx-auto mt-4 h-1 w-16 bg-gold-500" />
          <p className="reveal mt-6 text-base leading-relaxed text-navy-500" data-delay="100">
            {about.historia_texto}
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-8 px-6 sm:grid-cols-3 lg:px-8">
          {about.historia_stats.map((s, i) => (
            <div key={i} className="reveal flex flex-col items-center text-center" data-delay={i * 100}>
              <div className="flex h-16 w-16 items-center justify-center rounded-full text-3xl ring-2 ring-gold-500/50">
                {s.icon}
              </div>
              <div className="mt-4 font-display text-3xl font-bold text-navy-900">{s.value}</div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-navy-500">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="bg-navy-50 py-20 lg:py-24">
        <div className="mx-auto grid max-w-5xl gap-8 px-6 md:grid-cols-2 lg:px-8">
          {[
            { icon: "🎯", title: "Misión", text: about.mision },
            { icon: "🔭", title: "Visión", text: about.vision },
          ].map((c, i) => (
            <div
              key={c.title}
              className="reveal rounded-2xl bg-white p-8 text-center shadow-[0_10px_30px_rgba(16,26,47,0.06)]"
              data-delay={i * 120}
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full text-3xl ring-2 ring-gold-500/50">
                {c.icon}
              </div>
              <h3 className="mt-5 font-display text-xl font-bold uppercase tracking-wide text-navy-900">
                {c.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-navy-500">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Nuestros Valores */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h2 className="reveal text-center font-display text-2xl font-bold text-navy-900 sm:text-3xl">
            Nuestros Valores
          </h2>
          <div className="reveal mx-auto mt-4 h-1 w-16 bg-gold-500" />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {about.valores.map((v, i) => (
              <div
                key={i}
                className="reveal group rounded-2xl border border-navy-100 bg-navy-50/50 p-8 text-center transition-all hover:-translate-y-1 hover:border-gold-500/40 hover:bg-white hover:shadow-lg"
                data-delay={(i % 3) * 100}
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl shadow-sm ring-1 ring-navy-100 transition-colors group-hover:ring-gold-500/40">
                  {v.icon}
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-navy-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-500">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nuestro Equipo */}
      <section className="bg-navy-50 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h2 className="reveal text-center font-display text-2xl font-bold text-navy-900 sm:text-3xl">
            Nuestro Equipo
          </h2>
          <div className="reveal mx-auto mt-4 h-1 w-16 bg-gold-500" />

          <div className="mx-auto mt-14 grid max-w-2xl gap-6 sm:grid-cols-2">
            {about.equipo.map((m, i) => (
              <div
                key={i}
                className="reveal overflow-hidden rounded-2xl bg-white text-center shadow-[0_10px_30px_rgba(16,26,47,0.06)]"
                data-delay={i * 100}
              >
                <div className="flex h-40 items-center justify-center bg-gradient-to-br from-navy-800 to-navy-900">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-600 font-display text-2xl font-bold text-navy-950">
                    {m.initials}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-bold text-navy-900">{m.name}</h3>
                  <p className="mt-1 text-xs text-navy-500">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
