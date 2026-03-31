import Move from '../Move.js';
import { furyCutter } from '../overrides/index.js';
import { BUG } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FuryCutter extends Move {
  constructor({ power = 40 } = {}) {
    super({
      id: 210,
      name: 'fury cutter',
      type: BUG,
      category: PHYSICAL,
      power: power,
      accuracy: 95,
      pp: 20,
      gen: 2,
      description: 'Slashes with a blade. Power doubles with each consecutive use.',
    });
    this.onAttack = furyCutter();
  }
}
