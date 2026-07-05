import { useEffect, useState } from "react";
import { useQuoteModal } from "./QuoteModalContext";

const FORM_NAME = "cotizacion-praxis";

const serviceOptions = [
  "Planes de Desarrollo Municipal",
  "Seguridad y Gobierno (Bandos)",
  "Manuales Administrativos",
  "Gacetas Municipales",
  "Capacitación y Asesoría",
  "Documentos Institucionales",
  "Identidad Institucional",
  "Páginas Web Institucionales",
  "Consultoría Empresarial",
  "Otro / Consulta general",
];

type Status = "idle" | "sending" | "success" | "error";

// Codifica los datos como URL-encoded (requisito de Netlify Forms para envíos AJAX)
function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map((key) => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
    .join("&");
}

export default function QuoteModal() {
  const { open, subject, closeModal } = useQuoteModal();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        setStatus("idle");
        setErrorMsg("");
      }, 300);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const data: Record<string, string> = { "form-name": FORM_NAME };
    formData.forEach((value, key) => {
      data[key] = value.toString();
    });

    setStatus("sending");
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(data),
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg("No se pudo enviar. Intenta de nuevo o llámanos por teléfono.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Error de conexión. Revisa tu internet e intenta de nuevo.");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={closeModal} />

      <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
        {/* Encabezado */}
        <div className="relative overflow-hidden rounded-t-2xl bg-navy-900 px-7 py-6">
          <div className="absolute inset-0 grid-pattern opacity-40" />
          <button
            onClick={closeModal}
            aria-label="Cerrar"
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            ✕
          </button>
          <div className="relative">
            <h3 className="font-display text-xl font-bold text-white">Solicita tu cotización</h3>
            <p className="mt-1 text-sm text-navy-100/60">
              {subject ? `Tema: ${subject}` : "Cuéntanos qué necesitas"}
            </p>
          </div>
        </div>

        {/* Contenido */}
        <div className="p-7">
          {status === "success" ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-500/15 text-3xl text-gold-500">
                ✓
              </div>
              <h4 className="mt-5 font-display text-lg font-bold text-navy-900">
                ¡Solicitud enviada con éxito!
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-navy-500">
                Gracias por contactar a <strong>PRAXIS Consultoría Municipal y Empresarial</strong>.
                Hemos recibido tu solicitud y en breve un consultor se pondrá en contacto contigo
                con los detalles y una propuesta a la medida.
              </p>
              <button
                onClick={closeModal}
                className="mt-6 rounded-md bg-gold-500 px-7 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-gold-600"
              >
                Cerrar
              </button>
            </div>
          ) : (
            <form
              name={FORM_NAME}
              method="POST"
              data-netlify="true"
              netlify-honeypot="campo-trampa"
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {/* Campos ocultos requeridos por Netlify Forms */}
              <input type="hidden" name="form-name" value={FORM_NAME} />
              <input type="hidden" name="origen" value={subject} />
              {/* Honeypot anti-spam (oculto para el usuario) */}
              <p className="hidden">
                <label>
                  No llenar: <input name="campo-trampa" />
                </label>
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nombre completo" name="nombre" placeholder="Tu nombre" required />
                <Field label="Municipio / Empresa" name="organizacion" placeholder="Nombre de la institución" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Correo electrónico" name="email" type="email" placeholder="correo@ejemplo.com" required />
                <Field label="Teléfono" name="telefono" type="tel" placeholder="951 000 0000" />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-navy-700">
                  Servicio de interés
                </label>
                <select
                  name="servicio"
                  defaultValue={serviceOptions.includes(subject) ? subject : ""}
                  className="w-full rounded-lg border border-navy-100 bg-navy-50/50 px-4 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-gold-500"
                >
                  <option value="" disabled>
                    Selecciona una opción…
                  </option>
                  {serviceOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-navy-700">Mensaje</label>
                <textarea
                  name="mensaje"
                  rows={3}
                  placeholder="Describe brevemente lo que necesitas…"
                  className="w-full resize-none rounded-lg border border-navy-100 bg-navy-50/50 px-4 py-2.5 text-sm text-navy-900 placeholder-navy-300 outline-none transition-colors focus:border-gold-500"
                />
              </div>

              {status === "error" && (
                <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-md bg-gold-500 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-gold-500/20 transition-all hover:bg-gold-600 disabled:opacity-60"
              >
                {status === "sending" ? "Enviando…" : "Enviar solicitud"}
              </button>

              <p className="text-center text-[0.7rem] text-navy-400">
                Tu solicitud llega directo a nuestro equipo. Te contactaremos en breve.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-navy-700">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg border border-navy-100 bg-navy-50/50 px-4 py-2.5 text-sm text-navy-900 placeholder-navy-300 outline-none transition-colors focus:border-gold-500"
      />
    </div>
  );
}
