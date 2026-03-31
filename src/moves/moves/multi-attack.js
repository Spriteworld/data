import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class MultiAttack extends Move {
  constructor({ power = 120 } = {}) {
    super({
      id: 718,
      name: 'multi-attack',
      type: NORMAL,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 7,
    });
  }
}
