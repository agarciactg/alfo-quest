import { RootShell, buildMetadata, viewport } from "../shell";

// Inglés (/en). Carpeta fija (no un segmento dinámico [lang]): así una URL
// que no existe no coincide con ninguna ruta y muestra la 404, también en desarrollo.
export const metadata = buildMetadata("en");
export { viewport };

export default function Layout({ children }: LayoutProps<"/en">) {
  return <RootShell locale="en">{children}</RootShell>;
}
