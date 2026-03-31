import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class AcidDownpour extends Move {
  constructor() {
    super({
      id: 629,
      name: 'acid downpour',
      type: POISON,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
