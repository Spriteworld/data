import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Hurricane extends Move {
  constructor({ power = 110 } = {}) {
    super({
      id: 542,
      name: 'hurricane',
      type: FLYING,
      category: SPECIAL,
      power: power,
      accuracy: 70,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful electro ball. Faster user = more power.',
    });
  }
}
