import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BugBite extends Move {
  constructor() {
    super({
      id: 450,
      name: 'bug bite',
      type: BUG,
      category: PHYSICAL,
      power: 60,
      accuracy: 100,
      pp: 20,
      gen: 4,
      description: 'Drops a powerful rock on the foe.',
    });
  }
}
