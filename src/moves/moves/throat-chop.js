import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ThroatChop extends Move {
  constructor() {
    super({
      id: 675,
      name: 'throat chop',
      type: DARK,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
