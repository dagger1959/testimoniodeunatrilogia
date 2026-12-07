import { useEffect, useState } from "react";
import { BookOpen, FileText, Menu, Moon, Search, Sun, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { coincideTitulo, revelarDestino } from "@/lib/archivo-navegacion";

type Grupo = { titulo: string; items: [string, string][] };
type Resultado = { titulo: string; id: string; tipo: string };

export function NavegacionArchivo({ grupos, modo, cambiarModo }: { grupos: Grupo[]; modo: "claro" | "oscuro"; cambiarModo: () => void }) {
  const [abierto, setAbierto] = useState(false);
  const [consultaAbierta, setConsultaAbierta] = useState(false);
  const [consulta, setConsulta] = useState("");
  const [indice, setIndice] = useState<Resultado[]>([]);
  const [actual, setActual] = useState("inicio");

  useEffect(() => {
    const items: Resultado[] = [];
    const vistos = new Set<string>();
    document.querySelectorAll<HTMLElement>("[data-archivo-contenido] h2, [data-archivo-contenido] h3, [data-archivo-contenido] a, [data-archivo-contenido] video, [data-archivo-contenido] iframe").forEach((elemento) => {
      const enlace = elemento instanceof HTMLAnchorElement;
      if (enlace && !/\.pdf(?:$|[?#])/i.test(elemento.href)) return;
      const video = elemento.tagName === "VIDEO" || elemento.tagName === "IFRAME";
      const titulo = (video ? elemento.getAttribute("title") || elemento.parentElement?.querySelector("p")?.textContent : enlace ? elemento.querySelector(".font-display, .font-medium")?.textContent || Array.from(elemento.childNodes).map((node) => node.textContent).join(" ") : elemento.textContent)?.replace(/\s+/g, " ").trim();
      if (!titulo || vistos.has(titulo)) return;
      vistos.add(titulo);
      // Deterministic supplementary hashes never replace the original section IDs.
      if (!elemento.id) elemento.id = `consulta-recurso-${items.length + 1}`;
      items.push({ titulo, id: elemento.id, tipo: enlace ? "Documento PDF" : video ? "Video" : "Escrito / apartado" });
    });
    setIndice(items);
    revelarDestino(window.location.hash);
    const actualizar = () => {
      const destinos = ["inicio", ...grupos.flatMap((grupo) => grupo.items.map(([id]) => id)), "difundir", "colaborar"];
      const visibles = destinos.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el && el.getClientRects().length));
      const anteriores = visibles.filter((el) => el.getBoundingClientRect().top <= 140);
      const cercano = anteriores.sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)[0];
      setActual(cercano?.id ?? "inicio");
    };
    actualizar();
    window.addEventListener("scroll", actualizar, { passive: true });
    window.addEventListener("hashchange", actualizar);
    return () => { window.removeEventListener("scroll", actualizar); window.removeEventListener("hashchange", actualizar); };
  }, [grupos]);

  const resultados = indice.filter((item) => coincideTitulo(item.titulo, consulta));
  const etiquetaActual = grupos.flatMap((g) => g.items).find(([id]) => id === actual)?.[1];
  const tema = `archive-legacy-theme ${modo === "claro" ? "lectura-clara" : ""}`;
  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-2 px-4 md:px-10">
        <a href="#inicio" className="min-w-0 font-mono text-xs text-foreground">
          Fuerza Aérea Sur <span className="hidden sm:inline">· 1982</span>
          {etiquetaActual && <span className="mt-1 hidden truncate font-body text-xs text-muted-foreground lg:block">{etiquetaActual}</span>}
        </a>
        <div className="flex shrink-0 items-center gap-1.5 md:gap-3">
          <Button variant="ghost" size="icon" className="size-12" onClick={cambiarModo} aria-label={modo === "claro" ? "Activar lectura oscura" : "Activar lectura clara"} title={modo === "claro" ? "Lectura oscura" : "Lectura clara"}>
            {modo === "claro" ? <Moon aria-hidden /> : <Sun aria-hidden />}
          </Button>
          <Popover open={consultaAbierta} onOpenChange={setConsultaAbierta}>
            <PopoverTrigger asChild><Button variant="ghost" size="icon" className="size-12" aria-label="Buscar en el archivo" title="Buscar por títulos y temas"><Search aria-hidden /></Button></PopoverTrigger>
            <PopoverContent align="end" sideOffset={12} className={`${tema} w-[min(32rem,calc(100vw-2rem))] rounded-sm border-2 border-border bg-background text-foreground shadow-page`}>
              <label htmlFor="buscar-archivo" className="mb-3 block text-base font-medium">Buscar por títulos y temas</label>
              <Input id="buscar-archivo" type="search" value={consulta} onChange={(e) => setConsulta(e.target.value)} placeholder="Crespo, Dagger, testimonios…" className="h-12 bg-card text-base" />
              <div className="mt-3 max-h-[50svh] overflow-y-auto" aria-live="polite">
                {consulta.trim() && <p className="mb-2 text-sm text-muted-foreground">{resultados.length} resultados</p>}
                {resultados.map((item) => <a key={item.id} href={`#${item.id}`} onClick={() => setConsultaAbierta(false)} className="flex min-h-14 items-start justify-between gap-4 border-b border-border py-3 hover:bg-muted">
                  <span><span className="block text-xs text-muted-foreground">{item.tipo}</span><span className="text-sm leading-relaxed">{item.titulo}</span></span><ArrowUpRight aria-hidden className="mt-1 size-4 shrink-0 text-celeste" />
                </a>)}
              </div>
            </PopoverContent>
          </Popover>
          <Popover open={abierto} onOpenChange={setAbierto}>
            <PopoverTrigger asChild>
              <Button variant="outline" className="h-12 gap-2.5 rounded-none border-2 border-foreground bg-foreground px-4 text-sm font-semibold text-background hover:bg-foreground/85 hover:text-background md:px-5" aria-label="Menú">
                {abierto ? <X aria-hidden /> : <Menu aria-hidden />} Menú
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" sideOffset={12} className={`${tema} max-h-[calc(100svh-6rem)] w-[min(36rem,calc(100vw-2rem))] overflow-y-auto rounded-sm border-2 border-border bg-background p-4 text-foreground shadow-page`}>
              <nav aria-label="Secciones principales">
                <div className="mb-4 grid gap-2 border-b border-border pb-4 sm:grid-cols-2">
                  <Button asChild variant="secondary" className="min-h-12 justify-start whitespace-normal"><a href="#aula-malvinas" onClick={() => setAbierto(false)}><BookOpen aria-hidden /> Aula Malvinas</a></Button>
                  <Button asChild variant="outline" className="min-h-12 justify-start whitespace-normal"><a href="#archivo" onClick={() => setAbierto(false)}><FileText aria-hidden /> Archivo documental</a></Button>
                </div>
                <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
                  {grupos.map((grupo) => <div key={grupo.titulo}>
                    <p className="mb-1 font-mono text-xs font-semibold text-bronce">{grupo.titulo}</p>
                    {grupo.items.map(([id, texto]) => <a key={id} href={`#${id}`} onClick={() => setAbierto(false)} aria-current={actual === id ? "location" : undefined} className={`block min-h-11 border-l-2 py-2.5 pl-3 text-sm leading-snug hover:bg-muted ${actual === id ? "border-celeste bg-muted font-semibold" : "border-transparent"}`}>{texto}</a>)}
                  </div>)}
                </div>
                <div className="mt-4 flex flex-wrap gap-4 border-t border-border pt-3">
                  <a href="#inicio" onClick={() => setAbierto(false)} className="py-2 text-sm">Inicio</a>
                  <a href="#colaborar" onClick={() => setAbierto(false)} className="py-2 text-sm">Colaborar</a>
                  <a href="#difundir" onClick={() => setAbierto(false)} className="py-2 text-sm">Difundir</a>
                </div>
              </nav>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </header>
  );
}