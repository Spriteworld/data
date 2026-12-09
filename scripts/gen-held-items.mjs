#!/usr/bin/env node
/**
 * Writes the Gen 2 and Gen 3 held-item tables.
 *
 *   node scripts/gen-held-items.mjs [decompsDir]
 *
 * decompsDir defaults to decomps/ (git submodules).
 *
 * Output: src/items/held/gen_2.js and src/items/held/gen_3.js, one entry per item that has a
 * hold effect in that generation: `id: { name, holdEffect, param, berry? }`.
 *   - Ids are the decomp item constants in snake_case (ITEM_KINGS_ROCK → 'kings_rock'), the same
 *     convention as data's ITEM_IDS. Gen 2 items that Gen 3 renamed (BRIGHTPOWDER → BRIGHT_POWDER …)
 *     use the Gen 3 id, so one id means one item across generations.
 *   - `holdEffect` uses the pokeemerald vocabulary (HOLD_EFFECT_FIRE_POWER → 'FIRE_POWER'). Gen 2
 *     HELD_* effects map onto the pokeemerald effect that behaves the same; items that pokecrystal
 *     checks by item id instead of by effect (Light Ball, Thick Club, Lucky Punch, Stick, Lucky Egg,
 *     Exp. Share, Everstone, Berserk Gene) get their pokeemerald effect, or a Gen 2 key.
 *
 * Sources:
 *   Gen 3 — pokeemerald src/data/items.h (.name, .holdEffect, .holdEffectParam, .pocket).
 *   Gen 2 — pokecrystal constants/item_constants.asm, data/items/names.asm,
 *           data/items/attributes.asm (held effect, parameter).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const decomps = path.resolve(process.argv[2] ?? path.join(root, 'decomps'));
const outDir = path.join(root, 'src', 'items', 'held');
const read = p => fs.readFileSync(path.join(decomps, p), 'utf8');

// ─── Gen 3 ──────────────────────────────────────────────────────────────────

function gen3() {
  const src = read('pokeemerald/src/data/items.h');
  const items = {};
  for (const m of src.matchAll(/\[ITEM_(\w+)\]\s*=\s*\{([\s\S]*?)\n\s*\},/g)) {
    const [, constant, body] = m;
    const effect = body.match(/\.holdEffect\s*=\s*HOLD_EFFECT_(\w+)/)?.[1];
    if (!effect || effect === 'NONE') continue;
    const name = body.match(/\.name\s*=\s*_\("([^"]*)"\)/)?.[1] ?? constant;
    const param = Number(body.match(/\.holdEffectParam\s*=\s*(\d+)/)?.[1] ?? 0);
    const berry = /\.pocket\s*=\s*POCKET_BERRIES/.test(body);
    items[constant.toLowerCase()] = { name, holdEffect: effect, param, ...(berry ? { berry: true } : {}) };
  }
  return items;
}

// ─── Gen 2 ──────────────────────────────────────────────────────────────────

/** pokecrystal HELD_* → pokeemerald hold effect. */
const GEN2_EFFECTS = {
  BERRY: 'RESTORE_HP',
  HEAL_POISON: 'CURE_PSN',
  HEAL_FREEZE: 'CURE_FRZ',
  HEAL_BURN: 'CURE_BRN',
  HEAL_SLEEP: 'CURE_SLP',
  HEAL_PARALYZE: 'CURE_PAR',
  HEAL_STATUS: 'CURE_STATUS',
  HEAL_CONFUSION: 'CURE_CONFUSION',
  RESTORE_PP: 'RESTORE_PP',
  LEFTOVERS: 'LEFTOVERS',
  QUICK_CLAW: 'QUICK_CLAW',
  FOCUS_BAND: 'FOCUS_BAND',
  FLINCH: 'FLINCH',
  BRIGHTPOWDER: 'BRIGHTPOWDER', // Gen 2: −20 accuracy (data mechanics/accuracy.js), not Gen 3's EVASION_UP
  CRITICAL_UP: 'SCOPE_LENS', // Gen 3 CRITICAL_UP is the Lansat Berry
  ESCAPE: 'CAN_ALWAYS_RUN',
  AMULET_COIN: 'DOUBLE_PRIZE',
  CLEANSE_TAG: 'REPEL',
  METAL_POWDER: 'METAL_POWDER',
};

/** Items pokecrystal checks by id (their attribute says HELD_NONE). */
const GEN2_BY_ID = {
  LIGHT_BALL: 'LIGHT_BALL',
  THICK_CLUB: 'THICK_CLUB',
  LUCKY_PUNCH: 'LUCKY_PUNCH',
  STICK: 'STICK',
  LUCKY_EGG: 'LUCKY_EGG',
  EXP_SHARE: 'EXP_SHARE',
  EVERSTONE: 'PREVENT_EVOLVE',
  BERSERK_GENE: 'BERSERK_GENE',
};

/** Gen 2 constants that Gen 3 renamed. */
const GEN2_RENAMES = {
  BRIGHTPOWDER: 'BRIGHT_POWDER',
  SILVERPOWDER: 'SILVER_POWDER',
  TWISTEDSPOON: 'TWISTED_SPOON',
  NEVERMELTICE: 'NEVER_MELT_ICE',
  BLACKGLASSES: 'BLACK_GLASSES',
  BLACKBELT_I: 'BLACK_BELT',
};

function gen2() {
  const constants = [...read('pokecrystal/constants/item_constants.asm').matchAll(/^\s*const (\w+)/gm)].map(m => m[1]);
  const names = ['', ...[...read('pokecrystal/data/items/names.asm').matchAll(/^\s*li "([^"]*)"/gm)].map(m => m[1])];
  const attrs = ['', ...[...read('pokecrystal/data/items/attributes.asm').matchAll(/^\s*item_attribute [^,]+,\s*(\w+),\s*(-?\d+)/gm)]
    .map(m => ({ effect: m[1].replace(/^HELD_/, ''), param: Number(m[2]) }))];
  const items = {};
  const unmapped = new Set();
  constants.forEach((constant, i) => {
    const a = attrs[i];
    if (!a || !names[i] || /^ITEM_[0-9A-F]{2}$/.test(constant) || constant === 'NO_ITEM') return;
    let effect = a.effect === 'NONE' ? GEN2_BY_ID[constant] : GEN2_EFFECTS[a.effect];
    if (!effect && /_BOOST$/.test(a.effect)) effect = a.effect.replace(/_BOOST$/, '_POWER');
    if (!effect) {
      if (a.effect !== 'NONE') unmapped.add(`${constant}:${a.effect}`);
      return;
    }
    const id = (GEN2_RENAMES[constant] ?? constant).toLowerCase();
    const berry = /BERRY$/.test(constant);
    // pokecrystal stores −1 for the Mysteryberry; its HeldRestorePP restores 5 PP.
    const param = effect === 'RESTORE_PP' && a.param < 0 ? 5 : a.param;
    items[id] = { name: names[i], holdEffect: effect, param, ...(berry ? { berry: true } : {}) };
  });
  if (unmapped.size) console.warn('Gen 2 effects with no mapping (skipped):', [...unmapped].join(' '));
  return items;
}

/**
 * Gen 2 King's Rock: the moves whose effect script runs `kingsrock` (pokecrystal
 * data/moves/effects.asm), by move id (moves.asm order). Gen 3 uses the KINGS_ROCK move flag.
 */
function gen2KingsRockMoves() {
  const effectIds = [...read('pokecrystal/constants/move_effect_constants.asm').matchAll(/^\s*const (EFFECT_\w+)/gm)].map(m => m[1]);
  const scripts = [...read('pokecrystal/data/moves/effects_pointers.asm').matchAll(/^\s*dw (\w+)/gm)].map(m => m[1]);
  const withKingsRock = new Set();
  let label = null;
  for (const line of read('pokecrystal/data/moves/effects.asm').split('\n')) {
    const l = line.match(/^(\w+):/);
    if (l) label = l[1];
    else if (label && /^\s*kingsrock\b/.test(line)) withKingsRock.add(label);
  }
  const effects = new Set(effectIds.filter((e, i) => withKingsRock.has(scripts[i])));
  return [...read('pokecrystal/data/moves/moves.asm').matchAll(/^\s*move \w+,\s*(EFFECT_\w+)/gm)]
    .map((m, i) => (effects.has(m[1]) ? i + 1 : null)).filter(Boolean);
}

// ─── Emit ───────────────────────────────────────────────────────────────────

function emit(file, constName, source, items, extra = '') {
  const q = s => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
  const lines = Object.entries(items).map(([id, it]) => {
    const fields = [`name: ${q(it.name)}`, `holdEffect: ${q(it.holdEffect)}`, `param: ${it.param}`];
    if (it.berry) fields.push('berry: true');
    return `  ${id}: { ${fields.join(', ')} },`;
  });
  const out = `// Generated by scripts/gen-held-items.mjs from ${source}. Do not edit by hand.\n`
    + `// id → { name, holdEffect (pokeemerald vocabulary), param, berry? }; see items/held/heldItems.js.\n\n`
    + `export const ${constName} = Object.freeze({\n${lines.join('\n')}\n});\n${extra}`;
  fs.writeFileSync(path.join(outDir, file), out);
  console.log(`${file}: ${lines.length} items`);
}

emit('gen_3.js', 'HELD_ITEMS_GEN3', 'pokeemerald src/data/items.h', gen3());
const kingsRock = gen2KingsRockMoves();
emit('gen_2.js', 'HELD_ITEMS_GEN2', 'pokecrystal data/items/attributes.asm', gen2(),
  `\n/** Move ids King's Rock works with in Gen 2 (pokecrystal effect scripts with \`kingsrock\`). */\n`
  + `export const KINGS_ROCK_MOVES_GEN2 = Object.freeze(new Set([\n  ${kingsRock.join(', ').replace(/(.{1,96})(, |$)/g, '$1,\n  ').trimEnd()}\n]));\n`);
