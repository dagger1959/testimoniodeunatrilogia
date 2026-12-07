import { createContext, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export const DentroDeApartado = createContext(false);

/** Keeps the original content mounted and reveals nested sections for direct links. */
export function ArchivoAgrupado({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

export function ApartadoArchivo({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <details className="group/apartado border-b border-border">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-6 py-6 text-foreground outline-offset-4 hover:bg-muted focus-visible:outline-2 focus-visible:outline-celeste md:px-12 [&::-webkit-details-marker]:hidden">
        <span className="font-display text-xl leading-snug md:text-2xl">{titulo}</span>
        <ChevronDown aria-hidden className="size-5 shrink-0 text-celeste group-open/apartado:rotate-180" />
      </summary>
      <DentroDeApartado.Provider value={true}><div>{children}</div></DentroDeApartado.Provider>
    </details>
  );
}