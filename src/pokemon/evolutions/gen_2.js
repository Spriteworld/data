import { Evolution, EVOLUTION_METHOD } from '../../evolution.js';

/**
 * Gen 2 evolution chains (Gold / Silver / Crystal).
 * Includes:
 *   • New Gen 2 Pokémon lines (Chikorita through Larvitar)
 *   • New evolutions added to Gen 1 Pokémon in Gen 2
 *     (Golbat→Crobat, Gloom→Bellossom, Slowpoke→Slowking, etc.)
 *   • Baby Pokémon introduced in Gen 2 that pre-evolve Gen 1 Pokémon
 *     (Pichu, Cleffa, Igglybuff, Smoochum, Elekid, Magby)
 *
 * Merge with gen_1.js to get all evolutions available in GSC.
 */
export const EVOLUTIONS = {
  // ═══════════════════════════════════════════════════════════════════════════
  // Gen 1 Pokémon — new evolutions unlocked in Gen 2
  // ═══════════════════════════════════════════════════════════════════════════

  // Golbat → Crobat (friendship)
  42:  [new Evolution(EVOLUTION_METHOD.FRIENDSHIP, null, 169)],

  // Gloom → Bellossom (Sun Stone; Leaf Stone→Vileplume already in gen_1.js)
  44:  [new Evolution(EVOLUTION_METHOD.ITEM, 'Sun Stone', 182)],

  // Poliwhirl → Politoed (trade w/ King's Rock; Water Stone→Poliwrath in gen_1.js)
  61:  [new Evolution(EVOLUTION_METHOD.TRADE_ITEM, "King's Rock", 186)],

  // Slowpoke → Slowking (trade w/ King's Rock; Level 37→Slowbro in gen_1.js)
  79:  [new Evolution(EVOLUTION_METHOD.TRADE_ITEM, "King's Rock", 199)],

  // Onix → Steelix (trade w/ Metal Coat)
  95:  [new Evolution(EVOLUTION_METHOD.TRADE_ITEM, 'Metal Coat', 208)],

  // Chansey → Blissey (friendship)
  113: [new Evolution(EVOLUTION_METHOD.FRIENDSHIP, null, 242)],

  // Seadra → Kingdra (trade w/ Dragon Scale)
  117: [new Evolution(EVOLUTION_METHOD.TRADE_ITEM, 'Dragon Scale', 230)],

  // Scyther → Scizor (trade w/ Metal Coat)
  123: [new Evolution(EVOLUTION_METHOD.TRADE_ITEM, 'Metal Coat', 212)],

  // Eevee → Espeon (friendship, day) / Umbreon (friendship, night)
  133: [
    new Evolution(EVOLUTION_METHOD.FRIENDSHIP_DAY,   null, 196),
    new Evolution(EVOLUTION_METHOD.FRIENDSHIP_NIGHT, null, 197),
  ],

  // Porygon → Porygon2 (trade w/ Up-Grade)
  137: [new Evolution(EVOLUTION_METHOD.TRADE_ITEM, 'Up-Grade', 233)],

  // ═══════════════════════════════════════════════════════════════════════════
  // Gen 2 baby Pokémon → their evolutions
  // ═══════════════════════════════════════════════════════════════════════════

  // Pichu → Pikachu
  172: [new Evolution(EVOLUTION_METHOD.FRIENDSHIP, null, 25)],

  // Cleffa → Clefairy
  173: [new Evolution(EVOLUTION_METHOD.FRIENDSHIP, null, 35)],

  // Igglybuff → Jigglypuff
  174: [new Evolution(EVOLUTION_METHOD.FRIENDSHIP, null, 39)],

  // Smoochum → Jynx
  238: [new Evolution(EVOLUTION_METHOD.LEVEL, 30, 124)],

  // Elekid → Electabuzz
  239: [new Evolution(EVOLUTION_METHOD.LEVEL, 30, 125)],

  // Magby → Magmar
  240: [new Evolution(EVOLUTION_METHOD.LEVEL, 30, 126)],

  // ═══════════════════════════════════════════════════════════════════════════
  // New Gen 2 Pokémon
  // ═══════════════════════════════════════════════════════════════════════════

  // ── Johto starters ───────────────────────────────────────────────────────
  152: [new Evolution(EVOLUTION_METHOD.LEVEL, 16, 153)],
  153: [new Evolution(EVOLUTION_METHOD.LEVEL, 32, 154)],
  155: [new Evolution(EVOLUTION_METHOD.LEVEL, 14, 156)],
  156: [new Evolution(EVOLUTION_METHOD.LEVEL, 36, 157)],
  158: [new Evolution(EVOLUTION_METHOD.LEVEL, 18, 159)],
  159: [new Evolution(EVOLUTION_METHOD.LEVEL, 30, 160)],

  // ── Early-route Pokémon ───────────────────────────────────────────────────
  // Sentret → Furret
  161: [new Evolution(EVOLUTION_METHOD.LEVEL, 15, 162)],

  // Hoothoot → Noctowl
  163: [new Evolution(EVOLUTION_METHOD.LEVEL, 20, 164)],

  // Ledyba → Ledian
  165: [new Evolution(EVOLUTION_METHOD.LEVEL, 18, 166)],

  // Spinarak → Ariados
  167: [new Evolution(EVOLUTION_METHOD.LEVEL, 22, 168)],

  // Chinchou → Lanturn
  170: [new Evolution(EVOLUTION_METHOD.LEVEL, 27, 171)],

  // ── Togepi line ───────────────────────────────────────────────────────────
  175: [new Evolution(EVOLUTION_METHOD.FRIENDSHIP, null, 176)],

  // ── Psychic bird ─────────────────────────────────────────────────────────
  // Natu → Xatu
  177: [new Evolution(EVOLUTION_METHOD.LEVEL, 25, 178)],

  // ── Mareep line ───────────────────────────────────────────────────────────
  179: [new Evolution(EVOLUTION_METHOD.LEVEL, 15, 180)],
  180: [new Evolution(EVOLUTION_METHOD.LEVEL, 30, 181)],

  // ── Marill line ───────────────────────────────────────────────────────────
  // Marill → Azumarill
  183: [new Evolution(EVOLUTION_METHOD.LEVEL, 18, 184)],

  // ── Hoppip line ───────────────────────────────────────────────────────────
  187: [new Evolution(EVOLUTION_METHOD.LEVEL, 18, 188)],
  188: [new Evolution(EVOLUTION_METHOD.LEVEL, 27, 189)],

  // ── Sunkern → Sunflora (Sun Stone) ───────────────────────────────────────
  191: [new Evolution(EVOLUTION_METHOD.ITEM, 'Sun Stone', 192)],

  // ── Wooper line ───────────────────────────────────────────────────────────
  // Wooper → Quagsire
  194: [new Evolution(EVOLUTION_METHOD.LEVEL, 20, 195)],

  // ── Pineco → Forretress ───────────────────────────────────────────────────
  204: [new Evolution(EVOLUTION_METHOD.LEVEL, 31, 205)],

  // ── Snubbull → Granbull ───────────────────────────────────────────────────
  209: [new Evolution(EVOLUTION_METHOD.LEVEL, 23, 210)],

  // ── Teddiursa → Ursaring ─────────────────────────────────────────────────
  216: [new Evolution(EVOLUTION_METHOD.LEVEL, 30, 217)],

  // ── Slugma → Magcargo ─────────────────────────────────────────────────────
  218: [new Evolution(EVOLUTION_METHOD.LEVEL, 38, 219)],

  // ── Swinub → Piloswine ───────────────────────────────────────────────────
  220: [new Evolution(EVOLUTION_METHOD.LEVEL, 33, 221)],

  // ── Remoraid → Octillery ──────────────────────────────────────────────────
  223: [new Evolution(EVOLUTION_METHOD.LEVEL, 25, 224)],

  // ── Houndour → Houndoom ──────────────────────────────────────────────────
  228: [new Evolution(EVOLUTION_METHOD.LEVEL, 24, 229)],

  // ── Phanpy → Donphan ─────────────────────────────────────────────────────
  231: [new Evolution(EVOLUTION_METHOD.LEVEL, 25, 232)],

  // ── Tyrogue — stat-based branching at Lv.20 ───────────────────────────────
  236: [
    new Evolution(EVOLUTION_METHOD.LEVEL_ATK_GT_DEF, 20, 106),  // → Hitmonlee
    new Evolution(EVOLUTION_METHOD.LEVEL_ATK_LT_DEF, 20, 107),  // → Hitmonchan
    new Evolution(EVOLUTION_METHOD.LEVEL_ATK_EQ_DEF, 20, 237),  // → Hitmontop
  ],

  // ── Larvitar line ─────────────────────────────────────────────────────────
  246: [new Evolution(EVOLUTION_METHOD.LEVEL, 30, 247)],
  247: [new Evolution(EVOLUTION_METHOD.LEVEL, 55, 248)],
};
