import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FrostBreath extends Move {
  constructor({ power = 60 } = {}) {
    super({
      id: 524,
      name: 'frost breath',
      type: ICE,
      category: SPECIAL,
      power: power,
      accuracy: 90,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful quash.',
    });
  }
}
