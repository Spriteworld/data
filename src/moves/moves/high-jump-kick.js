import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';
import { crashAttack } from '../overrides/index.js';

export default class HighJumpKick extends Move {
  constructor({ pp = 10, power = 130 } = {}) {
    super({
      id: 136,
      name: 'high jump kick',
      type: FIGHTING,
      category: PHYSICAL,
      power: power,
      accuracy: 90,
      pp: pp,
      gen: 1,
      description: 'Jumps up high to deliver a powerful kick. Fails and hurts the user if it misses.',
    });
    this.onAttack = crashAttack();
  }
}
