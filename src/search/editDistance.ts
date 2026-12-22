// Only explore edits within the remaining budget (at most two).
export function editDistance(a: string, b: string, limit: number): number {
  if (Math.abs(a.length - b.length) > limit) return Infinity;
  if (a === b) return 0;
  if (!limit) return Infinity;

  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (i === a.length || i === b.length) return Math.abs(a.length - b.length);

  const swap = a[i] === b[i + 1] && a[i + 1] === b[i];
  return 1 + Math.min(
    editDistance(a.slice(i + 1), b.slice(i + 1), limit - 1),
    editDistance(a.slice(i), b.slice(i + 1), limit - 1),
    editDistance(a.slice(i + 1), b.slice(i), limit - 1),
    swap ? editDistance(a.slice(i + 2), b.slice(i + 2), limit - 1) : Infinity,
  );
}

export function wordDistance(term: string, word: string): number {
  if (term.length < 4 || ['private', 'limited'].includes(term) || ['private', 'limited'].includes(word)) {
    return Infinity;
  }
  return editDistance(term, word, term.length < 8 ? 1 : 2);
}
