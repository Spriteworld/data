import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class AcidArmor extends Move {
  constructor({ pp = 20 } = {}) {
    super({
      id: 151,
      name: 'acid armor',
      type: POISON,
      category: STATUS,
      pp: pp,
      gen: 1,
      description: 'Melts the user\'s body to sharply raise Defense.',
    });
  }
}
