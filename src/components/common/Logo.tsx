import Image from "next/image";

type Props = {
  className?: string;
};

/**
 * Logo con la variante de cada tema: tinta oscura en Día y texto claro en Noche.
 * Se enseña una u otra con la variante `dark:` (data-theme="noche").
 */
export default function Logo({ className }: Props) {
  return (
    <div className={`flex items-center gap-2 ${className ?? ""}`}>
      <Image
        src="/brand/logo-qubelia-512.png"
        // El archivo es un wordmark apaisado de 3334x1043 (3,2:1). Declararlo cuadrado
        // hacía que el navegador reservase una caja de 36x36 y el logo saltase al cargar.
        // La altura la fija el CSS (h-9 / sm:h-10).
        width={200}
        height={63}
        className="h-9 w-auto sm:h-10 dark:hidden"
        alt="Qubelia"
        priority
      />
      {/* eager: está oculta en Día y, con carga diferida, llegaría tarde al cambiar de tema */}
      <Image
        src="/brand/logo-qubelia-512-dark.png"
        width={200}
        height={63}
        className="hidden h-9 w-auto sm:h-10 dark:block"
        alt="Qubelia"
        loading="eager"
      />
    </div>
  );
}
