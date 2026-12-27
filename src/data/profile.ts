// Datos personales y de contacto. Textos copiados literalmente de
// docs/diseno/referencia-juego.dc.html y CLAUDE.md §7.

export interface ContactLink {
  /** Etiqueta pixel (Press Start 2P). */
  label: string;
  /** Texto visible del enlace. */
  display: string;
  href: string;
}

export interface Profile {
  fullName: string;
  shortName: string;
  /** Nombre en el HUD y en el título de la pantalla de inicio. */
  heroName: string;
  gameTitle: string;
  role: string;
  university: string;
  city: string;
  country: string;
  contact: {
    github: ContactLink;
    linkedin: ContactLink;
    email: ContactLink & { address: string };
  };
  cv: { href: string; fileName: string };
  copyright: string;
}

export const profile: Profile = {
  fullName: "Andrés Alfonso García Álvarez",
  shortName: "Andrés García",
  heroName: "ANDRÉS",
  gameTitle: "THE ADVENTURE OF LIFE",
  role: "Ingeniero Informático",
  university: "Corporación Universitaria Autónoma de Nariño (Aunar)",
  city: "Cartagena",
  country: "Colombia",
  contact: {
    github: {
      label: "GITHUB",
      display: "github.com/agarciactg",
      href: "https://github.com/agarciactg",
    },
    linkedin: {
      label: "LINKEDIN",
      display: "in/agarciactg",
      href: "https://www.linkedin.com/in/agarciactg/",
    },
    email: {
      label: "CORREO",
      display: "agarciactg@gmail.com",
      address: "agarciactg@gmail.com",
      href: "mailto:agarciactg@gmail.com",
    },
  },
  cv: { href: "/cv/CV-Andres-Garcia.pdf", fileName: "CV-Andres-Garcia.pdf" },
  copyright: "© 2026 ANDRÉS GARCÍA",
};

/** Metadatos SEO / Open Graph (español). */
export const seo = {
  title: "Andrés – The Adventure of Life",
  description:
    "Portafolio de Andrés García, Ingeniero Informático de Cartagena. Un videojuego retro pixel art con sus proyectos full stack, su stack, sus logros y su contacto.",
  locale: "es_CO",
  /**
   * URL pública del sitio (Open Graph, canonical y hreflang). En Vercel se toma
   * sola del dominio de producción (VERCEL_PROJECT_PRODUCTION_URL, p. ej.
   * alfo-quest.vercel.app o un dominio propio); NEXT_PUBLIC_SITE_URL la fija a mano.
   */
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : null),
};
