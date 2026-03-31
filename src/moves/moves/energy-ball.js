import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class EnergyBall extends Move {
  constructor({ power = 90 } = {}) {
    super({
      id: 412,
      name: 'energy ball',
      type: GRASS,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'Attacks with a powerful poison-type scratch.',
    });
  }
}
