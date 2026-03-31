import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Lunge extends Move {
  constructor() {
    super({
      id: 679,
      name: 'lunge',
      type: BUG,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
