import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class RockBlast extends Move {
  constructor({ accuracy = 90 } = {}) {
    super({
      id: 350,
      name: 'rock blast',
      type: ROCK,
      category: PHYSICAL,
      power: 25,
      accuracy: accuracy,
      pp: 10,
      gen: 3,
      multiHit: {"minHits":2,"maxHits":5},
      description: 'Hurls boulders at the foe 2–5 times in a row.',
    });
  }
}
