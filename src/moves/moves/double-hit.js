import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DoubleHit extends Move {
  constructor() {
    super({
      id: 458,
      name: 'double hit',
      type: NORMAL,
      category: PHYSICAL,
      power: 35,
      accuracy: 90,
      pp: 10,
      gen: 4,
      description: 'Attacks with a powerful aqua jet. Priority +1.',
    });
  }
}
