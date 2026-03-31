import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Belch extends Move {
  constructor() {
    super({
      id: 562,
      name: 'belch',
      type: POISON,
      category: SPECIAL,
      power: 120,
      accuracy: 90,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful noble roar. Lowers Attack and Sp. Atk.',
    });
  }
}
