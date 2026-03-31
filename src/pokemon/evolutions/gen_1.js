import { Evolution, EVOLUTION_METHOD } from '../../evolution.js';

/**
 * Gen 1 evolution chains.
 * Keys are national Pokédex IDs.
 * Values are arrays of Evolution instances (one per possible target).
 *
 * Only evolutions available in the original RBY games are listed here.
 * Gen 2+ additions to Gen 1 chains (Eevee→Espeon/Umbreon, Golbat→Crobat,
 * Slowpoke→Slowking, etc.) live in gen_2.js.
 */
export const EVOLUTIONS = {
  // ── Grass starters ───────────────────────────────────────────────────────
  1:   [new Evolution(EVOLUTION_METHOD.LEVEL, 16,  2)],
  2:   [new Evolution(EVOLUTION_METHOD.LEVEL, 32,  3)],

  // ── Fire starters ────────────────────────────────────────────────────────
  4:   [new Evolution(EVOLUTION_METHOD.LEVEL, 16,  5)],
  5:   [new Evolution(EVOLUTION_METHOD.LEVEL, 36,  6)],

  // ── Water starters ───────────────────────────────────────────────────────
  7:   [new Evolution(EVOLUTION_METHOD.LEVEL, 16,  8)],
  8:   [new Evolution(EVOLUTION_METHOD.LEVEL, 36,  9)],

  // ── Bug lines ────────────────────────────────────────────────────────────
  10:  [new Evolution(EVOLUTION_METHOD.LEVEL,  7, 11)],
  11:  [new Evolution(EVOLUTION_METHOD.LEVEL, 10, 12)],
  13:  [new Evolution(EVOLUTION_METHOD.LEVEL,  7, 14)],
  14:  [new Evolution(EVOLUTION_METHOD.LEVEL, 10, 15)],

  // ── Bird lines ───────────────────────────────────────────────────────────
  16:  [new Evolution(EVOLUTION_METHOD.LEVEL, 18, 17)],
  17:  [new Evolution(EVOLUTION_METHOD.LEVEL, 36, 18)],

  // ── Rodents / serpents ───────────────────────────────────────────────────
  19:  [new Evolution(EVOLUTION_METHOD.LEVEL, 20, 20)],
  21:  [new Evolution(EVOLUTION_METHOD.LEVEL, 20, 22)],
  23:  [new Evolution(EVOLUTION_METHOD.LEVEL, 22, 24)],

  // ── Pikachu line ─────────────────────────────────────────────────────────
  25:  [new Evolution(EVOLUTION_METHOD.ITEM, 'Thunder Stone', 26)],

  // ── Sand/ground ──────────────────────────────────────────────────────────
  27:  [new Evolution(EVOLUTION_METHOD.LEVEL, 22, 28)],

  // ── Nidoran lines ────────────────────────────────────────────────────────
  29:  [new Evolution(EVOLUTION_METHOD.LEVEL, 16, 30)],
  30:  [new Evolution(EVOLUTION_METHOD.ITEM, 'Moon Stone', 31)],
  32:  [new Evolution(EVOLUTION_METHOD.LEVEL, 16, 33)],
  33:  [new Evolution(EVOLUTION_METHOD.ITEM, 'Moon Stone', 34)],

  // ── Fairy / Normal stones ─────────────────────────────────────────────────
  35:  [new Evolution(EVOLUTION_METHOD.ITEM, 'Moon Stone',  36)],
  37:  [new Evolution(EVOLUTION_METHOD.ITEM, 'Fire Stone',  38)],
  39:  [new Evolution(EVOLUTION_METHOD.ITEM, 'Moon Stone',  40)],

  // ── Poison / bat ─────────────────────────────────────────────────────────
  41:  [new Evolution(EVOLUTION_METHOD.LEVEL, 22, 42)],

  // ── Grass lines ──────────────────────────────────────────────────────────
  43:  [new Evolution(EVOLUTION_METHOD.LEVEL, 21, 44)],
  44:  [new Evolution(EVOLUTION_METHOD.ITEM, 'Leaf Stone', 45)],
  46:  [new Evolution(EVOLUTION_METHOD.LEVEL, 24, 47)],
  48:  [new Evolution(EVOLUTION_METHOD.LEVEL, 31, 49)],

  // ── Ground ───────────────────────────────────────────────────────────────
  50:  [new Evolution(EVOLUTION_METHOD.LEVEL, 26, 51)],

  // ── Normal ───────────────────────────────────────────────────────────────
  52:  [new Evolution(EVOLUTION_METHOD.LEVEL, 28, 53)],

  // ── Water ────────────────────────────────────────────────────────────────
  54:  [new Evolution(EVOLUTION_METHOD.LEVEL, 33, 55)],

  // ── Fighting ─────────────────────────────────────────────────────────────
  56:  [new Evolution(EVOLUTION_METHOD.LEVEL, 28, 57)],

  // ── Fire ─────────────────────────────────────────────────────────────────
  58:  [new Evolution(EVOLUTION_METHOD.ITEM, 'Fire Stone', 59)],

  // ── Water / Psychic ───────────────────────────────────────────────────────
  60:  [new Evolution(EVOLUTION_METHOD.LEVEL, 25, 61)],
  61:  [new Evolution(EVOLUTION_METHOD.ITEM, 'Water Stone', 62)],

  // ── Psychic trade line ────────────────────────────────────────────────────
  63:  [new Evolution(EVOLUTION_METHOD.LEVEL, 16, 64)],
  64:  [new Evolution(EVOLUTION_METHOD.TRADE, null, 65)],

  // ── Fighting trade line ───────────────────────────────────────────────────
  66:  [new Evolution(EVOLUTION_METHOD.LEVEL, 28, 67)],
  67:  [new Evolution(EVOLUTION_METHOD.TRADE, null, 68)],

  // ── Grass / poison ───────────────────────────────────────────────────────
  69:  [new Evolution(EVOLUTION_METHOD.LEVEL, 21, 70)],
  70:  [new Evolution(EVOLUTION_METHOD.ITEM, 'Leaf Stone', 71)],

  // ── Jellyfish ────────────────────────────────────────────────────────────
  72:  [new Evolution(EVOLUTION_METHOD.LEVEL, 30, 73)],

  // ── Rock trade line ───────────────────────────────────────────────────────
  74:  [new Evolution(EVOLUTION_METHOD.LEVEL, 25, 75)],
  75:  [new Evolution(EVOLUTION_METHOD.TRADE, null, 76)],

  // ── Fire horse ───────────────────────────────────────────────────────────
  77:  [new Evolution(EVOLUTION_METHOD.LEVEL, 40, 78)],

  // ── Water / Psychic ───────────────────────────────────────────────────────
  79:  [new Evolution(EVOLUTION_METHOD.LEVEL, 37, 80)],

  // ── Electric ─────────────────────────────────────────────────────────────
  81:  [new Evolution(EVOLUTION_METHOD.LEVEL, 30, 82)],

  // ── Bird ─────────────────────────────────────────────────────────────────
  84:  [new Evolution(EVOLUTION_METHOD.LEVEL, 31, 85)],

  // ── Sea lion ─────────────────────────────────────────────────────────────
  86:  [new Evolution(EVOLUTION_METHOD.LEVEL, 34, 87)],

  // ── Sludge ───────────────────────────────────────────────────────────────
  88:  [new Evolution(EVOLUTION_METHOD.LEVEL, 38, 89)],

  // ── Shell / Water stone ───────────────────────────────────────────────────
  90:  [new Evolution(EVOLUTION_METHOD.ITEM, 'Water Stone', 91)],

  // ── Ghost trade line ──────────────────────────────────────────────────────
  92:  [new Evolution(EVOLUTION_METHOD.LEVEL, 25, 93)],
  93:  [new Evolution(EVOLUTION_METHOD.TRADE, null, 94)],

  // ── Psychic ──────────────────────────────────────────────────────────────
  96:  [new Evolution(EVOLUTION_METHOD.LEVEL, 26, 97)],

  // ── Water ────────────────────────────────────────────────────────────────
  98:  [new Evolution(EVOLUTION_METHOD.LEVEL, 28, 99)],

  // ── Electric ─────────────────────────────────────────────────────────────
  100: [new Evolution(EVOLUTION_METHOD.LEVEL, 30, 101)],

  // ── Grass / Egg ──────────────────────────────────────────────────────────
  102: [new Evolution(EVOLUTION_METHOD.ITEM, 'Leaf Stone', 103)],

  // ── Ground ───────────────────────────────────────────────────────────────
  104: [new Evolution(EVOLUTION_METHOD.LEVEL, 28, 105)],

  // ── Poison ───────────────────────────────────────────────────────────────
  109: [new Evolution(EVOLUTION_METHOD.LEVEL, 35, 110)],

  // ── Rock / Ground ────────────────────────────────────────────────────────
  111: [new Evolution(EVOLUTION_METHOD.LEVEL, 42, 112)],

  // ── Water ────────────────────────────────────────────────────────────────
  116: [new Evolution(EVOLUTION_METHOD.LEVEL, 32, 117)],

  // ── Water ────────────────────────────────────────────────────────────────
  118: [new Evolution(EVOLUTION_METHOD.LEVEL, 33, 119)],

  // ── Water stone ──────────────────────────────────────────────────────────
  120: [new Evolution(EVOLUTION_METHOD.ITEM, 'Water Stone', 121)],

  // ── Water ────────────────────────────────────────────────────────────────
  129: [new Evolution(EVOLUTION_METHOD.LEVEL, 20, 130)],

  // ── Eevee — stone evolutions (Gen 1 only; Gen 2 adds Espeon/Umbreon) ──────
  133: [
    new Evolution(EVOLUTION_METHOD.ITEM, 'Water Stone',   134),
    new Evolution(EVOLUTION_METHOD.ITEM, 'Thunder Stone', 135),
    new Evolution(EVOLUTION_METHOD.ITEM, 'Fire Stone',    136),
  ],

  // ── Fossil lines ─────────────────────────────────────────────────────────
  138: [new Evolution(EVOLUTION_METHOD.LEVEL, 40, 139)],
  140: [new Evolution(EVOLUTION_METHOD.LEVEL, 40, 141)],

  // ── Dragon line ──────────────────────────────────────────────────────────
  147: [new Evolution(EVOLUTION_METHOD.LEVEL, 30, 148)],
  148: [new Evolution(EVOLUTION_METHOD.LEVEL, 55, 149)],
};
