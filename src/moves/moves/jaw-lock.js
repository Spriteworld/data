import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class JawLock extends Move {
  constructor() {
    super({
      id: 746,
      name: 'jaw lock',
      type: DARK,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful drum beating. Lowers the foe\'s Speed.',
    });
  }
}
