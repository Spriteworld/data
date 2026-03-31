import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BoltBeak extends Move {
  constructor() {
    super({
      id: 754,
      name: 'bolt beak',
      type: ELECTRIC,
      category: PHYSICAL,
      power: 85,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful overdrive.',
    });
  }
}
