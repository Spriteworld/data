import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ClangingScales extends Move {
  constructor() {
    super({
      id: 691,
      name: 'clanging scales',
      type: DRAGON,
      category: SPECIAL,
      power: 110,
      accuracy: 100,
      pp: 5,
      gen: 7,
    });
  }
}
