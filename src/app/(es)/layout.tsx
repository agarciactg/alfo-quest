import { RootShell, buildMetadata, viewport } from "../shell";

// Español: la raíz del sitio (/).
export const metadata = buildMetadata("es");
export { viewport };

export default function SpanishLayout({ children }: LayoutProps<"/">) {
  return <RootShell locale="es">{children}</RootShell>;
}
