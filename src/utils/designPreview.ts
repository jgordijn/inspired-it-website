/** Design comparisons load multiple pages at once and must not count as site visits. */
export function isDesignPreview(pathname: string): boolean {
  return /^\/(compare|concepts|design)(?:\/|$)/.test(pathname);
}
