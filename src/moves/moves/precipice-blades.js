import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PrecipiceBlades extends Move {
  constructor() {
    super({
      id: 619,
      name: 'precipice blades',
      type: GROUND,
      category: PHYSICAL,
      power: 120,
      accuracy: 85,
      pp: 10,
      gen: 6,
    });
  }
}
