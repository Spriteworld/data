import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SnipeShot extends Move {
  constructor() {
    super({
      id: 745,
      name: 'snipe shot',
      type: WATER,
      category: SPECIAL,
      power: 80,
      accuracy: 100,
      pp: 15,
      gen: 8,
      description: 'Attacks with a powerful decorate. Sharply raises the ally\'s Attack and Sp. Atk.',
    });
  }
}
