/** Human readable byte size, localized ("1.2 MB" / "1,2 Mo"). */
export function formatBytes(bytes: number, lang: 'en' | 'fr'): string {
  const units = lang === 'fr' ? ['o', 'Ko', 'Mo', 'Go'] : ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  const digits = unit === 0 ? 0 : value < 10 ? 2 : 1;
  return `${value.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US', { maximumFractionDigits: digits })} ${units[unit]}`;
}

/** Formats a number with the language's separators. */
export function formatNumber(value: number, lang: 'en' | 'fr', digits = 0): string {
  return value.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US', { maximumFractionDigits: digits });
}
