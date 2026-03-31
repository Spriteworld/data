import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Confusion extends Move {
  constructor() {
    super({
      id: 93,
      name: 'confusion',
      type: PSYCHIC,
      category: SPECIAL,
      power: 50,
      accuracy: 100,
      pp: 25,
      gen: 1,
      description: 'A psychic attack that may cause confusion.',
    });
  }
}
