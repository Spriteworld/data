import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';
import { pursuitAttack } from '../overrides/index.js';

export default class Pursuit extends Move {
  constructor({ category = PHYSICAL } = {}) {
    super({
      id: 228,
      name: 'pursuit',
      type: DARK,
      category: category,
      power: 40,
      accuracy: 100,
      pp: 20,
      gen: 2,
      description: 'An attack that deals double damage to a foe that is switching out.',
    });
    this.onAttack = pursuitAttack();
  }
}
