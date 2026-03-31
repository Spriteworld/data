import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Venoshock extends Move {
  constructor() {
    super({
      id: 474,
      name: 'venoshock',
      type: POISON,
      category: SPECIAL,
      power: 65,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful heat crash. More power against lighter foes.',
    });
  }
}
