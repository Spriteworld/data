import path from 'path';
import { loadDecompAbilities, loadDecompAbilityKeys, UNUSED_DECOMP_ABILITIES as UNUSED } from './testing/decompAbilities.js';
import { GEN3_ABILITY_KEYS, GEN4_ABILITY_KEYS, GEN5_ABILITY_KEYS, abilityDisplayName } from './abilityDefs.js';

/** Our Gen 3 ability list against pokeemerald's. Skipped when decomps/ is not checked out. */
const DECOMPS = path.resolve(__dirname, '../../decomps');
const decomp = loadDecompAbilities(DECOMPS);

/** In-game names are cut to 12 characters with no space (COMPOUNDEYES, LIGHTNINGROD): compare without spaces. */
const squash = name => name.replace(/ /g, '');

(decomp ? describe : describe.skip)('abilities match pokeemerald', () => {
  test('the decomp lists 77 abilities, each with a name and description', () => {
    expect(decomp).toHaveLength(77);
    expect(decomp.filter(a => !a.name || !a.description)).toEqual([]);
  });

  test('we define exactly the decomp\'s abilities, under the same names', () => {
    const used = decomp.filter(a => !UNUSED.has(a.key));
    expect([...GEN3_ABILITY_KEYS]).toEqual(used.map(a => a.key).sort());
    expect(used.filter(a => squash(abilityDisplayName(a.key).toUpperCase()) !== squash(a.name)).map(a => a.key)).toEqual([]);
  });
});

/** Our Gen 4 / Gen 5 lists against pokeplatinum's and pokebw2's generated/abilities.txt. */
describe.each([
  [4, 'pokeplatinum', 47, GEN4_ABILITY_KEYS],
  [5, 'pokebw2', 41, GEN5_ABILITY_KEYS],
])('Gen %i abilities match %s', (gen, _, count, ours) => {
  const keys = loadDecompAbilityKeys(DECOMPS, gen);
  (keys ? test : test.skip)(`the decomp adds ${count} abilities and we define exactly those`, () => {
    expect(keys).toHaveLength(count);
    expect([...ours]).toEqual([...keys].sort());
  });
});
