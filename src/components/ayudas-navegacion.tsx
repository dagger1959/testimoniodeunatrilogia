import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mostrarVolverArriba, revelarDestino } from "@/lib/archivo-navegacion";

export function AyudasNavegacion() {
  const [progreso, setProgreso] = useState(0);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const f = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgreso(max > 0 ? (h.scrollTop / max) * 100 : 0);
      setVisible(mostrarVolverArriba(h.scrollTop));
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    window.addEventListener("resize", f);
    return () => { window.removeEventListener("scroll", f); window.removeEventListener("resize", f); };
  }, []);
  useEffect(() => {
    const revelar = () => revelarDestino(window.location.hash);
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || anchor.hash === "#inicio") return;
      revelarDestino(anchor.hash);
    };
    revelar();
    window.addEventListener("hashchange", revelar);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", revelar);
      document.removeEventListener("click", onClick);
    };
  }, []);
  return (
    <>
      <div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-1 bg-transparent">
        <div className="h-full bg-celeste" style={{ width: `${progreso}%` }} />
      </div>
      {visible && (
        <Button
          aria-label="Volver arriba"
          title="Volver arriba"
          size="icon"
          variant="outline"
          onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}
          className="fixed bottom-5 right-5 z-50 size-12 rounded-full border-2 border-foreground bg-background text-foreground shadow-page hover:bg-muted"
        >
          <ArrowUp className="size-5" aria-hidden />
        </Button>
      )}
    </>
  );
}
