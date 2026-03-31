/**
 * Pokémon Showdown team-export parser.
 *
 * Converts the plain-text format produced by Showdown's "Export" button into
 * the array of Pokémon config objects expected by BattlePokemon / BattleTeam.
 *
 * Supported fields:
 *   Species / Nickname (Species) @ Item
 *   Ability: …
 *   Level: …
 *   Shiny: Yes
 *   EVs: 252 HP / 4 Atk / 252 Spe
 *   <Nature> Nature
 *   IVs: 0 Atk / 30 SpA         (only non-31 values need to be listed)
 *   - Move Name
 *
 * Pokédex / move pool source: national dex through Gen 9 (1025 species) for
 * species lookup; Gen 8 move pool (663 moves) for move validation.
 */

import { Pokedex, Moves, GAMES, NATURES, STATS, GENDERS, TYPES } from '../index.js';

// ── Stat abbreviation → STATS key ─────────────────────────────────────────────

const STAT_ABBREV = {
  hp:  STATS.HP,
  atk: STATS.ATTACK,
  def: STATS.DEFENSE,
  spa: STATS.SPECIAL_ATTACK,
  spd: STATS.SPECIAL_DEFENSE,
  spe: STATS.SPEED,
};

// ── Lazy lookup tables ─────────────────────────────────────────────────────────

let _speciesByName = null;
let _moveByName    = null;
let _natureLookup  = null;

/**
 * Returns a map of lowercase species name → national dex ID.
 * Lazily populated from the full national dex (Gen 1–9) on first call.
 *
 * @return {Record<string, number>}
 */
function speciesByName() {
  if (!_speciesByName) {
    const entries = new Pokedex().getPokedexByGeneration('all');
    _speciesByName = {};
    for (const entry of entries) {
      if (entry.species) {
        _speciesByName[entry.species.toLowerCase()] = entry.nat_dex_id;
      }
    }
  }
  return _speciesByName;
}

/**
 * Returns a map of lowercase move name → move object.
 * Lazily populated from the Gen 8 move pool on first call.
 *
 * @return {Record<string, object>}
 */
function moveByName() {
  if (!_moveByName) {
    const moves = Moves.getMovesByGameId(GAMES.POKEMON_CHAMPIONS);
    _moveByName = {};
    for (const m of Object.values(moves)) {
      if (m.name) _moveByName[m.name.toLowerCase()] = m;
    }
  }
  return _moveByName;
}

/**
 * Returns a map of lowercase nature name → NATURES value.
 *
 * @return {Record<string, *>}
 */
function natureLookup() {
  if (!_natureLookup) {
    _natureLookup = {};
    for (const [key, val] of Object.entries(NATURES)) {
      _natureLookup[key.toLowerCase()] = val;
    }
  }
  return _natureLookup;
}

// ── Line parsers ───────────────────────────────────────────────────────────────

/**
 * Parses the first line of a Pokémon block.
 *
 * Handled formats:
 *   Species @ Item
 *   Species (M) @ Item
 *   Nickname (Species) @ Item
 *   Nickname (Species) (M) @ Item
 *   Species                    (no item)
 *
 * @param {string} line
 * @return {{ speciesName: string, nickname: string|null, item: string|null, gender: string|null }}
 */
function parseFirstLine(line) {
  const atIdx  = line.indexOf(' @ ');
  const main   = (atIdx >= 0 ? line.slice(0, atIdx) : line).trim();
  const item   = atIdx >= 0 ? line.slice(atIdx + 3).trim() : null;

  let gender  = null;
  let cleaned = main;

  // Strip gender marker (M) / (F) before inspecting the rest.
  const genderMatch = cleaned.match(/\s*\((M|F)\)\s*/);
  if (genderMatch) {
    gender  = genderMatch[1] === 'M' ? GENDERS.MALE : GENDERS.FEMALE;
    cleaned = cleaned.replace(genderMatch[0], ' ').trim();
  }

  // If there is still a parenthesised group, the text before it is the nickname
  // and the group itself is the species name.
  const nicknameMatch = cleaned.match(/^(.+?)\s*\((.+)\)$/);
  let nickname    = null;
  let speciesName = cleaned;
  if (nicknameMatch) {
    nickname    = nicknameMatch[1].trim();
    speciesName = nicknameMatch[2].trim();
  }

  return { speciesName, nickname, item, gender };
}

/**
 * Parses an EV/IV line ("252 HP / 4 Atk / 0 Spe") into a full stat object.
 *
 * @param {string}  line          The value part after "EVs: " / "IVs: ".
 * @param {number}  defaultValue  Value to use for stats not mentioned (0 for EVs, 31 for IVs).
 * @return {Record<string, number>}
 */
function parseStatLine(line, defaultValue) {
  const stats = Object.fromEntries(Object.values(STATS).map(s => [s, defaultValue]));
  for (const part of line.split('/')) {
    const m = part.trim().match(/^(\d+)\s+(\w+)$/);
    if (!m) continue;
    const key = STAT_ABBREV[m[2].toLowerCase()];
    if (key) stats[key] = parseInt(m[1], 10);
  }
  return stats;
}

// ── Public API ─────────────────────────────────────────────────────────────────

/**
 * Parses a single blank-line-delimited Pokémon block from a Showdown export.
 *
 * @param {string} block
 * @param {number} [pid=1]  Slot index used as the Pokémon's pid.
 * @return {object|null}    Pokémon config object, or null if the block is invalid.
 */
export function parsePokemon(block, pid = 1) {
  const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
  if (!lines.length) return null;

  // ── First line: name / item ──────────────────────────────────────────────────
  const { speciesName, nickname, item, gender: firstLineGender } = parseFirstLine(lines[0]);

  const species = speciesByName()[speciesName.toLowerCase()];
  if (!species) {
    console.warn(`[showdown] Unknown species: "${speciesName}" — skipping.`);
    return null;
  }

  // ── Remaining lines ──────────────────────────────────────────────────────────
  let ability         = null;
  let level           = 100;
  let gender          = firstLineGender;
  let isShiny         = false;
  let nature          = null;
  let evs             = null;
  let ivs             = null;
  let hiddenPowerType = null;
  const moves = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith('- ')) {
      let raw = line.slice(2).trim().split('/')[0].trim();

      // "Hidden Power [Fire]" → resolve as "hidden power", capture the type.
      const hpMatch = raw.match(/^hidden power\s*\[(\w+)\]$/i);
      if (hpMatch) {
        const t = hpMatch[1].toUpperCase();
        if (Object.values(TYPES).includes(t)) hiddenPowerType = t;
        raw = 'hidden power';
      }

      const moveData = moveByName()[raw.toLowerCase()];
      if (!moveData) {
        console.warn(`[showdown] Move not in game pool: "${raw}" — skipping.`);
      } else {
        moves.push({ name: moveData.name, pp: { max: moveData.pp, current: moveData.pp } });
      }

    } else if (line.startsWith('Ability:')) {
      ability = { name: line.slice(8).trim() };

    } else if (line.startsWith('Level:')) {
      level = parseInt(line.slice(6).trim(), 10) || 100;

    } else if (line.startsWith('Shiny: Yes')) {
      isShiny = true;

    } else if (line.startsWith('EVs:')) {
      evs = parseStatLine(line.slice(4).trim(), 0);

    } else if (line.startsWith('IVs:')) {
      ivs = parseStatLine(line.slice(4).trim(), 31);

    } else if (line.endsWith(' Nature')) {
      const natureName = line.slice(0, -7).trim().toLowerCase();
      nature = natureLookup()[natureName] ?? null;

    } else if (line === '(M)') {
      gender = GENDERS.MALE;
    } else if (line === '(F)') {
      gender = GENDERS.FEMALE;
    }
  }

  return {
    game:    GAMES.POKEMON_CHAMPIONS,
    pid,
    species,
    nickname: nickname ?? speciesName.toUpperCase(),
    level,
    nature:   nature ?? NATURES.HARDY,
    ability:  ability ?? { name: 'none' },
    gender:   gender  ?? GENDERS.MALE,
    isShiny,
    item:          item ?? null,
    hiddenPowerType,
    moves:    moves.slice(0, 4),
    ivs:      ivs  ?? Object.fromEntries(Object.values(STATS).map(s => [s, 31])),
    evs:      evs  ?? Object.fromEntries(Object.values(STATS).map(s => [s, 0])),
    exp: 0,
  };
}

/**
 * Parses a full Showdown team export (multiple blank-line-separated blocks).
 *
 * @param {string} text Full team text from Showdown's Export button.
 * @return {object[]}   Array of up to 6 Pokémon config objects.
 */
export function parseTeam(text) {
  return (text ?? '')
    .split(/\n\n+/)
    .map(b => b.trim())
    .filter(Boolean)
    .map((block, i) => parsePokemon(block, i + 1))
    .filter(Boolean)
    .slice(0, 6);
}
