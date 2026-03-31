import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class TechnoBlast extends Move {
  constructor({ power = 120 } = {}) {
    super({
      id: 546,
      name: 'techno blast',
      type: NORMAL,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 5,
      gen: 5,
      description: 'Attacks with a powerful low sweep. Lowers the foe\'s Speed.',
    });
  }
}
