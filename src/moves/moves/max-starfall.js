import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';

export default class MaxStarfall extends Move {
  constructor() {
    super({
      id: 767,
      name: 'max starfall',
      type: FAIRY,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful scale shot. Lowers Defense but raises Speed.',
    });
  }
}
