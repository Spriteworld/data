import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ShatteredPsyche extends Move {
  constructor() {
    super({
      id: 649,
      name: 'shattered psyche',
      type: PSYCHIC,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
