export function normaliseExact(value: string): string {
  return value.toLowerCase().trim().replace(/\s+/g, ' ');
}

export function normaliseName(value: string): string {
  return normaliseExact(value)
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(/(^| )pvt(?= |$)/g, '$1private')
    .replace(/(^| )ltd(?= |$)/g, '$1limited');
}
