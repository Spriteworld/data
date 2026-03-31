import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class AttackOrder extends Move {
  constructor() {
    super({
      id: 454,
      name: 'attack order',
      type: BUG,
      category: PHYSICAL,
      power: 90,
      accuracy: 100,
      pp: 15,
      gen: 4,
      description: 'Attacks with sharp, electric fangs. May paralyze or flinch.',
    });
  }
}
