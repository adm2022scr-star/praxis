import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import { useQuoteModal } from "./contact/QuoteModalContext";

type NavLink = { label: string } & ({ to: string } | { section: string });

const links: NavLink[] = [
  { label: "Inicio", to: "/" },
  { label: "Nosotros", to: "/nosotros" },
  { label: "Servicios", to: "/servicios" },
  { label: "Blog", to: "/blog" },
  { label: "Clientes", section: "clientes" },
  { label: "Contacto", section: "contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { openModal } = useQuoteModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Navega a una sección del Home (funciona desde cualquier página)
  const goToSection = (id: string) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isActive = (to: string) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  const linkClasses = (active: boolean) =>
    `relative text-[0.8rem] font-semibold uppercase tracking-wide transition-colors hover:text-gold-500 ${
      active ? "text-navy-900" : "text-navy-500"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-all duration-300 ${
        scrolled ? "shadow-md shadow-navy-900/5" : "shadow-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 lg:px-8">
        <Link to="/" aria-label="PRAXIS inicio" onClick={() => setOpen(false)}>
          <Logo variant="dark" className="h-10 sm:h-12" />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((l) =>
            "to" in l ? (
              <Link key={l.label} to={l.to} className={linkClasses(isActive(l.to))}>
                {l.label}
                {isActive(l.to) && (
                  <span className="absolute -bottom-2 left-0 h-0.5 w-full bg-gold-500" />
                )}
              </Link>
            ) : (
              <button
                key={l.label}
                onClick={() => goToSection(l.section)}
                className={linkClasses(false)}
              >
                {l.label}
              </button>
            )
          )}
        </div>

        <button
          onClick={() => openModal("Consulta desde el menú")}
          className="hidden rounded-md bg-gold-500 px-6 py-2.5 text-[0.72rem] font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-gold-600 lg:inline-block"
        >
          Contáctanos
        </button>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-navy-900 lg:hidden"
          aria-label="Menú"
        >
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-6 bg-current transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-current transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
      </nav>

      <div
        className={`overflow-hidden border-t border-navy-100 bg-white transition-all duration-300 lg:hidden ${
          open ? "max-h-96" : "max-h-0 border-t-0"
        }`}
      >
        <div className="flex flex-col px-6 py-3">
          {links.map((l) =>
            "to" in l ? (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                className="border-b border-navy-100 py-3 text-left text-sm font-semibold uppercase tracking-wide text-navy-700 transition-colors hover:text-gold-500"
              >
                {l.label}
              </Link>
            ) : (
              <button
                key={l.label}
                onClick={() => goToSection(l.section)}
                className="border-b border-navy-100 py-3 text-left text-sm font-semibold uppercase tracking-wide text-navy-700 transition-colors hover:text-gold-500"
              >
                {l.label}
              </button>
            )
          )}
          <button
            onClick={() => { setOpen(false); openModal("Consulta desde el menú"); }}
            className="mt-4 rounded-md bg-gold-500 px-5 py-3 text-center text-xs font-bold uppercase tracking-wider text-white"
          >
            Contáctanos
          </button>
        </div>
      </div>
    </header>
  );
}
