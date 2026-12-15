import * as GAMES from '../games.js';
import { createDex, Dex } from './dex.js';
import { withFeatures } from '../mechanics/features.js';
import { getBattleSpecies } from '../pokedex/battleSpecies.js';
import { getEvolutions, getLevelUpEvolution } from '../pokemon/evolutions/levelUpEvolution.js';
import { getLevelUpLearnset, getLevelUpMoves } from '../learnsets/levelUp/index.js';
import { buildMon, buildStoredMon, resolveSpecies } from '../pokemon/buildMon.js';
import { getMoveDef } from '../moves/moveDefs.js';

const FR = GAMES.POKEMON_FIRE_RED;
const moveId = name => getMoveDef(name, 3).id;

describe('createDex', () => {
  test('caches by spec object and passes a Dex through', () => {
    const spec = { game: FR };
    const dex = createDex(spec);
    expect(createDex(spec)).toBe(dex);
    expect(createDex(dex)).toBe(dex);
    expect(dex).toBeInstanceOf(Dex);
    expect(dex.generation).toBe(3);
  });

  test('an empty spec is the plain generation: every species up to it', () => {
    const dex = createDex({ game: FR });
    expect(dex.ids()).toHaveLength(386);
    expect(dex.has('crobat')).toBe(true);
    expect(dex.has(387)).toBe(false);
    expect(dex.getEvolutions(42).map(e => e.target)).toEqual(getEvolutions(42, 3).map(e => e.target));
    expect(dex.getLevelUpLearnset(25)).toEqual(getLevelUpLearnset(25, 3));
    expect(dex.battleSpecies(25)).toEqual(getBattleSpecies(25, { generation: 3 }));
  });

  test('species sets', () => {
    expect(createDex({ game: FR, species: 'gen_1' }).ids()).toHaveLength(151);
    expect(createDex({ game: FR, species: 'game' }).ids()).toHaveLength(151);
    expect(createDex({ game: FR, species: [1, 9] }).ids()).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(createDex({ game: FR, species: ['pikachu', 26, 'Mr. Mime'] }).ids()).toEqual([25, 26, 122]);
  });

  test('regional order comes first, the rest by national id', () => {
    const dex = createDex({ game: FR, species: [1, 4, 7, 25], regional: ['pikachu', 7] });
    expect(dex.ids()).toEqual([25, 7, 1, 4]);
    expect(dex.regionalNumber('bulbasaur')).toBe(3);
    expect(dex.list().map(e => e.species)).toEqual(['pikachu', 'squirtle', 'bulbasaur', 'charmander']);
  });

  test('the regional Pokédex: the regional list, or the game\'s own dex plus new species', () => {
    expect(createDex({ game: FR, species: [1, 4, 7, 25], regional: ['pikachu', 7] }).regionalIds()).toEqual([25, 7]);
    const fr = createDex({ game: FR, pokemon: { 20001: { copyOf: 25, name: 'voltmouse' } } }).regionalIds();
    expect(fr).toHaveLength(152);
    expect(fr.slice(0, 3)).toEqual([1, 2, 3]);
    expect(fr.at(-1)).toBe(20001);
    expect(createDex({ game: FR, species: ['bulbasaur', 'misdreavus'] }).regionalIds()).toEqual([1]);
  });

  test('evolutions into species the world lacks are dropped', () => {
    const dex = createDex({ game: FR, species: 'gen_1' });
    expect(dex.getEvolutions('golbat')).toEqual([]); // Crobat is Gen 2
    expect(dex.getEvolutions('zubat').map(e => e.target)).toEqual([42]);
  });

  test('bad specs fail when the dex is built', () => {
    expect(() => createDex({ game: FR, pokemon: { NOTAMON: {} } })).toThrow(/unknown species/);
    expect(() => createDex({ game: FR, pokemon: { 20000: { name: 'x' } } })).toThrow(/copyOf/);
    expect(() => createDex({ game: FR, pokemon: { 20000: { copyOf: 25 } } })).toThrow(/name/);
    expect(() => createDex({ game: FR, pokemon: { PIKACHU: { learnsetAdd: [[5, 'Not A Move']] } } })).toThrow(/move/);
    expect(() => createDex({ game: FR, pokemon: { PIKACHU: { evolutions: [{ method: 'NOPE', target: 26 }] } } })).toThrow(/method/);
    expect(() => createDex({ game: FR, pokemon: { PIKACHU: { evolutions: [{ method: 'LEVEL', value: 5, target: 'nope' }] } } })).toThrow(/target/);
    expect(() => createDex({ game: FR, pokemon: { PIKACHU: { baseStats: { special: 9 } } } })).toThrow(/base stat/);
    expect(() => createDex({ game: FR, species: 'gen_1', regional: ['chikorita'] })).toThrow(/isn't one/);
  });

  test('toJSON is the spec', () => {
    const spec = { game: FR, species: 'gen_1' };
    expect(JSON.parse(JSON.stringify({ dex: createDex(spec) }))).toEqual({ dex: spec });
  });
});

describe('species overrides', () => {
  const dex = createDex({
    game: FR,
    pokemon: {
      PIKACHU: { types: ['ELECTRIC', 'STEEL'], baseStats: { attack: 90 }, abilities: ['LIGHTNING_ROD'], displayName: 'Pika' },
      EEVEE: { evolutions: [{ method: 'LEVEL', value: 20, target: 'espeon' }] },
      ODDISH: { evolutionsAdd: [{ method: 'LEVEL', value: 40, target: 'bellossom' }] },
      RATTATA: { learnsetRemove: ['Tackle'], learnsetAdd: [[3, 'Bite'], [1, 'Pound']] },
      MAGIKARP: { learnset: [[1, 'Splash'], [10, 'Surf']] },
      20001: { copyOf: 'pikachu', name: 'voltmouse', types: ['ELECTRIC', 'DARK'], evolutions: [] },
    },
  });

  test('species data', () => {
    const e = dex.getEntry('pikachu');
    expect(e.types).toEqual(['ELECTRIC', 'STEEL']);
    expect(e.displayName).toBe('Pika');
    const b = dex.battleSpecies(25);
    expect(b.displayName).toBe('Pika');
    expect(dex.battleSpecies(20001).displayName).toBe('Voltmouse');
    expect(b.types).toEqual(['ELECTRIC', 'STEEL']);
    expect(b.baseStats.attack).toBe(90);
    expect(b.baseStats.speed).toBe(90);
    expect(b.abilities).toEqual(['LIGHTNING_ROD']);
  });

  test('evolutions replaced and added', () => {
    expect(dex.getEvolutions('eevee').map(e => [e.method, e.value, e.target])).toEqual([['LEVEL', 20, 196]]);
    expect(dex.getEvolutions('oddish').map(e => e.target)).toEqual([44, 182]);
    expect(dex.getPreEvolutions('espeon')).toEqual([133]);
  });

  test('learnsets replaced, trimmed and added in level order', () => {
    const rattata = dex.getLevelUpLearnset('rattata');
    expect(rattata.some(([, m]) => m === moveId('Tackle'))).toBe(false);
    expect(rattata.slice(0, 3).map(([l]) => l)).toEqual([1, 1, 3]);
    expect(rattata).toContainEqual([3, moveId('Bite')]);
    expect(dex.getLevelUpLearnset('magikarp')).toEqual([[1, moveId('Splash')], [10, moveId('Surf')]]);
    expect(dex.getLevelUpMoves('magikarp', 10)).toEqual([moveId('Surf')]);
  });

  test('a new species copies its base and is a member', () => {
    expect(dex.has('voltmouse')).toBe(true);
    expect(dex.resolve('voltmouse')).toBe(20001);
    expect(dex.getEntry(20001).species).toBe('voltmouse');
    expect(dex.battleSpecies('voltmouse').types).toEqual(['ELECTRIC', 'DARK']);
    expect(dex.battleSpecies('voltmouse').baseStats).toEqual(dex.battleSpecies('pikachu').baseStats);
    expect(dex.getLevelUpLearnset(20001)).toEqual(dex.getLevelUpLearnset(25));
    expect(dex.getEvolutions(20001)).toEqual([]);
    expect(dex.ids().at(-1)).toBe(20001);
  });

  test('Pokedex-compatible access', () => {
    expect(dex.getPokemonById(25).types).toEqual(['ELECTRIC', 'STEEL']);
    expect(() => dex.getPokemonById(99999)).toThrow();
    expect(dex.pokedex.VOLTMOUSE.nat_dex_id).toBe(20001);
  });

  describe('through a generation object', () => {
    const rules = withFeatures(3, {}, dex);

    test('data lookups use the dex', () => {
      expect(getBattleSpecies(25, { generation: rules }).types).toEqual(['ELECTRIC', 'STEEL']);
      expect(getBattleSpecies('voltmouse', { generation: rules }).id).toBe(20001);
      expect(getEvolutions(133, rules).map(e => e.target)).toEqual([196]);
      expect(getLevelUpMoves(129, 10, rules)).toEqual([moveId('Surf')]);
      expect(getLevelUpEvolution(133, { level: 20 }, rules)).toEqual({ target: 196, method: 'LEVEL' });
      expect(getLevelUpEvolution(133, { level: 19 }, rules)).toBeNull();
    });

    test('the typeChart feature still picks Fairy typings for unchanged species', () => {
      const modern = withFeatures(3, { typeChart: 'modern' }, dex);
      expect(getBattleSpecies('clefairy', { generation: modern }).types).toEqual(['FAIRY']);
      expect(getBattleSpecies('clefairy', { generation: rules }).types).toEqual(['NORMAL']);
    });
  });
});

describe('buildMon with a dex', () => {
  const dex = createDex({
    game: FR,
    pokemon: {
      MAGIKARP: { learnset: [[1, 'Splash'], [5, 'Surf']] },
      20001: { copyOf: 'pikachu', name: 'voltmouse' },
    },
  });

  test('moves come from the world learnset', () => {
    const mon = buildMon('magikarp', 10, { dex, rng: () => 0.5 });
    expect(mon.moves.map(m => m.name.toLowerCase())).toEqual(['splash', 'surf']);
    expect(mon.game).toBe(FR);
  });

  test('a dex spec works too, and a generation object carrying it', () => {
    const spec = { game: FR, pokemon: { MAGIKARP: { learnset: [[1, 'Ember']] } } };
    expect(buildMon(129, 5, { dex: spec }).moves.map(m => m.name.toLowerCase())).toEqual(['ember']);
    const rules = withFeatures(3, {}, createDex(spec));
    expect(buildMon(129, 5, { game: FR, generation: rules }).moves.map(m => m.name.toLowerCase())).toEqual(['ember']);
  });

  test('new species build and store', () => {
    expect(resolveSpecies('voltmouse', FR, dex).id).toBe(20001);
    const stored = buildStoredMon('voltmouse', 12, { dex });
    expect(stored.species).toBe(20001);
    expect(stored.moves.length).toBeGreaterThan(0);
  });

  test('without a dex nothing changes', () => {
    const mon = buildMon('magikarp', 10, { game: FR, rng: () => 0.5 });
    expect(mon.moves.map(m => m.name.toLowerCase())).toEqual(['splash']);
  });
});
