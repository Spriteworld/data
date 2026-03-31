import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class RockTomb extends Move {
  constructor({ pp = 15, power = 60, accuracy = 95 } = {}) {
    super({
      id: 317,
      name: 'rock tomb',
      type: ROCK,
      category: PHYSICAL,
      power: power,
      accuracy: accuracy,
      pp: pp,
      gen: 3,
      description: 'Drops rocks on the foe to inflict damage and lower its Speed.',
    });
  }
}
