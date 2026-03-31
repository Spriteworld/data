import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class GuardSplit extends Move {
  constructor() {
    super({
      id: 470,
      name: 'guard split',
      type: PSYCHIC,
      category: STATUS,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful fire storm.',
    });
  }
}
