import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Coil extends Move {
  constructor() {
    super({
      id: 489,
      name: 'coil',
      type: POISON,
      category: STATUS,
      pp: 20,
      gen: 5,
      description: 'Attacks with a powerful scald. May inflict a burn.',
    });
  }
}
