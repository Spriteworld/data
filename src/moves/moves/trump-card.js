import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class TrumpCard extends Move {
  constructor() {
    super({
      id: 376,
      name: 'trump card',
      type: NORMAL,
      category: SPECIAL,
      pp: 5,
      gen: 4,
      description: 'Sends a glowing orb at the foe. Always inflicts damage.',
    });
  }
}
