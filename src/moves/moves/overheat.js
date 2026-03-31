import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Overheat extends Move {
  constructor({ power = 130 } = {}) {
    super({
      id: 315,
      name: 'overheat',
      type: FIRE,
      category: SPECIAL,
      power: power,
      accuracy: 90,
      pp: 5,
      gen: 3,
      description: 'Attacks with tremendous power, but sharply lowers the user\'s Sp. Atk.',
    });
  }
}
