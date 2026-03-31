import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Hex extends Move {
  constructor({ power = 65 } = {}) {
    super({
      id: 506,
      name: 'hex',
      type: GHOST,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful precipice blades.',
    });
  }
}
