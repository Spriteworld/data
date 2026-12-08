import BaseItem from './BaseItem.js';
import { rollCatch } from '../mechanics/catch.js';

/** Fallback rng for callers that don't inject one (legacy); the battle engine passes its own. */
const mathRng = { int: n => Math.floor(Math.random() * n) };

/**
 * Throw this ball at the target using the per-gen catch formula in mechanics/catch.js.
 * @param {object} target - { maxHp, currentHp, status, pokemon: { capture_rate, types? }, level? }
 * @param {string} ball - Ball name ('Great Ball' …)
 * @param {object} [action] - may carry `generation` (or config.generation), `rng` ({int}),
 *   and `ballContext` ({ types, level, turn, caughtBefore, underwater }) for Net/Dive/Nest/Repeat/Timer
 * @returns {{caught:boolean, shakes:number}}
 */
function calcCatch(target, ball, action = {}) {
  const generation = action.generation ?? action.config?.generation ?? 3;
  const status = target.status && typeof target.status === 'object'
    ? Object.keys(target.status).find(k => target.status[k] > 0)
    : target.status;
  const ballContext = {
    types: target.pokemon?.types ?? target.types,
    level: target.level,
    ...action.ballContext,
  };
  return rollCatch({
    catchRate: target.pokemon?.capture_rate ?? 45,
    ball,
    hp: target.currentHp,
    maxHp: target.maxHp,
    status,
    ballContext,
  }, action.rng ?? mathRng, generation);
}

/**
 * Base class for all Poké Ball items.
 * Subclasses supply name, description, multiplier, and optional guaranteed flag.
 */
export default class BallItem extends BaseItem {
  /**
   * @param {string} name - Display name of the ball.
   * @param {string} description - Item description.
   * @param {number} multiplier - Display/legacy catch multiplier; the formula uses mechanics/catch.js ballMultiplier.
   * @param {boolean} [guaranteed=false] - If true the catch always succeeds.
   */
  constructor({ id, name, description, multiplier, price = 0, guaranteed = false, aliases = [] }) {
    super({
      id,
      name,
      description,
      category: 'balls',
      battleUsage: 'other', // pokeemerald: every ball is ITEM_B_USE_OTHER
      price,
      aliases,
      onUse: (target, action) => {
        if (!action.config.isWild) {
          return { success: false, message: 'You can\'t catch another trainer\'s Pokémon!' };
        }
        if (target.currentHp <= 0) {
          return { success: false, message: 'You can\'t throw a Poké Ball at a fainted Pokémon!' };
        }

        const { caught, shakes } = guaranteed ? { caught: true, shakes: 4 } : calcCatch(target, name, action);
        if (caught) {
          return { caught: true, shakes, message: `${target.getName()} was caught!` };
        }
        return { caught: false, shakes, message: `${target.getName()} broke free!` };
      },
    });
    this.multiplier = multiplier;
  }
}
