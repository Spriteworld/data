import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class GrassKnot extends Move {
  constructor() {
    super({
      id: 447,
      name: 'grass knot',
      type: GRASS,
      category: SPECIAL,
      accuracy: 100,
      pp: 20,
      gen: 4,
      description: 'Focuses to power up the next attack.',
    });
  }
}
