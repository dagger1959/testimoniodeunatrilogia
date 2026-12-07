import { useContext, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { DentroDeApartado } from "@/components/archivo-agrupado";

/** Muestra el comienzo del texto y un botón "Leer completo". El texto íntegro siempre está en la página. */
export function Plegable({ children, alto = "26rem", titulo = "Leer completo" }: { children: ReactNode; alto?: string; titulo?: string }) {
  const dentro = useContext(DentroDeApartado);
  // Kept in the public props for existing callers; no clipping of historical images.
  void alto;
  if (dentro) return <>{children}</>;
  return (
    <details className="group/escrito border-y border-border">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-medium [&::-webkit-details-marker]:hidden">
        {titulo} <ChevronDown aria-hidden className="size-5 text-celeste group-open/escrito:rotate-180" />
      </summary>
      <div className="py-6">{children}</div>
    </details>
  );
}
