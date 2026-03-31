import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PowerTrip extends Move {
  constructor() {
    super({
      id: 681,
      name: 'power trip',
      type: DARK,
      category: PHYSICAL,
      power: 20,
      accuracy: 100,
      pp: 10,
      gen: 7,
    });
  }
}
