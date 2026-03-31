import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Feint extends Move {
  constructor({ power = 30 } = {}) {
    super({
      id: 364,
      name: 'feint',
      type: NORMAL,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'Attacks by spraying corrosive acid. May lower the foe\'s Defense.',
    });
  }
}
