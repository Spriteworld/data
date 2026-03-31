import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class BaddyBad extends Move {
  constructor() {
    super({
      id: 737,
      name: 'baddy bad',
      type: DARK,
      category: SPECIAL,
      power: 90,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
