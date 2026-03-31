import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';

export default class MaxSteelspike extends Move {
  constructor() {
    super({
      id: 774,
      name: 'max steelspike',
      type: STEEL,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful skitter smack. Lowers Sp. Atk.',
    });
  }
}
