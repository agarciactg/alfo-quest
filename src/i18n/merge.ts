// Ayudas para escribir las traducciones sin repetir la estructura (colores,
// enlaces, imágenes…): se parte del contenido en español y se sustituyen textos.

/** Sustituye, elemento a elemento, los campos de texto de una lista. */
export function withTexts<T extends object>(base: readonly T[], texts: readonly Partial<T>[]): T[] {
  if (texts.length !== base.length) throw new Error(`withTexts: se esperaban ${base.length} elementos y llegaron ${texts.length}`);
  return base.map((item, i) => ({ ...item, ...texts[i] }));
}
