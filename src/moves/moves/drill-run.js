import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DrillRun extends Move {
  constructor() {
    super({
      id: 529,
      name: 'drill run',
      type: GROUND,
      category: PHYSICAL,
      power: 80,
      accuracy: 95,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful clear smog. Resets all stat changes.',
    });
  }
}
