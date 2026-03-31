import { Evolution, EVOLUTION_METHOD } from '../../evolution.js';

/**
 * Gen 3 evolution chains (Ruby / Sapphire / Emerald / FireRed / LeafGreen).
 * Includes:
 *   • New Gen 3 Pokémon lines (Treecko through Beldum)
 *   • Baby Pokémon introduced in Gen 3 that pre-evolve prior Pokémon (Azurill, Wynaut)
 *
 * Merge with gen_1.js and gen_2.js to get all evolutions available in Gen 3 games.
 */
export const EVOLUTIONS = {
  // ═══════════════════════════════════════════════════════════════════════════
  // Gen 3 baby Pokémon → their evolutions
  // ═══════════════════════════════════════════════════════════════════════════

  // Azurill → Marill (friendship)
  298: [new Evolution(EVOLUTION_METHOD.FRIENDSHIP, null, 183)],

  // Wynaut → Wobbuffet
  360: [new Evolution(EVOLUTION_METHOD.LEVEL, 15, 202)],

  // ═══════════════════════════════════════════════════════════════════════════
  // New Gen 3 Pokémon
  // ═══════════════════════════════════════════════════════════════════════════

  // ── Hoenn starters ───────────────────────────────────────────────────────
  252: [new Evolution(EVOLUTION_METHOD.LEVEL, 16, 253)],
  253: [new Evolution(EVOLUTION_METHOD.LEVEL, 36, 254)],
  255: [new Evolution(EVOLUTION_METHOD.LEVEL, 16, 256)],
  256: [new Evolution(EVOLUTION_METHOD.LEVEL, 36, 257)],
  258: [new Evolution(EVOLUTION_METHOD.LEVEL, 16, 259)],
  259: [new Evolution(EVOLUTION_METHOD.LEVEL, 36, 260)],

  // ── Early-route Pokémon ───────────────────────────────────────────────────
  // Poochyena → Mightyena
  261: [new Evolution(EVOLUTION_METHOD.LEVEL, 18, 262)],

  // Zigzagoon → Linoone
  263: [new Evolution(EVOLUTION_METHOD.LEVEL, 20, 264)],

  // ── Wurmple — personality-based branching at Lv.7 ────────────────────────
  265: [
    new Evolution(EVOLUTION_METHOD.LEVEL_SILCOON,  7, 266),  // → Silcoon
    new Evolution(EVOLUTION_METHOD.LEVEL_CASCOON,  7, 268),  // → Cascoon
  ],
  266: [new Evolution(EVOLUTION_METHOD.LEVEL, 10, 267)],
  268: [new Evolution(EVOLUTION_METHOD.LEVEL, 10, 269)],

  // ── Lotad line ───────────────────────────────────────────────────────────
  270: [new Evolution(EVOLUTION_METHOD.LEVEL, 14, 271)],
  271: [new Evolution(EVOLUTION_METHOD.ITEM, 'Water Stone', 272)],

  // ── Seedot line ──────────────────────────────────────────────────────────
  273: [new Evolution(EVOLUTION_METHOD.LEVEL, 14, 274)],
  274: [new Evolution(EVOLUTION_METHOD.ITEM, 'Leaf Stone', 275)],

  // ── Taillow line ─────────────────────────────────────────────────────────
  276: [new Evolution(EVOLUTION_METHOD.LEVEL, 22, 277)],

  // ── Wingull line ─────────────────────────────────────────────────────────
  278: [new Evolution(EVOLUTION_METHOD.LEVEL, 25, 279)],

  // ── Ralts line ───────────────────────────────────────────────────────────
  280: [new Evolution(EVOLUTION_METHOD.LEVEL, 20, 281)],
  281: [new Evolution(EVOLUTION_METHOD.LEVEL, 30, 282)],

  // ── Surskit line ─────────────────────────────────────────────────────────
  283: [new Evolution(EVOLUTION_METHOD.LEVEL, 22, 284)],

  // ── Shroomish line ───────────────────────────────────────────────────────
  285: [new Evolution(EVOLUTION_METHOD.LEVEL, 23, 286)],

  // ── Slakoth line ─────────────────────────────────────────────────────────
  287: [new Evolution(EVOLUTION_METHOD.LEVEL, 18, 288)],
  288: [new Evolution(EVOLUTION_METHOD.LEVEL, 36, 289)],

  // ── Nincada — dual evolution at Lv.20 ────────────────────────────────────
  290: [
    new Evolution(EVOLUTION_METHOD.LEVEL_NINJASK,  20, 291),  // → Ninjask
    new Evolution(EVOLUTION_METHOD.LEVEL_SHEDINJA, 20, 292),  // → Shedinja (empty party slot)
  ],

  // ── Whismur line ─────────────────────────────────────────────────────────
  293: [new Evolution(EVOLUTION_METHOD.LEVEL, 20, 294)],
  294: [new Evolution(EVOLUTION_METHOD.LEVEL, 40, 295)],

  // ── Makuhita line ────────────────────────────────────────────────────────
  296: [new Evolution(EVOLUTION_METHOD.LEVEL, 24, 297)],

  // ── Skitty → Delcatty (Moon Stone) ───────────────────────────────────────
  300: [new Evolution(EVOLUTION_METHOD.ITEM, 'Moon Stone', 301)],

  // ── Aron line ────────────────────────────────────────────────────────────
  304: [new Evolution(EVOLUTION_METHOD.LEVEL, 32, 305)],
  305: [new Evolution(EVOLUTION_METHOD.LEVEL, 42, 306)],

  // ── Meditite line ────────────────────────────────────────────────────────
  307: [new Evolution(EVOLUTION_METHOD.LEVEL, 37, 308)],

  // ── Electrike line ───────────────────────────────────────────────────────
  309: [new Evolution(EVOLUTION_METHOD.LEVEL, 26, 310)],

  // ── Gulpin line ──────────────────────────────────────────────────────────
  316: [new Evolution(EVOLUTION_METHOD.LEVEL, 26, 317)],

  // ── Carvanha line ────────────────────────────────────────────────────────
  318: [new Evolution(EVOLUTION_METHOD.LEVEL, 30, 319)],

  // ── Wailmer line ─────────────────────────────────────────────────────────
  320: [new Evolution(EVOLUTION_METHOD.LEVEL, 40, 321)],

  // ── Numel line ───────────────────────────────────────────────────────────
  322: [new Evolution(EVOLUTION_METHOD.LEVEL, 33, 323)],

  // ── Spoink line ──────────────────────────────────────────────────────────
  325: [new Evolution(EVOLUTION_METHOD.LEVEL, 32, 326)],

  // ── Trapinch line ────────────────────────────────────────────────────────
  328: [new Evolution(EVOLUTION_METHOD.LEVEL, 35, 329)],
  329: [new Evolution(EVOLUTION_METHOD.LEVEL, 45, 330)],

  // ── Cacnea line ──────────────────────────────────────────────────────────
  331: [new Evolution(EVOLUTION_METHOD.LEVEL, 32, 332)],

  // ── Swablu line ──────────────────────────────────────────────────────────
  333: [new Evolution(EVOLUTION_METHOD.LEVEL, 35, 334)],

  // ── Barboach line ────────────────────────────────────────────────────────
  339: [new Evolution(EVOLUTION_METHOD.LEVEL, 30, 340)],

  // ── Corphish line ────────────────────────────────────────────────────────
  341: [new Evolution(EVOLUTION_METHOD.LEVEL, 30, 342)],

  // ── Baltoy line ──────────────────────────────────────────────────────────
  343: [new Evolution(EVOLUTION_METHOD.LEVEL, 36, 344)],

  // ── Fossil lines ─────────────────────────────────────────────────────────
  345: [new Evolution(EVOLUTION_METHOD.LEVEL, 40, 346)],
  347: [new Evolution(EVOLUTION_METHOD.LEVEL, 40, 348)],

  // ── Feebas → Milotic (beauty) ────────────────────────────────────────────
  349: [new Evolution(EVOLUTION_METHOD.BEAUTY, 170, 350)],

  // ── Shuppet line ─────────────────────────────────────────────────────────
  353: [new Evolution(EVOLUTION_METHOD.LEVEL, 37, 354)],

  // ── Duskull line ─────────────────────────────────────────────────────────
  355: [new Evolution(EVOLUTION_METHOD.LEVEL, 37, 356)],

  // ── Snorunt line ─────────────────────────────────────────────────────────
  // → Glalie by level (Froslass via Dawn Stone female added in Gen 4)
  361: [new Evolution(EVOLUTION_METHOD.LEVEL, 42, 362)],

  // ── Spheal line ──────────────────────────────────────────────────────────
  363: [new Evolution(EVOLUTION_METHOD.LEVEL, 32, 364)],
  364: [new Evolution(EVOLUTION_METHOD.LEVEL, 44, 365)],

  // ── Clamperl — item-trade branching ─────────────────────────────────────
  366: [
    new Evolution(EVOLUTION_METHOD.TRADE_ITEM, 'Deep Sea Tooth',  367),  // → Huntail
    new Evolution(EVOLUTION_METHOD.TRADE_ITEM, 'Deep Sea Scale',  368),  // → Gorebyss
  ],

  // ── Bagon line ───────────────────────────────────────────────────────────
  371: [new Evolution(EVOLUTION_METHOD.LEVEL, 30, 372)],
  372: [new Evolution(EVOLUTION_METHOD.LEVEL, 50, 373)],

  // ── Beldum line ──────────────────────────────────────────────────────────
  374: [new Evolution(EVOLUTION_METHOD.LEVEL, 20, 375)],
  375: [new Evolution(EVOLUTION_METHOD.LEVEL, 45, 376)],
};
