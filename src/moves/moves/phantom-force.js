import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PhantomForce extends Move {
  constructor() {
    super({
      id: 566,
      name: 'phantom force',
      type: GHOST,
      category: PHYSICAL,
      power: 90,
      accuracy: 100,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful petal blizzard.',
    });
  }
}
