import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class MagneticFlux extends Move {
  constructor() {
    super({
      id: 602,
      name: 'magnetic flux',
      type: ELECTRIC,
      category: STATUS,
      pp: 20,
      gen: 6,
      description: 'Attacks with a powerful baby-doll eyes. Lowers the foe\'s Attack, Priority +1.',
    });
  }
}
