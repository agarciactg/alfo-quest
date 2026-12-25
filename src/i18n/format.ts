/** Rellena una plantilla: fmt("Paso {n} de {total}", { n: 2, total: 6 }) → "Paso 2 de 6". */
export const fmt = (template: string, vars: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
