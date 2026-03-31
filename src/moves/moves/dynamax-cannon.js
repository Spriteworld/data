import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class DynamaxCannon extends Move {
  constructor() {
    super({
      id: 744,
      name: 'dynamax cannon',
      type: DRAGON,
      category: SPECIAL,
      power: 100,
      accuracy: 100,
      pp: 5,
      gen: 8,
      description: 'Attacks with a powerful body press. Defense is used for damage.',
    });
  }
}
