import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class AllOutPummeling extends Move {
  constructor() {
    super({
      id: 625,
      name: 'all-out pummeling',
      type: FIGHTING,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
