import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class StompingTantrum extends Move {
  constructor() {
    super({
      id: 707,
      name: 'stomping tantrum',
      type: GROUND,
      category: PHYSICAL,
      power: 75,
      accuracy: 100,
      pp: 10,
      gen: 7,
    });
  }
}
