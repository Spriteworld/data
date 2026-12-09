import { statValidation } from './statValidation';
import { STATS } from '../../stats';

const full = () => ({
  [STATS.HP]: 1,
  [STATS.ATTACK]: 2,
  [STATS.DEFENSE]: 3,
  [STATS.SPECIAL_ATTACK]: 4,
  [STATS.SPECIAL_DEFENSE]: 5,
  [STATS.SPEED]: 6,
});

describe('statValidation', () => {
  let debug;
  beforeEach(() => { debug = jest.spyOn(console, 'debug').mockImplementation(() => {}); });
  afterEach(() => debug.mockRestore());

  test('returns true when all six stats are present', () => {
    expect(statValidation(full(), 'ivs')).toBe(true);
    expect(debug).not.toHaveBeenCalled();
  });

  test('accepts zero values (only undefined counts as missing)', () => {
    const zeros = Object.fromEntries(Object.keys(full()).map(k => [k, 0]));
    expect(statValidation(zeros, 'evs')).toBe(true);
  });

  test('returns false for a non-object', () => {
    expect(statValidation(undefined, 'ivs')).toBe(false);
    expect(statValidation(31, 'ivs')).toBe(false);
    expect(statValidation('stats', 'ivs')).toBe(false);
    expect(debug).toHaveBeenCalledWith('ivs isnt an object');
  });

  test.each([
    [STATS.HP, 'HP'],
    [STATS.ATTACK, 'ATTACK'],
    [STATS.DEFENSE, 'DEFENSE'],
    [STATS.SPECIAL_ATTACK, 'SPECIAL_ATTACK'],
    [STATS.SPECIAL_DEFENSE, 'SPECIAL_DEFENSE'],
    [STATS.SPEED, 'SPEED'],
  ])('returns false when %s is missing', (stat, label) => {
    const stats = full();
    delete stats[stat];
    expect(statValidation(stats, 'baseStats')).toBe(false);
    expect(debug).toHaveBeenCalledWith(`(baseStats) ${label} is missing`);
  });

  test('returns false for null', () => {
    expect(statValidation(null, 'ivs')).toBe(false);
  });
});
