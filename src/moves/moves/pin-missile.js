import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PinMissile extends Move {
  constructor({ power = 25, accuracy = 95 } = {}) {
    super({
      id: 42,
      name: 'pin missile',
      type: BUG,
      category: PHYSICAL,
      power: power,
      accuracy: accuracy,
      pp: 20,
      gen: 1,
      multiHit: {"minHits":2,"maxHits":5},
      description: 'Fires sharp pins at the foe 2–5 times in a row.',
    });
  }
}
