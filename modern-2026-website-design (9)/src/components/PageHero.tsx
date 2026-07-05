import { useContent } from "../content/ContentContext";

interface PageHeroProps {
  title: string;
  subtitle?: string;
}

/** Banner interno con la misma estética chevron del inicio. */
export default function PageHero({ title, subtitle }: PageHeroProps) {
  const { home } = useContent();
  return (
    <section className="relative bg-navy-900 pt-[68px]">
      <div className="relative mx-auto grid max-w-[1600px] lg:grid-cols-2">
        <div className="relative z-20 flex items-center bg-navy-900 px-6 py-16 sm:px-10 lg:py-24 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16">
          <div className="reveal max-w-xl">
            <h1 className="font-display text-3xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            {subtitle && (
              <>
                <div className="mt-5 h-1 w-20 bg-gold-500" />
                <p className="mt-5 max-w-md text-base leading-relaxed text-navy-100/70">
                  {subtitle}
                </p>
              </>
            )}
          </div>
        </div>

        <div className="relative min-h-[200px] lg:min-h-full">
          <img
            src={home.hero_imagen}
            alt="Ciudad de México"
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
          <div className="absolute inset-0 bg-navy-900/30 lg:hidden" />
        </div>
      </div>
    </section>
  );
}
