import Move from '../Move.js';
import { drain } from '../effects/index.js';
import { BUG } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class LeechLife extends Move {
  constructor({ pp = 10, power = 80 } = {}) {
    super({
      id: 141,
      name: 'leech life',
      type: BUG,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: pp,
      gen: 1,
      description: 'Drains the foe\'s blood. Restores half the damage dealt as HP.',
    });
    this.onEffect = drain(0.5);
  }
}
