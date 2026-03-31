import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class LeafTornado extends Move {
  constructor() {
    super({
      id: 536,
      name: 'leaf tornado',
      type: GRASS,
      category: SPECIAL,
      power: 65,
      accuracy: 90,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful storm throw. Always critical.',
    });
  }
}
