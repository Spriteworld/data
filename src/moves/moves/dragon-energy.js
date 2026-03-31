import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class DragonEnergy extends Move {
  constructor() {
    super({
      id: 820,
      name: 'dragon energy',
      type: DRAGON,
      category: SPECIAL,
      power: 150,
      accuracy: 100,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful silk trap. Lowers Speed of contact moves.',
    });
  }
}
