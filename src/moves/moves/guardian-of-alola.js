import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class GuardianOfAlola extends Move {
  constructor() {
    super({
      id: 698,
      name: 'guardian of alola',
      type: FAIRY,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
