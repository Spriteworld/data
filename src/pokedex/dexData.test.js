/**
 * The dex files are generated from the decomps (scripts/gen-species-gen12.mjs,
 * gen-species-gen3.mjs, gen-species-gen4.mjs, gen-species-gen5.mjs; gen_5 … gen_9 types
 * and stats from pokeemerald-expansion by gen-species-national.mjs; the Gen 6 / 7 files and
 * the Gen 8 / 9 abilities from it by gen-species-gen67.mjs and gen-species-gen89.mjs). A game file stores only what differs
 * from its generation's national file; these checks run on the merged dexes (GAME_DEXES) and
 * catch blank or malformed entries if a file is edited by hand or a generator regresses.
 */
import { GAME_DEXES } from './gameDexes.js';
import { POKEDEX as GEN1 } from './gen_1.js';
import { POKEDEX as GEN2 } from './gen_2.js';
import { POKEDEX as GEN3 } from './gen_3.js';
import { POKEDEX as GEN4 } from './gen_4.js';
import { POKEDEX as GEN5 } from './gen_5.js';
import { POKEDEX as GEN6 } from './gen_6.js';
import { POKEDEX as GEN7 } from './gen_7.js';
import { POKEDEX as GEN8 } from './gen_8.js';
import { POKEDEX as GEN9 } from './gen_9.js';
import { abilityDescription } from '../abilities/abilityDefs.js';
import { STATS } from '../stats.js';
import { GENDERS } from '../genders.js';
import * as TYPES from '../types/definitions.js';

const {
  rby: RBY, gsc: GSC, rse: RSE, frlg: FRLG, dp: DP, plat: PLAT, hgss: HGSS, bw: BW, b2w2: B2W2,
  xy: XY, oras: ORAS, sm: SM, usum: USUM, lgpe: LGPE,
} = GAME_DEXES;
const REGIONAL = {
  rby: [RBY, 1], gsc: [GSC, 2], rse: [RSE, 3], frlg: [FRLG, 3], dp: [DP, 4], plat: [PLAT, 4], hgss: [HGSS, 4],
  bw: [BW, 5], b2w2: [B2W2, 5], xy: [XY, 6], oras: [ORAS, 6], sm: [SM, 7], usum: [USUM, 7], lgpe: [LGPE, 7],
};
const NATIONAL = {
  gen_1: [GEN1, 151], gen_2: [GEN2, 251], gen_3: [GEN3, 386], gen_4: [GEN4, 493],
  gen_5: [GEN5, 649], gen_6: [GEN6, 721], gen_7: [GEN7, 809], gen_8: [GEN8, 905], gen_9: [GEN9, 1025],
};
const STAT_KEYS = [STATS.HP, STATS.ATTACK, STATS.DEFENSE, STATS.SPECIAL_ATTACK, STATS.SPECIAL_DEFENSE, STATS.SPEED];
const ALL_TYPES = new Set(Object.values(TYPES).filter(t => typeof t === 'string'));

const checkBattleFields = entry => {
  expect(entry.types.length).toBeGreaterThanOrEqual(1);
  expect(entry.types.length).toBeLessThanOrEqual(2);
  entry.types.forEach(t => expect(ALL_TYPES).toContain(t));
  STAT_KEYS.forEach(s => expect(entry.base_stats[s]).toBeGreaterThan(0));
};

/** gender, abilities, base EXP, growth, catch rate and EVs: Gen 3+ national files and Gen 3+ regional files. */
const checkGen3BattleFields = entry => {
  expect(entry.capture_rate).toBeGreaterThan(0);
  expect(entry.base_exp_yield).toBeGreaterThan(0);
  expect(entry.growth).toBeTruthy();
  expect(entry.gender.length).toBeGreaterThan(0);
  expect(entry.gender.reduce((n, g) => n + g.ratio, 0)).toBe(100);
  expect(entry.abilities.length).toBeGreaterThan(0);
  expect(entry.abilities.filter(a => !a.hidden).length).toBeGreaterThan(0);
  expect(entry.effort_yield.length).toBeGreaterThan(0);
};
const FULL_NATIONAL = new Set(['gen_3', 'gen_4', 'gen_5', 'gen_6', 'gen_7']);

describe.each(Object.entries(NATIONAL))('%s', (name, [dex, count]) => {
  test(`has exactly species 1–${count}, once each`, () => {
    const ids = Object.values(dex).map(e => e.nat_dex_id).sort((a, b) => a - b);
    expect(ids).toEqual(Array.from({ length: count }, (_, i) => i + 1));
  });
  test.each(Object.entries(dex))('%s has types and stats', (_, entry) => {
    checkBattleFields(entry);
    if (FULL_NATIONAL.has(name)) checkGen3BattleFields(entry);
  });
});

describe.each(Object.entries(REGIONAL))('%s', (name, [dex, gen]) => {
  test.each(Object.entries(dex))('%s is filled in', (key, entry) => {
    checkBattleFields(entry);
    expect(entry.capture_rate).toBeGreaterThan(0);
    expect(entry.base_exp_yield).toBeGreaterThan(0);
    expect(entry.growth).toBeTruthy();
    expect(Array.isArray(entry.gender)).toBe(true);
    if (gen === 1) {
      // Gen 1 has one Special stat.
      expect(entry.base_stats[STATS.SPECIAL_ATTACK]).toBe(entry.base_stats[STATS.SPECIAL_DEFENSE]);
    }
    if (gen >= 2) {
      expect(entry.gender.length).toBeGreaterThan(0);
      expect(entry.gender.reduce((n, g) => n + g.ratio, 0)).toBe(100);
    }
    if (gen === 2) expect(entry.happiness).toBe(70);
    if (gen >= 3) {
      checkGen3BattleFields(entry);
      expect(entry.height).toBeGreaterThan(0);
      expect(entry.weight).toBeGreaterThan(0);
    }
  });
});

describe('known corrections', () => {
  test('Gen 1 Special is the single Gen 1 value (Alakazam 135)', () => {
    expect(GEN1.ALAKAZAM.base_stats[STATS.SPECIAL_ATTACK]).toBe(135);
    expect(GEN1.ALAKAZAM.base_stats[STATS.SPECIAL_DEFENSE]).toBe(135);
  });
  test('Nidoran gender is a one-gender list in every file', () => {
    for (const dex of [RBY, GSC, GEN1, GEN2, GEN5, GEN9]) {
      expect(dex.NIDORAN_F.gender).toEqual([{ name: GENDERS.FEMALE, ratio: 100 }]);
      expect(dex.NIDORAN_M.gender).toEqual([{ name: GENDERS.MALE, ratio: 100 }]);
    }
  });
  test('base Deoxys, Wormadam and Rotom carry their default forme', () => {
    for (const dex of [GEN4, GEN5, GEN9]) {
      expect(dex.DEOXYS.base_stats[STATS.ATTACK]).toBe(150);
      expect(dex.WORMADAM.types).toEqual([TYPES.BUG, TYPES.GRASS]);
      expect(dex.ROTOM.base_stats[STATS.HP]).toBe(50);
      expect(dex.ROTOM.base_stats[STATS.ATTACK]).toBe(50);
    }
  });
  test('Fairy only from Gen 6', () => {
    expect(GEN5.MIME_JR.types).toEqual([TYPES.PSYCHIC]);
    expect(GEN9.MIME_JR.types).toEqual([TYPES.PSYCHIC, TYPES.FAIRY]);
    expect(GEN5.TOGETIC.types).toEqual([TYPES.NORMAL, TYPES.FLYING]);
    expect(GEN9.TOGETIC.types).toEqual([TYPES.FAIRY, TYPES.FLYING]);
    expect(GEN9.CHATOT.types).toEqual([TYPES.NORMAL, TYPES.FLYING]);
    expect(GEN9.HAPPINY.types).toEqual([TYPES.NORMAL]);
    expect(GEN5.CLEFAIRY.types).toEqual([TYPES.NORMAL]);
    expect(GEN6.CLEFAIRY.types).toEqual([TYPES.FAIRY]);
  });
  test('hidden abilities only from Gen 5', () => {
    for (const dex of [GEN3, GEN4, DP, PLAT, HGSS]) {
      expect(Object.values(dex).some(e => e.abilities.some(a => a.hidden))).toBe(false);
    }
    expect(GEN5.SNIVY.abilities).toEqual([{ hidden: false, name: 'OVERGROW' }, { hidden: true, name: 'CONTRARY' }]);
    expect(BW.DARMANITAN_ZEN.abilities).toContainEqual({ hidden: true, name: 'ZEN_MODE' });
  });
  test('every Gen 8 / 9 species has abilities, all of them known by name', () => {
    for (const dex of [GEN8, GEN9]) {
      for (const [key, { abilities = [] }] of Object.entries(dex)) {
        expect([key, abilities.filter(a => !a.hidden).length > 0]).toEqual([key, true]);
        expect(abilities.filter(a => a.hidden).length).toBeLessThanOrEqual(1);
        abilities.forEach(a => expect([key, a.name, abilityDescription(a.name) !== '']).toEqual([key, a.name, true]));
      }
    }
    for (const { abilities } of Object.values(GAME_DEXES.champions)) {
      abilities.forEach(a => expect([a.name, abilityDescription(a.name) !== '']).toEqual([a.name, true]));
    }
  });
  test('Gen 8 / 9 abilities are their own generation\'s', () => {
    const hidden = e => e.abilities.find(a => a.hidden)?.name;
    expect([GEN8.DITTO, GEN9.DITTO].map(hidden)).toEqual(['IMPOSTER', 'IMPOSTER']);
    expect([GEN7.PIPLUP, GEN8.PIPLUP, GEN9.PIPLUP].map(hidden)).toEqual(['DEFIANT', 'DEFIANT', 'COMPETITIVE']);
    expect(GEN8.GROOKEY.abilities).toEqual([{ hidden: false, name: 'OVERGROW' }, { hidden: true, name: 'GRASSY_SURGE' }]);
    expect(GEN9.SPRIGATITO.abilities).toEqual([{ hidden: false, name: 'OVERGROW' }, { hidden: true, name: 'PROTEAN' }]);
  });
  test('Black / White records differ from Black 2 / White 2 where pokebw2 says', () => {
    expect(BW.SNIVY.base_exp_yield).toBe(28);
    expect(B2W2.SNIVY ?? GEN5.SNIVY).toMatchObject({ base_exp_yield: 62 });
    expect(BW.DARMANITAN.nat_dex_id).toBe(555);
    expect(BW.KROOKODILE.base_stats[STATS.DEFENSE]).toBe(70); // 80 from Gen 7
    expect(BW.LANDORUS_THERIAN.base_stats[STATS.ATTACK]).toBe(145);
  });
  test('stat changes land in the generation that made them', () => {
    // Gen 6 buff: Pikachu Def/SpD 30/40 → 40/50. Gen 7: Arbok Atk 85 → 95. Gen 8 nerf: Aegislash 150 → 140.
    expect(GEN5.PIKACHU.base_stats[STATS.DEFENSE]).toBe(30);
    expect(GEN6.PIKACHU.base_stats[STATS.DEFENSE]).toBe(40);
    expect(GEN6.ARBOK.base_stats[STATS.ATTACK]).toBe(85);
    expect(GEN7.ARBOK.base_stats[STATS.ATTACK]).toBe(95);
    expect(GEN7.AEGISLASH.base_stats[STATS.DEFENSE]).toBe(150);
    expect(GEN8.AEGISLASH.base_stats[STATS.DEFENSE]).toBe(140);
  });
  test('Gen 6 / 7 files carry their own generation\'s values', () => {
    // Kyogre's catch rate is 5 before ORAS, 3 from ORAS; Basculin's 25 until Gen 8 (190).
    expect(GEN5.KYOGRE.capture_rate).toBe(5);
    expect(ORAS.KYOGRE.capture_rate).toBe(3);
    expect(GEN6.KYOGRE.capture_rate).toBe(3);
    expect(XY.BASCULIN.capture_rate).toBe(25);
    expect(GEN7.BASCULIN.capture_rate).toBe(25);
    // Gen 7 ability change: Gengar Cursed Body (Levitate before).
    expect(GEN6.GENGAR.abilities).toEqual([{ hidden: false, name: 'LEVITATE' }]);
    expect(GEN7.GENGAR.abilities).toEqual([{ hidden: false, name: 'CURSED_BODY' }]);
    expect(XY.GENGAR_MEGA.abilities).toEqual([{ hidden: false, name: 'SHADOW_TAG' }]);
    expect(XY.CHARIZARD_MEGA_X.types).toEqual([TYPES.FIRE, TYPES.DRAGON]);
    expect(SM.RATTATA_ALOLA.types).toEqual([TYPES.DARK, TYPES.NORMAL]);
    expect(SM.ROWLET.abilities).toEqual([{ hidden: false, name: 'OVERGROW' }, { hidden: true, name: 'LONG_REACH' }]);
    expect(LGPE.MELTAN.nat_dex_id).toBe(808);
    expect(GEN7.MELMETAL.nat_dex_id).toBe(809);
  });
  test('Charmander weighs 8.5 kg in Gen 1 too (pokered: 19 lb)', () => {
    expect(GEN1.CHARMANDER.weight).toBe(8.5);
  });
  test('base Giratina is Altered Forme size in Gen 4 (4.5 m, 750 kg)', () => {
    expect([GEN4.GIRATINA.height, GEN4.GIRATINA.weight]).toEqual([4.5, 750]);
  });
  test('Gen 6 egg steps are 256 per cycle (Bulbasaur 20 cycles)', () => {
    expect(XY.BULBASAUR.base_egg_steps).toBe(5120);
  });
});
