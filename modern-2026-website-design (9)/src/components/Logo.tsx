interface LogoProps {
  className?: string;
  /** "light" = para fondos oscuros | "dark" = para fondos claros */
  variant?: "light" | "dark";
}

/**
 * Logo oficial de PRAXIS Consultoría Municipal.
 * Usa la imagen real de marca. Se adapta a fondos claros y oscuros.
 */
export default function Logo({ className = "", variant = "dark" }: LogoProps) {
  return (
    <img
      src="/images/logo-praxis.png"
      alt="PRAXIS · Consultoría Municipal y Empresarial"
      className={`h-11 w-auto object-contain ${variant === "light" ? "brightness-0 invert" : ""} ${className}`}
    />
  );
}
