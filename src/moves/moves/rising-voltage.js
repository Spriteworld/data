import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class RisingVoltage extends Move {
  constructor() {
    super({
      id: 804,
      name: 'rising voltage',
      type: ELECTRIC,
      category: SPECIAL,
      power: 70,
      accuracy: 100,
      pp: 20,
      gen: 8,
      description: 'Attacks with a powerful mountain gale. May cause flinching.',
    });
  }
}
