import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class TripleKick extends Move {
  constructor() {
    super({
      id: 167,
      name: 'triple kick',
      type: FIGHTING,
      category: PHYSICAL,
      power: 10,
      accuracy: 90,
      pp: 10,
      gen: 2,
      multiHit: {"minHits":3,"maxHits":3,"powers":[10,20,30]},
      description: 'Attacks with three consecutive kicks of increasing power.',
    });
  }
}
