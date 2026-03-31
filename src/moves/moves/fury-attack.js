import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FuryAttack extends Move {
  constructor() {
    super({
      id: 31,
      name: 'fury attack',
      type: NORMAL,
      category: PHYSICAL,
      power: 15,
      accuracy: 85,
      pp: 20,
      gen: 1,
      multiHit: {"minHits":2,"maxHits":5},
      description: 'Jabs with horns or beaks 2–5 times in a row.',
    });
  }
}
