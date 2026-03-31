import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';
import { crashAttack } from '../overrides/index.js';

export default class JumpKick extends Move {
  constructor({ pp = 10, power = 100 } = {}) {
    super({
      id: 26,
      name: 'jump kick',
      type: FIGHTING,
      category: PHYSICAL,
      power: power,
      accuracy: 95,
      pp: pp,
      gen: 1,
      description: 'Jumps up to deliver a kick. Fails and hurts the user if it misses.',
    });
    this.onAttack = crashAttack();
  }
}
