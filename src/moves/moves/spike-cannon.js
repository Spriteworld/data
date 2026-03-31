import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SpikeCannon extends Move {
  constructor() {
    super({
      id: 131,
      name: 'spike cannon',
      type: NORMAL,
      category: PHYSICAL,
      power: 20,
      accuracy: 100,
      pp: 15,
      gen: 1,
      multiHit: {"minHits":2,"maxHits":5},
      description: 'Launches sharp spikes that strike 2–5 times in a row.',
    });
  }
}
