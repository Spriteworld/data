import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FeintAttack extends Move {
  constructor({ category = PHYSICAL } = {}) {
    super({
      id: 185,
      name: 'feint attack',
      type: DARK,
      category: category,
      power: 60,
      pp: 20,
      gen: 2,
      description: 'Sidles up to the foe, then strikes without fail.',
    });
  }
}
