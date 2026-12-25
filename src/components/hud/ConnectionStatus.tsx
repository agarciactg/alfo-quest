"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useContent } from "@/context/ContentContext";

// Aviso de conexión: "SIN CONEXIÓN" mientras no hay red (el juego sigue
// funcionando gracias al service worker) y "CONEXIÓN RECUPERADA" unos segundos
// al volver. La región role="status" está siempre montada para que se anuncie.

const BACK_MS = 4000;

function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

export function ConnectionStatus() {
  const { statusPages } = useContent();
  const t = statusPages.connection;
  const online = useSyncExternalStore(subscribe, () => navigator.onLine, () => true);
  const [showBack, setShowBack] = useState(false);

  // "Conexión recuperada" solo tras volver la red, durante unos segundos.
  useEffect(() => {
    let timer: number | undefined;
    const onOnline = () => {
      window.clearTimeout(timer);
      setShowBack(true);
      timer = window.setTimeout(() => setShowBack(false), BACK_MS);
    };
    const onOffline = () => {
      window.clearTimeout(timer);
      setShowBack(false);
    };
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed bottom-3 left-3 z-[95] max-w-[calc(100%-130px)] sm:left-6">
      {!online ? (
        <div className="flex items-baseline gap-2 border-[3px] border-red bg-ink px-2.5 py-1.5" style={{ boxShadow: "3px 3px 0 #000" }}>
          <span className="font-pixel text-[8px] leading-[1.5] text-red sm:text-[9px]">● {t.offline}</span>
          <span className="sr-only font-body text-xs leading-[1.4] text-muted sm:not-sr-only">{t.offlineNote}</span>
        </div>
      ) : showBack ? (
        <div className="border-[3px] border-green bg-ink px-2.5 py-1.5" style={{ boxShadow: "3px 3px 0 #000" }}>
          <span className="font-pixel text-[8px] leading-[1.5] text-green sm:text-[9px]">● {t.online}</span>
        </div>
      ) : null}
    </div>
  );
}
