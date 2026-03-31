import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ExpandingForce extends Move {
  constructor() {
    super({
      id: 797,
      name: 'expanding force',
      type: PSYCHIC,
      category: SPECIAL,
      power: 80,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful power shift. Swaps Attack and Defense.',
    });
  }
}
