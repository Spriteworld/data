import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class BloomDoom extends Move {
  constructor() {
    super({
      id: 645,
      name: 'bloom doom',
      type: GRASS,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
