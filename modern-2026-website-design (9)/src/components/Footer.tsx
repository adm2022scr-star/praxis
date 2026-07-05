import { Link } from "react-router-dom";
import Logo from "./Logo";
import { useContent } from "../content/ContentContext";

const quickLinks: { label: string; to: string }[] = [
  { label: "Inicio", to: "/" },
  { label: "Nosotros", to: "/nosotros" },
  { label: "Servicios", to: "/servicios" },
  { label: "Blog", to: "/blog" },
  { label: "Clientes", to: "/#clientes" },
  { label: "Contacto", to: "/#contacto" },
];
const services = [
  "Planes de Desarrollo Municipal",
  "Seguridad y Gobierno",
  "Manuales Administrativos",
  "Capacitación y Asesoría",
  "Documentos Institucionales",
  "Páginas Web Institucionales",
];

export default function Footer() {
  const { general } = useContent();
  const socials = [
    { label: "Facebook", icon: "f", href: general.facebook },
    { label: "LinkedIn", icon: "in", href: general.linkedin },
    { label: "YouTube", icon: "▶", href: general.youtube },
  ];

  return (
    <footer id="contacto" className="bg-navy-50 pt-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 pb-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-3">
            <Logo variant="dark" className="h-12" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-navy-500">
              {general.descripcion}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white transition-colors hover:bg-gold-500"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900">Enlaces rápidos</h4>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-navy-500 transition-colors hover:text-gold-500">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900">Servicios</h4>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <Link to="/servicios" className="text-sm text-navy-500 transition-colors hover:text-gold-500">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-navy-900">Contacto</h4>
            <ul className="mt-4 space-y-4 text-sm text-navy-500">
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-gold-500 shadow-sm">📞</span>
                <a href={`tel:${general.telefono_link}`} className="transition-colors hover:text-gold-500">{general.telefono}</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-gold-500 shadow-sm">📱</span>
                <a href={`tel:${general.telefono2_link}`} className="transition-colors hover:text-gold-500">{general.telefono2}</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-gold-500 shadow-sm">✉️</span>
                <a href={`mailto:${general.correo}`} className="transition-colors hover:text-gold-500">{general.correo}</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-gold-500 shadow-sm">📍</span>
                <span>{general.direccion}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-gold-500 shadow-sm">🕐</span>
                <span>{general.horario}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-navy-100 py-6 text-xs text-navy-500 sm:flex-row">
          <p>© {new Date().getFullYear()} PRAXIS Consultoría Municipal y Empresarial. Todos los derechos reservados.</p>
          <p className="flex items-center gap-6">
            <a href="#" className="transition-colors hover:text-gold-500">Aviso de Privacidad</a>
            <a href="#" className="transition-colors hover:text-gold-500">Términos y Condiciones</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
