import { RootShell, buildMetadata, viewport } from "../shell";

// Portugués de Brasil (/pt). Carpeta fija (no un segmento dinámico [lang]): así una URL
// que no existe no coincide con ninguna ruta y muestra la 404, también en desarrollo.
export const metadata = buildMetadata("pt");
export { viewport };

export default function Layout({ children }: LayoutProps<"/pt">) {
  return <RootShell locale="pt">{children}</RootShell>;
}
