/**
 * Search over destinations and astronomical objects. Pure and dependency free.
 * Entries: { id, title, kind, aliases?: string[], action: { type, ... } }.
 */
const normalize = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

export function createSearchIndex(entries) {
  const rows = entries.map((entry) => ({
    entry,
    title: normalize(entry.title),
    terms: [normalize(entry.title), ...(entry.aliases || []).map(normalize)].filter(Boolean)
  }));

  return {
    get size() { return rows.length; },
    search(query, limit = 8) {
      const q = normalize(query);
      if (!q) return [];
      const tokens = q.split(' ');
      const scored = [];
      for (const row of rows) {
        let best = 0;
        for (const term of row.terms) {
          if (term === q) best = Math.max(best, 100);
          else if (term.startsWith(q)) best = Math.max(best, 80);
          else if (term.split(' ').some((w) => w.startsWith(q))) best = Math.max(best, 60);
          else if (tokens.every((t) => term.includes(t))) best = Math.max(best, 40);
        }
        if (best) scored.push({ entry: row.entry, score: best - Math.min(row.title.length, 30) / 100 });
      }
      return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((r) => r.entry);
    }
  };
}
