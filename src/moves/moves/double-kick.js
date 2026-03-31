import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DoubleKick extends Move {
  constructor() {
    super({
      id: 24,
      name: 'double kick',
      type: FIGHTING,
      category: PHYSICAL,
      power: 30,
      accuracy: 100,
      pp: 30,
      gen: 1,
      multiHit: {"minHits":2,"maxHits":2},
      description: 'Delivers two kicks in a row.',
    });
  }
}
