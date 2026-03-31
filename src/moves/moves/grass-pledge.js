import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class GrassPledge extends Move {
  constructor({ power = 80 } = {}) {
    super({
      id: 520,
      name: 'grass pledge',
      type: GRASS,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful sky drop.',
    });
  }
}
