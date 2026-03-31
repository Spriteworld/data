import Move from '../Move.js';
import { rollout } from '../overrides/index.js';
import { ROCK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Rollout extends Move {
  constructor() {
    super({
      id: 205,
      name: 'rollout',
      type: ROCK,
      category: PHYSICAL,
      power: 30,
      accuracy: 90,
      pp: 20,
      gen: 2,
      description: 'Curls into a ball and rolls, gaining power for 5 turns in a row.',
    });
    this.onAttack = rollout().bind(this);
  }
}
