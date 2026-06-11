interface LogoProps {
  /** white = logo blanco para fondos oscuros; default = logo normal */
  variant?: "default" | "white";
  className?: string;
  imgClassName?: string;
}

/**
 * Logo oficial de Botica Jaliscience.
 * Imagen descargada del sitio oficial. Si falla, muestra texto placeholder.
 */
export default function Logo({ variant = "default", className = "", imgClassName = "" }: LogoProps) {
  return (
    <div className={`inline-flex items-center ${className}`}>
      <img
        src="/logo.png"
        alt="Botica Jaliscience"
        className={`h-10 w-auto object-contain ${variant === "white" ? "brightness-0 invert" : "brightness-0 dark:invert"} ${imgClassName}`}
        onError={(e) => {
          // Fallback: hide image and show text
          (e.currentTarget as HTMLImageElement).style.display = "none";
          const next = (e.currentTarget as HTMLImageElement).nextElementSibling as HTMLElement | null;
          if (next) next.style.display = "flex";
        }}
      />
      {/* Fallback text logo (hidden by default, shown if image fails) */}
      <span
        style={{ display: "none" }}
        className={`font-heading font-bold text-base leading-none flex-col items-start ${
          variant === "white" ? "text-white" : "text-botica-bark dark:text-[#F0EBE0]"
        }`}
      >
        <span className={variant === "white" ? "text-white" : "text-botica-green dark:text-[#6DB892]"}>Botica</span>
        <span>Jaliscience</span>
        <span className={`text-[10px] font-body font-normal tracking-widest uppercase ${
          variant === "white" ? "text-white/60" : "text-botica-stone dark:text-[#9D8E83]"
        }`}>Desde 1893</span>
      </span>
    </div>
  );
}
