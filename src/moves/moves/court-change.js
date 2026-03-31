import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class CourtChange extends Move {
  constructor() {
    super({
      id: 756,
      name: 'court change',
      type: NORMAL,
      category: STATUS,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful grav apple. Lowers Defense.',
    });
  }
}
