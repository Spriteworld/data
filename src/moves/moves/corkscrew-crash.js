import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class CorkscrewCrash extends Move {
  constructor() {
    super({
      id: 639,
      name: 'corkscrew crash',
      type: STEEL,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
