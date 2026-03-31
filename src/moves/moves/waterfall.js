import Move from '../Move.js';
import { flinch } from '../effects/index.js';
import { WATER } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Waterfall extends Move {
  constructor({ category = PHYSICAL } = {}) {
    super({
      id: 127,
      name: 'waterfall',
      type: WATER,
      category: category,
      power: 80,
      accuracy: 100,
      pp: 15,
      gen: 1,
      description: 'Charges the foe by rushing up a waterfall. May cause flinching.',
    });
    this.onEffect = flinch(20);
  }
}
