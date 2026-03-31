import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Fling extends Move {
  constructor() {
    super({
      id: 374,
      name: 'fling',
      type: DARK,
      category: PHYSICAL,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'A Night Slash-like attack using a shadowy blade. High critical-hit ratio.',
    });
  }
}
