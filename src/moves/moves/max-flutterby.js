import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';

export default class MaxFlutterby extends Move {
  constructor() {
    super({
      id: 758,
      name: 'max flutterby',
      type: BUG,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful strange steam. May cause confusion.',
    });
  }
}
