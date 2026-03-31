import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FusionBolt extends Move {
  constructor() {
    super({
      id: 559,
      name: 'fusion bolt',
      type: ELECTRIC,
      category: PHYSICAL,
      power: 100,
      accuracy: 100,
      pp: 5,
      gen: 5,
      description: 'Attacks with a powerful brave bird. Hurts the user too.',
    });
  }
}
