import type { Metadata, Viewport } from "next";
import { Pixelify_Sans, Press_Start_2P, Space_Grotesk } from "next/font/google";
import { GameProvider } from "@/context/GameContext";
import { profile, seo } from "@/data/profile";
import "./globals.css";

// Press Start 2P: HUD, etiquetas y botones · Pixelify Sans: títulos de mundo ·
// Space Grotesk: texto de lectura.
const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
  display: "swap",
});

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  variable: "--font-pixelify",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  ...(seo.siteUrl ? { metadataBase: new URL(seo.siteUrl) } : {}),
  title: seo.title,
  description: seo.description,
  applicationName: seo.title,
  authors: [{ name: profile.fullName, url: profile.contact.github.href }],
  creator: profile.fullName,
  keywords: [
    profile.fullName,
    profile.role,
    profile.city,
    "portafolio",
    "desarrollador full stack",
    "Python",
    "FastAPI",
    "Django",
    "React",
    "Next.js",
    "TypeScript",
  ],
  openGraph: {
    type: "website",
    locale: seo.locale,
    title: seo.title,
    description: seo.description,
    siteName: seo.title,
  },
  twitter: {
    card: "summary",
    title: seo.title,
    description: seo.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#070d1f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${pressStart.variable} ${pixelify.variable} ${spaceGrotesk.variable}`}>
      <body className="font-body antialiased">
        <GameProvider>{children}</GameProvider>
      </body>
    </html>
  );
}
