import { useEffect, useState } from "react";
import { Check, Copy, Download, Monitor, Share2, Smartphone } from "lucide-react";

const APP_URL = "https://testimoniodeunatrilogia.lovable.app";
const MENSAJE_COMPARTIR =
  "Te comparto Testimonio de una Trilogía — Guerra de Malvinas 1982 (Fuerza Aérea Sur). Libro gratuito, videos, documentos y Aula Malvinas:";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function DifundirHerramientas({
  qrHref,
  videoHref,
}: {
  qrHref: string;
  videoHref: string;
}) {
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [instalada, setInstalada] = useState(false);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalada(true);
      setInstallPrompt(null);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const instalarApp = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const res = await installPrompt.userChoice;
    if (res.outcome === "accepted") {
      setInstalada(true);
      setInstallPrompt(null);
    }
  };

  const copiarEnlace = async () => {
    try {
      await navigator.clipboard.writeText(APP_URL);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2500);
    } catch {
      window.prompt("Copiá este enlace:", APP_URL);
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${MENSAJE_COMPARTIR} ${APP_URL}`)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(APP_URL)}`;

  return (
    <div className="mx-auto mt-14 max-w-4xl space-y-10 border-t border-border pt-12">
      {/* GUARDÁ LA APP COMO ÍCONO */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-page md:p-8">
        <div className="text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[var(--celeste)]">
            Acceso directo con el ícono de la portada
          </p>
          <h3 className="mt-3 font-display text-3xl font-light text-foreground md:text-4xl">
            Guardá la app en tu celular o PC
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Podés fijar Testimonio de una Trilogía en la pantalla de inicio de tu teléfono, tablet o computadora para abrirla con un toque, igual que una aplicación.
          </p>

          {installPrompt && !instalada && (
            <div className="mt-6">
              <button
                type="button"
                onClick={instalarApp}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[var(--celeste)] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-90"
              >
                <Download className="size-4" aria-hidden />
                <span>Instalar app ahora</span>
              </button>
            </div>
          )}
          {instalada && (
            <p className="mt-5 inline-flex items-center gap-2 rounded-md border border-[var(--celeste)] bg-[var(--celeste)]/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-foreground">
              <Check className="size-4 text-[var(--celeste)]" aria-hidden />
              <span>App guardada en tu dispositivo</span>
            </p>
          )}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-lg border border-border bg-background p-5">
            <div className="flex items-center gap-2.5 text-[var(--celeste)]">
              <Smartphone className="size-5 shrink-0" aria-hidden />
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                Android
              </h4>
            </div>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-foreground/85">
              <li>Abrí este sitio en Google Chrome.</li>
              <li>Tocá el menú de tres puntos (arriba a la derecha).</li>
              <li>Elegí «Agregar a la pantalla principal» o «Instalar app».</li>
            </ol>
          </div>

          <div className="rounded-lg border border-border bg-background p-5">
            <div className="flex items-center gap-2.5 text-[var(--celeste)]">
              <Smartphone className="size-5 shrink-0" aria-hidden />
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                iPhone / iPad
              </h4>
            </div>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-foreground/85">
              <li>Abrí este sitio en Safari.</li>
              <li>Tocá el botón Compartir (cuadrado con flecha hacia arriba).</li>
              <li>Elegí «Agregar a inicio» y tocá «Agregar».</li>
            </ol>
          </div>

          <div className="rounded-lg border border-border bg-background p-5">
            <div className="flex items-center gap-2.5 text-[var(--celeste)]">
              <Monitor className="size-5 shrink-0" aria-hidden />
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                Computadora (PC)
              </h4>
            </div>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-foreground/85">
              <li>Abrí este sitio en Chrome o Edge.</li>
              <li>Hacé clic en el ícono de instalar en la barra de direcciones.</li>
              <li>Confirmá en «Instalar» para tener el ícono en tu escritorio.</li>
            </ol>
          </div>
        </div>
      </div>

      {/* COMPARTIR Y DESCARGAR MATERIAL DE DIFUSIÓN */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--ocre)]">
            <Share2 className="size-4" aria-hidden />
            <span>Compartir en un toque</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-foreground transition-colors hover:border-[var(--celeste)]"
            >
              WhatsApp
            </a>
            <a
              href={facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-foreground transition-colors hover:border-[var(--celeste)]"
            >
              Facebook
            </a>
            <button
              type="button"
              onClick={copiarEnlace}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-foreground transition-colors hover:border-[var(--celeste)]"
            >
              {copiado ? (
                <>
                  <Check className="size-4 text-[var(--celeste)]" aria-hidden />
                  <span>¡Enlace copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="size-4 text-[var(--celeste)]" aria-hidden />
                  <span>Copiar enlace</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--ocre)]">
            <Download className="size-4" aria-hidden />
            <span>Descargar para escuelas y redes</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={qrHref}
              download="qr-testimonio-de-una-trilogia.png"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-foreground transition-colors hover:border-[var(--celeste)]"
            >
              <Download className="size-4 text-[var(--celeste)]" aria-hidden />
              <span>Descargar QR</span>
            </a>
            <a
              href={videoHref}
              download="presentacion-testimonio-de-una-trilogia.mp4"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-foreground transition-colors hover:border-[var(--celeste)]"
            >
              <Download className="size-4 text-[var(--celeste)]" aria-hidden />
              <span>Descargar video</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}