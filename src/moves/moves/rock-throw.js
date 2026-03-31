import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class RockThrow extends Move {
  constructor({ accuracy = 90 } = {}) {
    super({
      id: 88,
      name: 'rock throw',
      type: ROCK,
      category: PHYSICAL,
      power: 50,
      accuracy: accuracy,
      pp: 15,
      gen: 1,
      description: 'Hurls boulders at the foe to inflict damage.',
    });
  }
}
