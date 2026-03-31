import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class HornLeech extends Move {
  constructor() {
    super({
      id: 532,
      name: 'horn leech',
      type: GRASS,
      category: PHYSICAL,
      power: 75,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a wonder room. Swaps Defense and Sp. Def for 5 turns.',
    });
  }
}
