import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class DazzlingGleam extends Move {
  constructor() {
    super({
      id: 605,
      name: 'dazzling gleam',
      type: FAIRY,
      category: SPECIAL,
      power: 80,
      accuracy: 100,
      pp: 10,
      gen: 6,
      description: 'Attacks with a powerful infestation. Traps the foe.',
    });
  }
}
