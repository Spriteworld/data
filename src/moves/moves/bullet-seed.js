import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BulletSeed extends Move {
  constructor({ category = PHYSICAL, power = 25 } = {}) {
    super({
      id: 331,
      name: 'bullet seed',
      type: GRASS,
      category: category,
      power: power,
      accuracy: 100,
      pp: 30,
      gen: 3,
      multiHit: {"minHits":2,"maxHits":5},
      description: 'Fires seeds at the foe 2–5 times in a row.',
    });
  }
}
