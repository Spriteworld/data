import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class PowerGem extends Move {
  constructor({ power = 80 } = {}) {
    super({
      id: 408,
      name: 'power gem',
      type: ROCK,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 20,
      gen: 4,
      description: 'Attacks at full force in one movement. May lower the foe\'s Defense.',
    });
  }
}
