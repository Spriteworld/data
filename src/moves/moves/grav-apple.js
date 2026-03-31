import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class GravApple extends Move {
  constructor() {
    super({
      id: 788,
      name: 'grav apple',
      type: GRASS,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful dragon energy. Power rises with HP.',
    });
  }
}
