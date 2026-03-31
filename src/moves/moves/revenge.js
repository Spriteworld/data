import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Revenge extends Move {
  constructor() {
    super({
      id: 279,
      name: 'revenge',
      type: FIGHTING,
      category: PHYSICAL,
      power: 60,
      accuracy: 100,
      pp: 10,
      gen: 3,
      description: 'Inflicts double damage if the user took a hit in the same turn.',
    });
  }
}
