export const DISTANCIA_VOLVER_ARRIBA = 320;

export function mostrarVolverArriba(distancia: number) {
  return distancia >= DISTANCIA_VOLVER_ARRIBA;
}

export function normalizarBusqueda(texto: string) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

export function coincideTitulo(titulo: string, consulta: string) {
  const palabras = normalizarBusqueda(consulta).split(/\s+/).filter(Boolean);
  const normalizado = normalizarBusqueda(titulo);
  return palabras.length > 0 && palabras.every((palabra) => normalizado.includes(palabra));
}

export function obtenerIdHash(hash: string) {
  try { return decodeURIComponent(hash.replace(/^#/, "")); } catch { return ""; }
}

/** All original content remains mounted; native details owns disclosure state. */
export function revelarDestino(hash: string, desplazar = true) {
  const target = document.getElementById(obtenerIdHash(hash));
  if (!target) return;
  target.querySelectorAll<HTMLDetailsElement>(":scope > details").forEach((details) => { details.open = true; });
  let parent: HTMLElement | null = target;
  while (parent) {
    if (parent instanceof HTMLDetailsElement) parent.open = true;
    parent = parent.parentElement;
  }
  if (desplazar) requestAnimationFrame(() => target.scrollIntoView({ block: "start", behavior: "instant" }));
}