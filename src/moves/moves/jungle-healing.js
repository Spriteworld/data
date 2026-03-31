import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class JungleHealing extends Move {
  constructor() {
    super({
      id: 816,
      name: 'jungle healing',
      type: GRASS,
      category: STATUS,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful sandsear storm. May burn.',
    });
  }
}
