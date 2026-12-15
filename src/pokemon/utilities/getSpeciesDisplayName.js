/**
 * Resolve a pokedex entry to the human-readable name shown in UI surfaces.
 *
 * Most species' canonical `species` field (a snake_case or spaced identifier) doubles
 * as a good display name once each word is capitalised ('tapu koko' → 'Tapu Koko'). The handful that need real punctuation
 * or special glyphs (Mr. Mime, Ho-Oh, Farfetch'd, Mime Jr., …) carry an
 * explicit `displayName` field which always wins.
 *
 * @param {object|null|undefined} entry - A pokedex entry, e.g. POKEDEX.NIDORAN_M
 * @returns {string} Display name, e.g. "Nidoran♀" / "Mr. Mime" / "Type: Null" / "Bulbasaur"
 */
export function getSpeciesDisplayName(entry) {
  if (entry?.displayName) return entry.displayName;
  return (entry?.species ?? '')
    .split(/[_\s]+/)
    .map(w => (w ? w.charAt(0).toUpperCase() + w.slice(1) : ''))
    .join(' ');
}
