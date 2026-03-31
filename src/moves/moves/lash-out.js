import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class LashOut extends Move {
  constructor() {
    super({
      id: 808,
      name: 'lash out',
      type: DARK,
      category: PHYSICAL,
      power: 75,
      accuracy: 100,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful esper wing. Raises Speed.',
    });
  }
}
