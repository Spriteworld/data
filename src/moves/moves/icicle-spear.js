import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class IcicleSpear extends Move {
  constructor({ category = PHYSICAL, power = 25 } = {}) {
    super({
      id: 333,
      name: 'icicle spear',
      type: ICE,
      category: category,
      power: power,
      accuracy: 100,
      pp: 30,
      gen: 3,
      multiHit: {"minHits":2,"maxHits":5},
      description: 'Fires icicles at the foe 2–5 times in a row.',
    });
  }
}
