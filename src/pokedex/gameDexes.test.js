import { GAME_DEXES, NATIONAL_DEXES, GAME_DEX_GENERATION, mergeGameDex } from './gameDexes.js';
import { GAME_DEX as XY_STORED } from './xy.js';
import { GAME_DEX as RSE_STORED } from './rse.js';
import { GAME_DEX as FRLG_STORED } from './frlg.js';
import { GAME_DEX as DP_STORED } from './dp.js';
import { GAME_DEX as PLAT_STORED } from './plat.js';
import { GAME_DEX as HGSS_STORED } from './hgss.js';
import { GAME_DEX as BW_STORED } from './bw.js';
import { GAME_DEX as B2W2_STORED } from './b2w2.js';
import { GAME_DEX as RBY_STORED } from './rby.js';
import { GAME_DEX as GSC_STORED } from './gsc.js';
import { GAME_DEX as ORAS_STORED } from './oras.js';
import { GAME_DEX as SM_STORED } from './sm.js';
import { GAME_DEX as USUM_STORED } from './usum.js';
import { GAME_DEX as LGPE_STORED } from './lgpe.js';
import { GAME_DEX as SWSH_STORED } from './swsh.js';
import { GAME_DEX as SV_STORED } from './sv.js';
import { GAME_DEX as CHAMPIONS_STORED } from './champions.js';
import { STATS } from '../stats.js';
import * as TYPES from '../types/definitions.js';

const STORED = {
  rby: RBY_STORED, gsc: GSC_STORED, rse: RSE_STORED, frlg: FRLG_STORED, dp: DP_STORED, plat: PLAT_STORED,
  hgss: HGSS_STORED, bw: BW_STORED, b2w2: B2W2_STORED, xy: XY_STORED, oras: ORAS_STORED, sm: SM_STORED,
  usum: USUM_STORED, lgpe: LGPE_STORED, swsh: SWSH_STORED, sv: SV_STORED, champions: CHAMPIONS_STORED,
};
const byId = dex => new Map(Object.values(dex).map(e => [e.nat_dex_id, e]));

describe('mergeGameDex', () => {
  const national = { BULBASAUR: { nat_dex_id: 1, species: 'bulbasaur', types: ['GRASS'], base_stats: { HP: 45 } } };
  test('a stored entry over its national entry; form defaults to \'\'', () => {
    const dex = mergeGameDex({ BULBASAUR: { id: 7, nat_dex_id: 1 }, BULBA_X: { id: 8, nat_dex_id: 1, form: 'X', types: ['FIRE'] } }, national);
    expect(dex.BULBASAUR).toEqual({ id: 7, nat_dex_id: 1, species: 'bulbasaur', types: ['GRASS'], base_stats: { HP: 45 }, form: '' });
    expect(dex.BULBA_X).toMatchObject({ id: 8, form: 'X', types: ['FIRE'], base_stats: { HP: 45 } });
    expect(Object.keys(dex)).toEqual(['BULBASAUR', 'BULBA_X']);
  });
  test('entries share no objects with the national dex or each other', () => {
    const dex = mergeGameDex({ A: { id: 1, nat_dex_id: 1 }, B: { id: 2, nat_dex_id: 1 } }, national);
    dex.A.base_stats.HP = 1;
    dex.A.types.push('POISON');
    expect(dex.B.base_stats.HP).toBe(45);
    expect(national.BULBASAUR.types).toEqual(['GRASS']);
  });
});

describe.each(Object.entries(STORED))('%s.js', (name, stored) => {
  const national = byId(NATIONAL_DEXES[GAME_DEX_GENERATION[name]]);
  test('stores the regional id, the species and only what differs from the national file', () => {
    for (const [key, entry] of Object.entries(stored)) {
      const { id, nat_dex_id, form, ...own } = entry;
      expect([key, Number.isInteger(id), national.has(nat_dex_id)]).toEqual([key, true, true]);
      expect(form).not.toBe('');
      const base = national.get(nat_dex_id);
      for (const [k, v] of Object.entries(own)) expect([key, k, v]).not.toEqual([key, k, base[k]]);
    }
  });
  test('GAME_DEXES has every entry, in the file\'s order', () => {
    expect(Object.keys(GAME_DEXES[name])).toEqual(Object.keys(stored));
  });
});

describe('every game dex agrees with its national file', () => {
  const games = Object.entries(STORED).map(([game, dex]) => [game, dex, NATIONAL_DEXES[GAME_DEX_GENERATION[game]]]);
  const keyOf = national => new Map(Object.entries(national).map(([k, e]) => [e.nat_dex_id, k]));

  test.each(games)('%s: each key is the national key, or it plus a form suffix', (game, dex, national) => {
    const natKey = keyOf(national);
    const bad = Object.entries(dex).filter(([k, e]) => k !== natKey.get(e.nat_dex_id) && !k.startsWith(`${natKey.get(e.nat_dex_id)}_`));
    expect(bad.map(([k]) => k)).toEqual([]);
  });
  test.each(games)('%s: no entry renames its species', (game, dex) => {
    expect(Object.keys(dex).filter(k => 'species' in dex[k])).toEqual([]);
  });
  test.each(games)('%s: regional ids are unique, and a single regional dex numbers them without gaps', (game, dex) => {
    const ids = Object.values(dex).map(e => e.id).sort((a, b) => a - b);
    expect(new Set(ids).size).toBe(ids.length);
    // swsh joins Galar, Isle of Armor and Crown Tundra: a later dex's numbers of species already listed are unused.
    if (game !== 'swsh') expect(ids.at(-1) - ids[0]).toBe(ids.length - 1);
  });
  test('each species and form is listed once per game', () => {
    for (const dex of Object.values(STORED)) {
      const forms = Object.values(dex).map(e => `${e.nat_dex_id}|${e.form ?? ''}`);
      expect(new Set(forms).size).toBe(forms.length);
    }
  });
  test('Sword / Shield: the Galar dex in order, then the DLC dexes (Nidoran♀ and ♂ both, Mr. Rime after Galarian Mr. Mime)', () => {
    const entries = Object.values(SWSH_STORED);
    expect(entries.slice(0, 400).every((e, i) => e.id === i)).toBe(true);
    expect(SWSH_STORED.MR_MIME).toMatchObject({ id: 364, nat_dex_id: 122 });
    expect(SWSH_STORED.MR_RIME).toMatchObject({ id: 365, nat_dex_id: 866 });
    expect([SWSH_STORED.NIDORAN_F.nat_dex_id, SWSH_STORED.NIDORAN_M.nat_dex_id]).toEqual([29, 32]);
  });
  test('Meowstic has a Female form (Competitive, white) beside the male default in X / Y and Champions', () => {
    for (const dex of [GAME_DEXES.xy, GAME_DEXES.champions]) {
      expect(dex.MEOWSTIC.gender).toEqual([{ name: 'MALE', ratio: 100 }]);
      expect(dex.MEOWSTIC_F).toMatchObject({ nat_dex_id: 678, form: 'Female', gender: [{ name: 'FEMALE', ratio: 100 }] });
      expect(dex.MEOWSTIC_F.abilities.map(a => a.name)).toEqual(['KEEN_EYE', 'INFILTRATOR', 'COMPETITIVE']);
      expect(dex.MEOWSTIC_F.color).toBe('WHITE');
      expect(dex.MEOWSTIC_F.base_stats).toEqual(dex.MEOWSTIC.base_stats);
    }
  });
  test('the default forms Keldeo (B2W2) and Minior (SM / USUM) have their own entries', () => {
    expect(B2W2_STORED.KELDEO.form).toBe('Ordinary');
    expect(B2W2_STORED.KELDEO_RESOLUTE.form).toBe('Resolute');
    for (const dex of [SM_STORED, USUM_STORED]) {
      expect(dex.MINIOR.form).toBe('Meteor');
      expect(dex.MINIOR_CORE.id).toBe(dex.MINIOR.id + 1);
    }
  });
});

describe('Sword / Shield and Scarlet / Violet', () => {
  test('Sword / Shield entries take the national types and stats (the file has no species data of its own)', () => {
    expect(GAME_DEXES.swsh.GROOKEY.types).toEqual([TYPES.GRASS]);
    expect(GAME_DEXES.swsh.GROOKEY.base_stats[STATS.HP]).toBe(50);
    expect(Object.values(GAME_DEXES.swsh).every(e => e.types.length && e.base_stats[STATS.SPEED] > 0)).toBe(true);
  });
  test('Scarlet / Violet stats are the national ones (Spidops Sp. Def 86)', () => {
    expect(GAME_DEXES.sv.SPIDOPS.base_stats[STATS.SPECIAL_DEFENSE]).toBe(86);
  });
  test('Gen 9 legendaries keep base friendship 0', () => {
    expect(NATIONAL_DEXES[9].KORAIDON.happiness).toBe(0);
    expect(NATIONAL_DEXES[9].SPRIGATITO.happiness).toBe(50);
  });
});

describe('Pokémon Champions (scripts/gen-species-champions.mjs, from Showdown\'s champions mod)', () => {
  const dex = GAME_DEXES.champions;
  const entries = Object.values(dex);
  test('every usable species and form once, numbered in national order', () => {
    expect(entries).toHaveLength(382); // with Meowstic-F, which takes Meowstic's legality (no formats-data entry)
    expect(entries.filter(e => e.form)).toHaveLength(129);
    expect(entries.map(e => e.id)).toEqual(entries.map((_, i) => i + 1));
    expect(entries.map(e => e.nat_dex_id)).toEqual([...entries.map(e => e.nat_dex_id)].sort((a, b) => a - b));
  });
  test('every entry has types, stats, abilities, gender and size', () => {
    for (const e of entries) {
      expect([e.form, e.types.length > 0, e.base_stats[STATS.SPEED] > 0, e.abilities.length > 0]).toEqual([e.form, true, true, true]);
      expect(e.gender.reduce((n, g) => n + g.ratio, 0)).toBe(100);
      expect(e.weight).toBeGreaterThan(0);
    }
  });
  test('base species keep gen_9\'s types and stats; forms have their own', () => {
    expect(dex.GARCHOMP.base_stats).toEqual(NATIONAL_DEXES[9].GARCHOMP.base_stats);
    expect(dex.GARCHOMP_MEGA_Z).toMatchObject({ form: 'Mega Z', types: [TYPES.DRAGON], abilities: [{ hidden: false, name: 'LEVITATE' }] });
    expect(dex.GARCHOMP_MEGA_Z.base_stats[STATS.SPEED]).toBe(151);
    expect(dex.RAICHU_MEGA_X).toMatchObject({ form: 'Mega X', abilities: [{ hidden: false, name: 'ELECTRIC_SURGE' }] });
    expect(dex.TAUROS_PALDEA_AQUA).toMatchObject({ form: 'Paldean Aqua', types: [TYPES.FIGHTING, TYPES.WATER] });
    expect(dex.CLEFABLE_MEGA.types).toEqual([TYPES.FAIRY, TYPES.FLYING]);
  });
  test('species Champions leaves out are not in it', () => {
    expect(dex.BULBASAUR).toBeUndefined();
    expect(dex.CHARIZARD).toBeDefined();
  });
});
