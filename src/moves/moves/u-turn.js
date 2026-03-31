import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class UTurn extends Move {
  constructor() {
    super({
      id: 369,
      name: 'u-turn',
      type: BUG,
      category: PHYSICAL,
      power: 70,
      accuracy: 100,
      pp: 20,
      gen: 4,
      description: 'The user and foe leap into the air before crashing down on the next turn.',
    });
  }
}
