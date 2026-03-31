import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class BoneRush extends Move {
  constructor({ accuracy = 90 } = {}) {
    super({
      id: 198,
      name: 'bone rush',
      type: GROUND,
      category: PHYSICAL,
      power: 25,
      accuracy: accuracy,
      pp: 10,
      gen: 2,
      multiHit: {"minHits":2,"maxHits":5},
      description: 'Attacks with a bone 2–5 times in a row.',
    });
  }
}
