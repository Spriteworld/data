import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class CometPunch extends Move {
  constructor() {
    super({
      id: 4,
      name: 'comet punch',
      type: NORMAL,
      category: PHYSICAL,
      power: 18,
      accuracy: 85,
      pp: 15,
      gen: 1,
      multiHit: {"minHits":2,"maxHits":5},
      description: 'Punches the foe 2–5 times in a row.',
    });
  }
}
