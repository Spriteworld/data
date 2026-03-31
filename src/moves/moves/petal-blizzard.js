import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PetalBlizzard extends Move {
  constructor() {
    super({
      id: 572,
      name: 'petal blizzard',
      type: GRASS,
      category: PHYSICAL,
      power: 90,
      accuracy: 100,
      pp: 15,
      gen: 6,
      description: 'Attacks with a powerful crafty shield. Protects against status moves.',
    });
  }
}
