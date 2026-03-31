import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DoubleSlap extends Move {
  constructor() {
    super({
      id: 3,
      name: 'double slap',
      type: NORMAL,
      category: PHYSICAL,
      power: 15,
      accuracy: 85,
      pp: 10,
      gen: 1,
      multiHit: {"minHits":2,"maxHits":5},
      description: 'Slaps the foe with an open hand 2–5 times in a row.',
    });
  }
}
