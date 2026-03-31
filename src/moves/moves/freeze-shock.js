import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FreezeShock extends Move {
  constructor() {
    super({
      id: 553,
      name: 'freeze shock',
      type: ICE,
      category: PHYSICAL,
      power: 140,
      accuracy: 90,
      pp: 5,
      gen: 5,
      description: 'Attacks with a powerful dragon rush.',
    });
  }
}
