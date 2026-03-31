import Move from '../Move.js';
import { recoil } from '../effects/index.js';
import { ELECTRIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class VoltTackle extends Move {
  constructor({ category = PHYSICAL } = {}) {
    super({
      id: 344,
      name: 'volt tackle',
      type: ELECTRIC,
      category: category,
      power: 120,
      accuracy: 100,
      pp: 15,
      gen: 3,
      description: 'Charges with a surge of electricity, hurting the user a little.',
    });
    this.onEffect = recoil(1 / 3);
  }
}
