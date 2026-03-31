import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';

export default class MaxWyrmwind extends Move {
  constructor() {
    super({
      id: 768,
      name: 'max wyrmwind',
      type: DRAGON,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful meteor beam. Raises Sp. Atk then fires.',
    });
  }
}
