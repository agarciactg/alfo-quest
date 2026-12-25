import type { ReactNode } from "react";
import { FONT_VARS } from "../fonts";
import { viewport } from "../shell";
import "../globals.css";

// Layout raíz de las páginas de estado (/offline): sin el juego ni su contexto,
// para que se pinten bien aunque no haya red. El idioma lo elige un script.
export { viewport };

export default function StatusLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={FONT_VARS} suppressHydrationWarning>
      <body className="bg-ink font-body antialiased">{children}</body>
    </html>
  );
}
