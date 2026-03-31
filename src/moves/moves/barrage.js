import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Barrage extends Move {
  constructor() {
    super({
      id: 140,
      name: 'barrage',
      type: NORMAL,
      category: PHYSICAL,
      power: 15,
      accuracy: 85,
      pp: 20,
      gen: 1,
      multiHit: {"minHits":2,"maxHits":5},
      description: 'Hurls round objects at the foe 2–5 times in a row.',
    });
  }
}
