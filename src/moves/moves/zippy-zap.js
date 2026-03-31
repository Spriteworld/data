import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ZippyZap extends Move {
  constructor() {
    super({
      id: 729,
      name: 'zippy zap',
      type: ELECTRIC,
      category: PHYSICAL,
      power: 50,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
