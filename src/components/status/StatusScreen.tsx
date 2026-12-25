import type { CSSProperties, ReactNode } from "react";
import { AnimatedSprite } from "@/components/ui/AnimatedSprite";
import { Sprite } from "@/components/ui/Sprite";
import type { Locale } from "@/i18n/config";

// Pantalla de estado (404 y sin conexión). Componente de servidor sin
// contexto: la 404 y /offline viven fuera de los layouts del juego y pintan un
// bloque por idioma (data-l-block); un script en línea muestra el del visitante
// antes de pintar (ver STATUS_LANG_SCRIPT). Solo HTML + CSS: funciona sin red.

const STARS: { top: string; left: string; delay: string }[] = [
  { top: "8%", left: "12%", delay: "0s" },
  { top: "14%", left: "78%", delay: "0.8s" },
  { top: "22%", left: "40%", delay: "1.6s" },
  { top: "6%", left: "58%", delay: "0.4s" },
  { top: "30%", left: "88%", delay: "1.2s" },
  { top: "34%", left: "6%", delay: "2s" },
  { top: "18%", left: "24%", delay: "2.4s" },
];

const BTN = "pixel-btn inline-flex min-h-11 items-center justify-center border-4 border-solid border-black px-4 py-3 text-center text-[11px] leading-[1.5]";

interface StatusScreenProps {
  locale: Locale;
  kicker: string;
  title: string;
  text: string;
  scene: "lost" | "island";
  children: ReactNode;
}

export function StatusScreen({ locale, kicker, title, text, scene, children }: StatusScreenProps) {
  return (
    <main data-l-block={locale} className="relative min-h-dvh overflow-hidden" style={{ background: "linear-gradient(#070d1f, #1c2550 70%, #2b1660)" }}>
      {STARS.map((s) => (
        <span
          key={`${s.top}-${s.left}`}
          aria-hidden="true"
          className="absolute size-1 bg-cream"
          style={{ top: s.top, left: s.left, animation: `twinkle 2.6s steps(2) ${s.delay} infinite` }}
        />
      ))}

      <div className="relative mx-auto flex min-h-dvh max-w-[640px] flex-col items-center justify-center gap-7 px-5 py-12 text-center">
        <Scene kind={scene} />

        <div className="flex flex-col items-center gap-4">
          <p className="font-pixel text-[10px] leading-[1.6] text-gold">{kicker}</p>
          <h1 className="font-title text-[34px] leading-[1.1] text-cream min-[420px]:text-[42px] md:text-[56px]" style={{ textShadow: "4px 4px 0 #e8412c" }}>
            {title}
          </h1>
          <p className="max-w-[46ch] font-body text-base leading-[1.6] text-muted">{text}</p>
        </div>

        <div className="flex w-full flex-col items-center gap-4">{children}</div>
      </div>
    </main>
  );
}

/** Botón o enlace pixel para estas páginas (PixelButton necesita el contexto del juego). */
export function StatusButton({ tone, href, children, ...rest }: { tone: "gold" | "outline"; href?: string; children: ReactNode; hidden?: boolean; "data-action"?: string }) {
  const style = (tone === "gold"
    ? { background: "#ffd23f", color: "#070d1f" }
    : { background: "#0e1530", color: "#f7f3e3", borderColor: "#f7f3e3" }) as CSSProperties;
  if (href) {
    return (
      <a href={href} className={BTN} style={style} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={BTN} style={style} {...rest}>
      {children}
    </button>
  );
}

function Scene({ kind }: { kind: "lost" | "island" }) {
  if (kind === "island") {
    // Andrés en un islote con una palmera, rodeado de agua.
    return (
      <div aria-hidden="true" className="relative flex h-[190px] w-[260px] items-end justify-center">
        <div className="absolute inset-x-0 bottom-0 h-7 bg-water" style={{ boxShadow: "inset 0 4px 0 #3fd0ff" }} />
        <div className="absolute bottom-5 left-1/2 h-6 w-[170px] -translate-x-1/2 bg-[#e8c27a]" style={{ boxShadow: "inset 0 -4px 0 #c89a4a" }} />
        <div className="relative bottom-10 flex items-end gap-1">
          <Sprite name="palm" scale={6} eager />
          <div style={{ animation: "bob 2.4s steps(4) infinite" }}>
            <Sprite name="dev" scale={4} eager />
          </div>
        </div>
      </div>
    );
  }
  // Andrés perdido, con un "?" encima, y el cangrejo que pasa por ahí.
  return (
    <div aria-hidden="true" className="relative flex h-[170px] w-[260px] items-end justify-center">
      <div className="absolute inset-x-0 bottom-0 h-4 bg-[#c89a4a]" style={{ boxShadow: "inset 0 4px 0 #3cbf4a" }} />
      <div className="relative bottom-4 flex items-end gap-6">
        <div className="relative">
          <span className="absolute -top-9 left-1/2 -translate-x-1/2 font-pixel text-xl text-gold" style={{ animation: "bob 1.6s steps(2) infinite", textShadow: "3px 3px 0 #000" }}>
            ?
          </span>
          <Sprite name="dev" scale={5} eager />
        </div>
        <AnimatedSprite sheet="crab-walk" scale={3} fps={6} />
      </div>
    </div>
  );
}

/**
 * Elige el idioma antes de pintar: prefijo de la URL (/en/…, /pt/…), luego el
 * idioma guardado en el selector (aq-lang) y, si no, español. Ajusta <html
 * lang> y el título del documento (y lo repone si Next lo reescribe al hidratar).
 */
export function statusLangScript(titles: Record<Locale, string>): string {
  return `(function(){var d=document.documentElement,p=location.pathname.split("/")[1],l=p==="en"||p==="pt"?p:null;if(!l){try{l=localStorage.getItem("aq-lang")}catch(e){}}if(l!=="en"&&l!=="pt")l="es";d.setAttribute("data-l",l);d.lang=l==="pt"?"pt-BR":l;var T=${JSON.stringify(titles)}[l];function fix(){if(document.title!==T)document.title=T}fix();new MutationObserver(fix).observe(document.head,{subtree:true,childList:true,characterData:true})})();`;
}
