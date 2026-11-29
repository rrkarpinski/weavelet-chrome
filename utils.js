// Format required for server-side validation: exactly 16 lowercase hex characters [0-9a-f], no separators —
// the hex encoding of 8 cryptographically random bytes.
export function generateProfileId() {
  return [...crypto.getRandomValues(new Uint8Array(8))]
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
}

export function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}


// ── Aggregate Analytics ──
const MAX_MISSING_WORDS = 200;

export function emptyStats() {
  return { sessions: 0, pctSum: 0, highCov: 0, missing: {} };
}

export function normalizeStats(s) {
  return (s && typeof s === 'object' && !Array.isArray(s) && 'sessions' in s) ? s : emptyStats();
}

export function addSnapshot(stats, d) {
  stats.sessions += 1;
  stats.pctSum += Number(d.avgPct) || 0;
  stats.highCov += Number(d.highCoverageCount) || 0;
  for (const w of (d.topMissing || [])) stats.missing[w] = (stats.missing[w] || 0) + 1;
  const entries = Object.entries(stats.missing);
  if (entries.length > MAX_MISSING_WORDS) {
    stats.missing = Object.fromEntries(entries.sort((a, b) => b[1] - a[1]).slice(0, MAX_MISSING_WORDS));
  }
  return stats;
}
