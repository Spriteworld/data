import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class VitalThrow extends Move {
  constructor() {
    super({
      id: 233,
      name: 'vital throw',
      type: FIGHTING,
      category: PHYSICAL,
      power: 70,
      pp: 10,
      gen: 2,
      priority: -1,
      description: 'Makes the user move last, but the throw never misses.',
    });
  }
}
