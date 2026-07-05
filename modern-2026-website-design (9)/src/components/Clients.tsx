import { useRef } from "react";
import { useContent } from "../content/ContentContext";

function Crest() {
  return (
    <svg viewBox="0 0 64 72" className="h-14 w-14 text-navy-700" fill="none">
      <path
        d="M32 2 L60 12 V38 C60 54 48 64 32 70 C16 64 4 54 4 38 V12 Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M32 12 L50 19 V38 C50 48 42 55 32 60 C22 55 14 48 14 38 V19 Z"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
      />
      <circle cx="32" cy="34" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M32 27 v-4 M32 41 v4 M25 34 h-4 M39 34 h4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function Clients() {
  const { home } = useContent();
  const clients = home.clientes;
  const scroller = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    scroller.current?.scrollBy({ left: dir * 260, behavior: "smooth" });
  };

  return (
    <section id="clientes" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="reveal text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-500">
            Nuestros clientes
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-navy-900 sm:text-3xl">
            Gobiernos que confían en nuestro trabajo
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-gold-500" />
        </div>

        <div className="relative mt-14 flex items-center gap-3">
          <button
            onClick={() => scroll(-1)}
            aria-label="Anterior"
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500 text-gold-500 transition-colors hover:bg-gold-500 hover:text-white sm:flex"
          >
            ‹
          </button>

          <div
            ref={scroller}
            className="flex flex-1 gap-6 overflow-x-auto scroll-smooth pb-2"
            style={{ scrollbarWidth: "none" }}
          >
            {clients.map((c, i) => (
              <div
                key={i}
                className="group flex min-w-[150px] flex-1 flex-col items-center text-center"
              >
                <div className="grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:text-gold-500">
                  <Crest />
                </div>
                {c.sub && (
                  <div className="mt-3 text-[0.7rem] text-navy-500">{c.sub}</div>
                )}
                <div className="text-sm font-bold text-navy-900">{c.name}</div>
              </div>
            ))}
          </div>

          <button
            onClick={() => scroll(1)}
            aria-label="Siguiente"
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500 text-gold-500 transition-colors hover:bg-gold-500 hover:text-white sm:flex"
          >
            ›
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {[0, 1, 2, 3, 4].map((d) => (
            <span
              key={d}
              className={`h-2 rounded-full transition-all ${d === 0 ? "w-6 bg-gold-500" : "w-2 bg-navy-100"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
