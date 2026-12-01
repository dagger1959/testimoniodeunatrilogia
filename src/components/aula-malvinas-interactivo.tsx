import { useEffect, useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Compass,
  FileText,
  Film,
  Image as ImageIcon,
  Plane,
  RotateCcw,
  Search,
  Shield,
  Wrench,
  X,
  XCircle,
} from "lucide-react";
import {
  BANCO_QUIZ,
  BLOQUES_AULA,
  mezclar,
  normalizarTexto,
  obtenerMensajeResultado,
  type BloqueTematico,
  type OpcionQuiz,
  type PreguntaQuiz,
} from "@/data/aula-malvinas-data";

interface PreguntaPreparada {
  id: number;
  enunciado: string;
  opciones: OpcionQuiz[];
  correctaId: "A" | "B" | "C" | "D";
  explicacion: string;
}

function prepararPartida(aleatorio: boolean): PreguntaPreparada[] {
  const base: PreguntaQuiz[] = aleatorio ? mezclar(BANCO_QUIZ) : [...BANCO_QUIZ];
  return base.map((p) => ({
    ...p,
    opciones: aleatorio ? mezclar(p.opciones) : [...p.opciones],
  }));
}

function IconoBloque({ tipo }: { tipo: BloqueTematico["icono"] }) {
  const cls = "size-5 text-[var(--celeste)]";
  if (tipo === "compass") return <Compass className={cls} aria-hidden />;
  if (tipo === "plane") return <Plane className={cls} aria-hidden />;
  if (tipo === "wrench") return <Wrench className={cls} aria-hidden />;
  if (tipo === "shield") return <Shield className={cls} aria-hidden />;
  return <BookOpen className={cls} aria-hidden />;
}

export function AulaMalvinasInteractivo() {
  const [busqueda, setBusqueda] = useState("");
  const [abiertas, setAbiertas] = useState<Record<number, boolean>>({});

  const termino = normalizarTexto(busqueda.trim());

  const bloquesFiltrados = useMemo(() => {
    if (!termino) return BLOQUES_AULA;
    return BLOQUES_AULA.map((bloque) => ({
      ...bloque,
      preguntas: bloque.preguntas.filter((p) => {
        const texto = normalizarTexto(`${p.numero} ${p.pregunta} ${p.respuesta.join(" ")}`);
        return texto.includes(termino);
      }),
    })).filter((b) => b.preguntas.length > 0);
  }, [termino]);

  const totalVisibles = useMemo(
    () => bloquesFiltrados.reduce((acc, b) => acc + b.preguntas.length, 0),
    [bloquesFiltrados],
  );

  const alternarPregunta = (numero: number) => {
    setAbiertas((prev) => ({ ...prev, [numero]: !prev[numero] }));
  };

  return (
    <div id="aula-preguntas" className="mt-20 space-y-16 border-t border-border pt-16">
      {/* ENCABEZADO DEL MÓDULO */}
      <div className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.35em] text-[var(--celeste)]">
          <Plane className="size-3.5" aria-hidden />
          <span>AULA MALVINAS</span>
        </div>
        <h3 className="mt-5 font-display text-3xl font-light leading-tight text-foreground md:text-5xl">
          25 PREGUNTAS PARA CONOCER NUESTRA HISTORIA
        </h3>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.3em] text-[var(--ocre)]">
          Conocer. Comprender. Recordar.
        </p>
      </div>

      {/* PRIMER MÓDULO: BUSCADOR + 5 BLOQUES TEMÁTICOS */}
      <div className="space-y-8">
        <div className="mx-auto max-w-2xl">
          <label htmlFor="buscador-aula" className="sr-only">
            Buscar preguntas por palabra clave
          </label>
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-4 size-5 text-muted-foreground" aria-hidden />
            <input
              id="buscador-aula"
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por palabra clave (ej. Dagger, San Julián, Crespo, 1 de mayo, Trilogía)..."
              className="w-full rounded-lg border border-border bg-card py-3.5 pl-12 pr-12 text-base text-foreground placeholder:text-muted-foreground focus:border-[var(--celeste)] focus:outline-none"
            />
            {busqueda && (
              <button
                type="button"
                onClick={() => setBusqueda("")}
                aria-label="Limpiar búsqueda"
                className="absolute right-3 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" aria-hidden />
              </button>
            )}
          </div>
          <p className="mt-2 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            {termino
              ? `Mostrando ${totalVisibles} de 25 preguntas para «${busqueda.trim()}»`
              : "25 preguntas organizadas en 5 bloques temáticos · Tocá una pregunta para leer su respuesta"}
          </p>
        </div>

        {bloquesFiltrados.length === 0 ? (
          <div className="mx-auto max-w-2xl rounded-lg border border-border bg-card p-8 text-center">
            <p className="text-base text-foreground/85">
              No se encontraron preguntas con «{busqueda.trim()}».
            </p>
            <button
              type="button"
              onClick={() => setBusqueda("")}
              className="mt-4 rounded-md border border-border bg-background px-5 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:border-[var(--celeste)]"
            >
              Ver las 25 preguntas
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {bloquesFiltrados.map((bloque) => (
              <div
                key={bloque.id}
                className="rounded-xl border border-border bg-card/80 p-5 shadow-page md:p-7"
              >
                <div className="mb-5 flex items-center gap-3 border-b border-border pb-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background">
                    <IconoBloque tipo={bloque.icono} />
                  </div>
                  <h4 className="font-display text-xl font-normal tracking-wide text-foreground md:text-2xl">
                    {bloque.titulo}
                  </h4>
                </div>

                <div className="space-y-3">
                  {bloque.preguntas.map((item) => {
                    const estaAbierta = Boolean(abiertas[item.numero]);
                    return (
                      <div
                        key={item.numero}
                        className="overflow-hidden rounded-lg border border-border bg-background transition-colors"
                      >
                        <button
                          type="button"
                          aria-expanded={estaAbierta}
                          aria-controls={`resp-aula-${item.numero}`}
                          onClick={() => alternarPregunta(item.numero)}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-muted/40"
                        >
                          <span className="flex items-start gap-3">
                            <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-card font-mono text-xs font-semibold text-[var(--celeste)]">
                              {item.numero}
                            </span>
                            <span className="text-base font-medium leading-snug text-foreground md:text-lg">
                              {item.pregunta}
                            </span>
                          </span>
                          <ChevronDown
                            aria-hidden
                            className={`size-5 shrink-0 text-[var(--ocre)] transition-transform duration-200 ${
                              estaAbierta ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {estaAbierta && (
                          <div
                            id={`resp-aula-${item.numero}`}
                            className="animate-in fade-in slide-in-from-top-1 duration-200 border-t border-border/70 bg-card/50 px-5 py-4 text-base leading-relaxed text-foreground/90 md:px-6"
                          >
                            <div className="space-y-2.5 pl-0 md:pl-10">
                              {item.respuesta.map((parrafo, idx) => (
                                <p
                                  key={idx}
                                  className={
                                    parrafo === parrafo.toUpperCase() && parrafo.length > 10
                                      ? "font-mono text-xs font-semibold tracking-[0.2em] text-[var(--ocre)]"
                                      : undefined
                                  }
                                >
                                  {parrafo}
                                </p>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SEGUNDO Y TERCER MÓDULO: JUEGO INTERACTIVO Y RESULTADOS */}
      <JuegoMalvinas />

      {/* ACCESO A LOS DOCUMENTOS, VIDEOS Y FOTOGRAFÍAS HISTÓRICAS EXISTENTES */}
      <div className="rounded-xl border border-border bg-card p-6 md:p-8">
        <p className="text-center font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
          Seguí explorando el archivo histórico
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <a
            href="#archivo"
            className="flex items-center justify-center gap-3 rounded-lg border border-border bg-background px-5 py-4 text-sm font-medium text-foreground transition-colors hover:border-[var(--celeste)] hover:bg-muted/40"
          >
            <FileText className="size-5 shrink-0 text-[var(--celeste)]" aria-hidden />
            <span>Documentos históricos</span>
          </a>
          <a
            href="#archivo-audiovisual"
            className="flex items-center justify-center gap-3 rounded-lg border border-border bg-background px-5 py-4 text-sm font-medium text-foreground transition-colors hover:border-[var(--celeste)] hover:bg-muted/40"
          >
            <Film className="size-5 shrink-0 text-[var(--celeste)]" aria-hidden />
            <span>Videos y testimonios</span>
          </a>
          <a
            href="#galeria"
            className="flex items-center justify-center gap-3 rounded-lg border border-border bg-background px-5 py-4 text-sm font-medium text-foreground transition-colors hover:border-[var(--celeste)] hover:bg-muted/40"
          >
            <ImageIcon className="size-5 shrink-0 text-[var(--celeste)]" aria-hidden />
            <span>Fotografías históricas</span>
          </a>
        </div>
        <div className="mt-7 border-t border-border pt-6 text-center font-mono text-xs uppercase tracking-[0.22em] text-[var(--ocre)]">
          <p>MALVINAS SE RECUERDA, TAMBIÉN SE DOCUMENTA.</p>
          <p className="mt-1 text-foreground/85">AVIÓN – PILOTO – PERSONAL DE TIERRA.</p>
          <p className="mt-1 text-muted-foreground">UNA MISMA MISIÓN. UNA MISMA HISTORIA.</p>
        </div>
      </div>
    </div>
  );
}

function JuegoMalvinas() {
  const [preguntas, setPreguntas] = useState<PreguntaPreparada[]>(() => prepararPartida(false));
  const [indice, setIndice] = useState(0);
  const [seleccion, setSeleccion] = useState<"A" | "B" | "C" | "D" | null>(null);
  const [comprobada, setComprobada] = useState(false);
  const [puntaje, setPuntaje] = useState(0);
  const [finalizado, setFinalizado] = useState(false);

  useEffect(() => {
    setPreguntas(prepararPartida(true));
  }, []);

  const actual = preguntas[indice];
  const total = preguntas.length;
  const progreso = finalizado ? 100 : Math.round(((indice + (comprobada ? 1 : 0)) / total) * 100);

  const comprobar = () => {
    if (!actual || !seleccion || comprobada) return;
    setComprobada(true);
    if (seleccion === actual.correctaId) {
      setPuntaje((p) => p + 1);
    }
  };

  const siguiente = () => {
    if (indice + 1 >= total) {
      setFinalizado(true);
      return;
    }
    setIndice((i) => i + 1);
    setSeleccion(null);
    setComprobada(false);
  };

  const reiniciar = () => {
    setPreguntas(prepararPartida(true));
    setIndice(0);
    setSeleccion(null);
    setComprobada(false);
    setPuntaje(0);
    setFinalizado(false);
  };

  const esCorrecta = actual ? seleccion === actual.correctaId : false;
  const letras = ["A", "B", "C", "D"] as const;

  return (
    <div
      id="juego-malvinas"
      className="mx-auto max-w-3xl rounded-xl border border-border bg-card p-6 shadow-page md:p-10"
    >
      <div className="text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[var(--celeste)]">
          Evaluación interactiva · 10 preguntas
        </p>
        <h3 className="mt-3 font-display text-3xl font-light text-foreground md:text-4xl">
          Poné a prueba tus conocimientos
        </h3>
      </div>

      {/* BARRA DE PROGRESO */}
      <div className="mt-6">
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span>{finalizado ? "Evaluación completada" : `Pregunta ${indice + 1} de ${total}`}</span>
          <span>{progreso}%</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-[var(--celeste)] transition-all duration-300"
            style={{ width: `${progreso}%` }}
          />
        </div>
      </div>

      {finalizado ? (
        <div className="animate-in fade-in duration-300 mt-8 rounded-xl border border-border bg-background p-6 text-center md:p-8">
          <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-border bg-card text-[var(--ocre)]">
            <Award className="size-7" aria-hidden />
          </div>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Resultado final
          </p>
          <p className="mt-2 font-display text-5xl font-light text-foreground md:text-6xl">
            {puntaje} <span className="text-2xl text-muted-foreground">/ {total}</span>
          </p>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-foreground/90">
            {obtenerMensajeResultado(puntaje)}
          </p>
          <button
            type="button"
            onClick={reiniciar}
            className="mt-7 inline-flex items-center justify-center gap-2.5 rounded-lg bg-[var(--celeste)] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-90"
          >
            <RotateCcw className="size-4" aria-hidden />
            <span>VOLVER A INTENTAR</span>
          </button>
        </div>
      ) : actual ? (
        <div key={actual.id} className="animate-in fade-in duration-200 mt-8 space-y-6">
          <p className="font-display text-2xl font-normal leading-snug text-foreground md:text-3xl">
            {actual.enunciado}
          </p>

          <div role="radiogroup" aria-label={actual.enunciado} className="space-y-3">
            {actual.opciones.map((opcion, idx) => {
              const seleccionada = seleccion === opcion.id;
              const esLaCorrecta = opcion.id === actual.correctaId;
              let estilo =
                "border-border bg-background text-foreground hover:border-[var(--celeste)]";
              if (comprobada) {
                if (esLaCorrecta) {
                  estilo = "border-[var(--celeste)] bg-[var(--celeste)]/15 text-foreground";
                } else if (seleccionada) {
                  estilo = "border-[var(--rojo)] bg-[var(--rojo)]/15 text-foreground";
                } else {
                  estilo = "border-border/60 bg-background/60 text-muted-foreground";
                }
              } else if (seleccionada) {
                estilo = "border-[var(--celeste)] bg-[var(--celeste)]/10 text-foreground";
              }

              return (
                <button
                  key={opcion.id}
                  type="button"
                  role="radio"
                  aria-checked={seleccionada}
                  disabled={comprobada}
                  onClick={() => setSeleccion(opcion.id)}
                  className={`flex w-full items-center gap-4 rounded-lg border-2 px-4 py-4 text-left text-base transition-colors disabled:cursor-default ${estilo}`}
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-current/30 font-mono text-xs font-semibold">
                    {letras[idx]}
                  </span>
                  <span className="flex-1 leading-snug">{opcion.texto}</span>
                  {comprobada && esLaCorrecta && (
                    <CheckCircle2 className="size-5 shrink-0 text-[var(--celeste)]" aria-hidden />
                  )}
                  {comprobada && seleccionada && !esLaCorrecta && (
                    <XCircle className="size-5 shrink-0 text-[var(--rojo)]" aria-hidden />
                  )}
                </button>
              );
            })}
          </div>

          {!comprobada ? (
            <div className="pt-2">
              <button
                type="button"
                disabled={!seleccion}
                onClick={comprobar}
                className="w-full rounded-lg bg-[var(--celeste)] px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                COMPROBAR RESPUESTA
              </button>
            </div>
          ) : (
            <div className="animate-in fade-in duration-200 space-y-5">
              <div
                className={`rounded-lg border-l-4 p-5 ${
                  esCorrecta
                    ? "border-[var(--celeste)] bg-[var(--celeste)]/10"
                    : "border-[var(--rojo)] bg-[var(--rojo)]/10"
                }`}
              >
                <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                  {esCorrecta ? (
                    <>
                      <CheckCircle2 className="size-4 text-[var(--celeste)]" aria-hidden />
                      <span>¡Respuesta correcta!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="size-4 text-[var(--rojo)]" aria-hidden />
                      <span>Respuesta incorrecta</span>
                    </>
                  )}
                </p>
                <p className="mt-2 text-base leading-relaxed text-foreground/90">
                  {actual.explicacion}
                </p>
              </div>

              <button
                type="button"
                onClick={siguiente}
                className="w-full rounded-lg border-2 border-foreground bg-foreground px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-background transition-colors hover:bg-foreground/85"
              >
                {indice + 1 >= total ? "VER RESULTADO FINAL" : "SIGUIENTE PREGUNTA"}
              </button>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}