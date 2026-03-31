import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class LeafBlade extends Move {
  constructor({ category = PHYSICAL, power = 90 } = {}) {
    super({
      id: 348,
      name: 'leaf blade',
      type: GRASS,
      category: category,
      power: power,
      accuracy: 100,
      pp: 15,
      gen: 3,
      description: 'Slashes with a razor-sharp leaf blade. High critical-hit ratio.',
    });
  }
}
