import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FurySwipes extends Move {
  constructor() {
    super({
      id: 154,
      name: 'fury swipes',
      type: NORMAL,
      category: PHYSICAL,
      power: 18,
      accuracy: 80,
      pp: 15,
      gen: 1,
      multiHit: {"minHits":2,"maxHits":5},
      description: 'Rakes the foe with sharp claws or scythes 2–5 times.',
    });
  }
}
