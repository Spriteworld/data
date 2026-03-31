import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DragonRush extends Move {
  constructor() {
    super({
      id: 407,
      name: 'dragon rush',
      type: DRAGON,
      category: PHYSICAL,
      power: 100,
      accuracy: 75,
      pp: 10,
      gen: 4,
      description: 'Attacks with a powerful vine strike that may lower the foe\'s Sp. Def.',
    });
  }
}
