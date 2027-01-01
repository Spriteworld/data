import { existsSync } from 'fs';
import { join } from 'path';
import { FORMES } from './formes.js';
import { findForme, formeArt } from './formeLookup.js';
import { createDex } from './dex.js';
import { POKEMON_FIRE_RED } from '../games.js';
import { withFeatures } from '../mechanics/features.js';
import { getBattleSpecies } from '../pokedex/battleSpecies.js';
import { buildStoredMon } from '../pokemon/buildMon.js';
import { storedStats } from '../pokemon/storedStats.js';

describe('formes by name', () => {
  test('in any case; null for the plain one, an unknown one and one the generation has not', () => {
    expect(findForme(386, ' attack ', 3)).toMatchObject({ name: 'ATTACK', sprite: '10001' });
    expect([findForme(386, 'NORMAL', 3), findForme(386, 'x', 3), findForme(386, null, 3), findForme(1, 'ATTACK', 3)]).toEqual([null, null, null, null]);
    expect([findForme(201, '!', 2), findForme(201, '!', 3)?.sprite]).toEqual([null, '201-exclamation']);
  });

  test('battle species: its stats and types, the plain species unchanged, with or without a dex', () => {
    const dexed = withFeatures(3, {}, createDex({ game: POKEMON_FIRE_RED }));
    for (const generation of [3, dexed]) {
      const attack = getBattleSpecies(386, { generation, forme: 'attack' });
      expect(attack).toMatchObject({ id: 386, forme: 'ATTACK', types: ['PSYCHIC'], baseStats: { hp: 50, attack: 180, defense: 20, speed: 150 } });
      expect(getBattleSpecies(386, { generation })).not.toHaveProperty('forme');
      expect(getBattleSpecies(386, { generation }).baseStats.attack).toBe(150);
      expect(getBattleSpecies('castform', { generation, forme: 'RAINY' }).types).toEqual(['WATER']);
      expect(getBattleSpecies(9999, { generation, forme: 'RAINY' })).toBeNull();
    }
  });

  test('a stored Pokémon keeps its forme, and its stats follow it', () => {
    const mon = buildStoredMon(386, 50, { game: POKEMON_FIRE_RED, dex: { game: POKEMON_FIRE_RED, species: 'national' }, forme: 'DEFENSE' });
    expect(mon.forme).toBe('DEFENSE');
    const defense = m => storedStats({ ...m, game: undefined }, 3).defense; // FireRed's own dex list ends before Deoxys
    expect(defense(mon)).toBeGreaterThan(defense({ ...mon, forme: undefined }));
  });
});

describe('formeArt', () => {
  test('its picture and icon names', () => {
    expect(formeArt(386, 'speed')).toEqual({ sprite: '10003', icon: '386-speed' });
    expect(formeArt(201, '?')).toEqual({ sprite: '201-question', icon: '201-question' });
    expect([formeArt(386, 'NORMAL'), formeArt(386), formeArt(1, 'x')]).toEqual([null, null, null]);
  });

  // The pictures live in the world's own repo: checked only where it is there.
  const art = join(__dirname, '../../../worlds/world-base/pokemon');
  (existsSync(art) ? test : test.skip)('every forme has them', () => {
    const missing = Object.entries(FORMES).flatMap(([id, { formes }]) => formes.flatMap((f) => {
      const { sprite, icon } = formeArt(id, f.name);
      return [`front/${sprite}`, `icons/${icon}`].filter(p => !existsSync(join(art, `${p}.png`)));
    }));
    expect(missing).toEqual([]);
  });
});
