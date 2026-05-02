// Mirrors backend priority logic for frontend top-N display.
const TYPE_WEIGHT = { Placement: 3, Result: 2, Event: 1 };

export function score(n) {
  const w = TYPE_WEIGHT[n.Type] ?? 0;
  const ts = new Date(n.Timestamp).getTime() || 0;
  return w * 1e15 + ts;
}

/** Returns notifications sorted highest-priority-first. */
export function sortByPriority(list) {
  return [...list].sort((a, b) => score(b) - score(a));
}

/** Returns top N highest-priority items. */
export function topN(list, n) {
  return sortByPriority(list).slice(0, n);
}
