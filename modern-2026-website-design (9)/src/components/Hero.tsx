import { Link } from "react-router-dom";
import { useContent } from "../content/ContentContext";

export default function Hero() {
  const { home, general } = useContent();

  const contactIcons = [
    { icon: "📞", label: "Llamar", href: `tel:${general.telefono_link}` },
    { icon: "✉️", label: "Correo", href: `mailto:${general.correo}` },
    { icon: "📍", label: "Ubicación", href: "#contacto" },
  ];

  return (
    <section id="inicio" className="relative bg-navy-900 pt-[68px]">
      <div className="relative mx-auto grid max-w-[1600px] lg:grid-cols-2">
        {/* Left: navy content */}
        <div className="relative z-20 bg-navy-900 px-6 py-16 sm:px-10 lg:py-24 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16">
          <div className="max-w-xl">
            <h1 className="reveal font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
              {home.hero_linea1}
              <br />
              <span className="text-gold-500">{home.hero_destacado}</span>
              <br />
              {home.hero_linea2}
            </h1>
            <div className="reveal mt-6 h-1 w-20 bg-gold-500" data-delay="100" />
            <p className="reveal mt-6 max-w-md text-[0.95rem] leading-relaxed text-navy-100/70" data-delay="150">
              {home.hero_descripcion}
            </p>

            <div className="reveal mt-9 flex flex-col gap-4 sm:flex-row" data-delay="250">
              <Link
                to="/servicios"
                className="inline-flex items-center justify-center rounded-md bg-gold-500 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-black/20 transition-all hover:bg-gold-600"
              >
                Nuestros servicios
              </Link>
              <Link
                to="/nosotros"
                className="group inline-flex items-center justify-center gap-2.5 rounded-md border border-white/25 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-gold-500 hover:text-gold-500"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-500 text-[8px] text-navy-950 transition-transform group-hover:scale-110">
                  ▶
                </span>
                Conoce más
              </Link>
            </div>
          </div>
        </div>

        {/* Right: city image with chevron overlay */}
        <div className="relative min-h-[280px] lg:min-h-full">
          <img
            src={home.hero_imagen}
            alt="Ciudad de México — Ángel de la Independencia"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-y-0 -left-1 z-10 hidden w-40 bg-navy-900 lg:block"
            style={{ clipPath: "polygon(0 0, 55% 0, 100% 50%, 55% 100%, 0 100%)" }}
          />
          <div
            className="absolute inset-y-0 left-[9.5rem] z-10 hidden w-3 bg-gold-500 lg:block"
            style={{ clipPath: "polygon(0 0, 55% 0, 100% 50%, 55% 100%, 0 100%)" }}
          />
          <div className="absolute inset-0 bg-navy-900/20 lg:hidden" />
        </div>

        {/* Floating contact icons */}
        <div className="absolute bottom-8 right-4 z-30 flex flex-col gap-px overflow-hidden rounded-lg shadow-xl lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2">
          {contactIcons.map((c) => (
            <a
              key={c.label}
              href={c.href}
              aria-label={c.label}
              className="flex h-12 w-12 items-center justify-center bg-gold-500 text-lg transition-colors hover:bg-gold-600"
            >
              {c.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
