import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Geomancy extends Move {
  constructor() {
    super({
      id: 601,
      name: 'geomancy',
      type: FAIRY,
      category: STATUS,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful hold hands.',
    });
  }
}
