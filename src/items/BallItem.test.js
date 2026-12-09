import BallItem from './BallItem.js';
import Pokeball from './Pokeball.js';
import GreatBall from './GreatBall.js';
import UltraBall from './UltraBall.js';
import MasterBall from './MasterBall.js';
import NetBall from './NetBall.js';
import DiveBall from './DiveBall.js';
import NestBall from './NestBall.js';
import RepeatBall from './RepeatBall.js';
import TimerBall from './TimerBall.js';
import LuxuryBall from './LuxuryBall.js';
import PremierBall from './PremierBall.js';
import { STATUS } from '../status.js';
import { getCatchOdds } from '../mechanics/catch.js';

const wild = { config: { isWild: true } };
const trainer = { config: { isWild: false } };

function healthyStatus() {
  return Object.fromEntries(Object.values(STATUS).map(s => [s, 0]));
}

function makeTarget({ currentHp = 100, maxHp = 100, captureRate = 45, status = healthyStatus(), pokemon } = {}) {
  return {
    currentHp,
    maxHp,
    status,
    pokemon: pokemon === undefined ? { capture_rate: captureRate } : pokemon,
    getName: () => 'ZIGZAGOON',
  };
}

/** Make every Math.random() call land exactly on shake value `v` (0..65535). */
function rollShake(v) {
  return jest.spyOn(Math, 'random').mockReturnValue(v / 65536);
}

afterEach(() => {
  jest.restoreAllMocks();
});

describe('BallItem.constructor', () => {
  test.each([
    [Pokeball, 'Poké Ball', 200, 'poke_ball'],
    [GreatBall, 'Great Ball', 600, 'great_ball'],
    [UltraBall, 'Ultra Ball', 1200, 'ultra_ball'],
    [MasterBall, 'Master Ball', 0, 'master_ball'],
    [NetBall, 'Net Ball', 1000, 'net_ball'],
    [DiveBall, 'Dive Ball', 1000, 'dive_ball'],
    [NestBall, 'Nest Ball', 1000, 'nest_ball'],
    [RepeatBall, 'Repeat Ball', 1000, 'repeat_ball'],
    [TimerBall, 'Timer Ball', 1000, 'timer_ball'],
    [LuxuryBall, 'Luxury Ball', 1000, 'luxury_ball'],
    [PremierBall, 'Premier Ball', 200, 'premier_ball'],
  ])('%p is a balls-category item named %p costing %p', (Ball, name, price, id) => {
    const ball = new Ball();
    expect(ball).toBeInstanceOf(BallItem);
    expect(ball.getName()).toBe(name);
    expect(ball.getCategory()).toBe('balls');
    expect(ball.price).toBe(price);
    expect(ball.getId()).toBe(id);
  });

  test('applies defaults for price and aliases', () => {
    const ball = new BallItem({ name: 'Test Ball', description: 'x', multiplier: 1 });
    expect(ball.price).toBe(0);
    expect(ball.getAliases()).toEqual(['testball']);
  });
});

describe('BallItem.onUse', () => {
  test('refuses to catch a trainer\'s Pokémon', () => {
    const random = jest.spyOn(Math, 'random');
    expect(new Pokeball().onUse(makeTarget(), trainer)).toEqual({
      success: false,
      message: 'You can\'t catch another trainer\'s Pokémon!',
    });
    expect(random).not.toHaveBeenCalled();
  });

  test('refuses to target a fainted Pokémon', () => {
    expect(new MasterBall().onUse(makeTarget({ currentHp: 0 }), wild)).toEqual({
      success: false,
      message: 'You can\'t throw a Poké Ball at a fainted Pokémon!',
    });
  });

  test('a guaranteed ball always catches without rolling', () => {
    const random = jest.spyOn(Math, 'random').mockReturnValue(0.999999);
    expect(new MasterBall().onUse(makeTarget({ captureRate: 3 }), wild)).toEqual({
      caught: true,
      shakes: 4,
      message: 'ZIGZAGOON was caught!',
    });
    expect(random).not.toHaveBeenCalled();
  });

  test('a Poké Ball on a full-HP rate-45 Pokémon uses the Gen 3 odds of 32767 per shake', () => {
    // pokeemerald: odds = 45·(300−200)/300 = 15; 1048560 / √√(16711680/15) = 1048560 / 32 = 32767
    rollShake(32766);
    expect(new Pokeball().onUse(makeTarget(), wild)).toEqual({ caught: true, shakes: 4, message: 'ZIGZAGOON was caught!' });
    rollShake(32767);
    expect(new Pokeball().onUse(makeTarget(), wild)).toEqual({ caught: false, shakes: 0, message: 'ZIGZAGOON broke free!' });
  });

  /** Shake odds from mechanics/catch.js for a target and ball key. */
  const odds = (target, ball, ballContext = {}) => getCatchOdds({
    catchRate: target.pokemon?.capture_rate ?? 45, ball, hp: target.currentHp, maxHp: target.maxHp,
    status: Object.keys(target.status ?? {}).find(k => target.status[k] > 0), ballContext,
  }, 3);

  test.each([
    ['Poké Ball, full HP', Pokeball, 'POKE_BALL', {}],
    ['Great Ball', GreatBall, 'GREAT_BALL', {}],
    ['Ultra Ball', UltraBall, 'ULTRA_BALL', {}],
    ['Poké Ball at 1 HP', Pokeball, 'POKE_BALL', { currentHp: 1 }],
    ['missing species data falls back to rate 45', Pokeball, 'POKE_BALL', { pokemon: null }],
    ['capture rate 3', Pokeball, 'POKE_BALL', { captureRate: 3 }],
  ])('delegates the shake odds to mechanics/catch.js: %s', (_, Ball, key, opts) => {
    const target = makeTarget(opts);
    const { shakeOdds, guaranteed } = odds(target, key);
    expect(guaranteed).toBe(false);
    rollShake(shakeOdds - 1);
    expect(new Ball().onUse(target, wild).caught).toBe(true);
    rollShake(shakeOdds);
    expect(new Ball().onUse(target, wild).caught).toBe(false);
  });

  test('very high odds catch without rolling', () => {
    const random = rollShake(65535);
    expect(new UltraBall().onUse(makeTarget({ captureRate: 255, currentHp: 1 }), wild).caught).toBe(true);
    expect(random).not.toHaveBeenCalled();
  });

  test.each([
    STATUS.SLEEP, STATUS.FROZEN, STATUS.PARALYZE, STATUS.BURN, STATUS.POISON, STATUS.TOXIC,
  ])('applies the status bonus for counter-object status %p', (status) => {
    const target = makeTarget({ status: { ...healthyStatus(), [status]: 1 } });
    const { shakeOdds } = odds(target, 'POKE_BALL');
    expect(shakeOdds).toBeGreaterThan(odds(makeTarget(), 'POKE_BALL').shakeOdds);
    rollShake(shakeOdds - 1);
    expect(new Pokeball().onUse(target, wild).caught).toBe(true);
    rollShake(shakeOdds);
    expect(new Pokeball().onUse(target, wild).caught).toBe(false);
  });

  test.each(['sleep', 'SLEEP', 'FRZ'])('accepts string status %p', (status) => {
    const { shakeOdds } = odds({ ...makeTarget(), status: { [status]: 1 } }, 'POKE_BALL');
    rollShake(shakeOdds - 1);
    expect(new Pokeball().onUse(makeTarget({ status }), wild).caught).toBe(true);
  });

  test.each([null, undefined])('gives no status bonus when status is %p', (status) => {
    rollShake(32767);
    expect(new Pokeball().onUse(makeTarget({ status }), wild).caught).toBe(false);
    rollShake(32766);
    expect(new Pokeball().onUse(makeTarget({ status }), wild).caught).toBe(true);
  });

  test('reports how many shakes passed before breaking free', () => {
    const random = jest.spyOn(Math, 'random')
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(0.99);
    expect(new Pokeball().onUse(makeTarget(), wild)).toMatchObject({ caught: false, shakes: 2 });
    expect(random).toHaveBeenCalledTimes(3);
  });

  test('uses an injected rng instead of Math.random', () => {
    const random = jest.spyOn(Math, 'random');
    const rng = { int: jest.fn(() => 0) };
    expect(new Pokeball().onUse(makeTarget(), { ...wild, rng }).caught).toBe(true);
    expect(rng.int).toHaveBeenCalledWith(65536);
    expect(random).not.toHaveBeenCalled();
  });

  test.each([
    ['Net Ball on a Water type', NetBall, 'NET_BALL', { types: ['WATER'] }],
    ['Dive Ball underwater', DiveBall, 'DIVE_BALL', { underwater: true }],
    ['Nest Ball on a level 10', NestBall, 'NEST_BALL', { level: 10 }],
    ['Repeat Ball on a caught species', RepeatBall, 'REPEAT_BALL', { caughtBefore: true }],
    ['Timer Ball on turn 20', TimerBall, 'TIMER_BALL', { turn: 20 }],
  ])('situational balls use their bonus: %s', (_, Ball, key, ballContext) => {
    const target = makeTarget();
    const boosted = odds(target, key, ballContext).shakeOdds;
    expect(boosted).toBeGreaterThan(32767);
    rollShake(boosted - 1);
    expect(new Ball().onUse(target, { ...wild, ballContext }).caught).toBe(true);
    rollShake(32767);
    expect(new Ball().onUse(target, wild).caught).toBe(false); // no context → ×1
  });

  test('Net Ball reads types from the target species when no context is given', () => {
    const target = makeTarget({ pokemon: { capture_rate: 45, types: ['BUG'] } });
    rollShake(odds(target, 'NET_BALL', { types: ['BUG'] }).shakeOdds - 1);
    expect(new NetBall().onUse(target, wild).caught).toBe(true);
  });
});
