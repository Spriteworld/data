import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class LowSweep extends Move {
  constructor({ power = 65 } = {}) {
    super({
      id: 490,
      name: 'low sweep',
      type: FIGHTING,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 20,
      gen: 5,
      description: 'Attacks with a powerful snarl. Lowers the foe\'s Sp. Atk.',
    });
  }
}
