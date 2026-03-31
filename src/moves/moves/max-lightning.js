import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';

export default class MaxLightning extends Move {
  constructor() {
    super({
      id: 759,
      name: 'max lightning',
      type: ELECTRIC,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a life dew. Restores HP of user and allies.',
    });
  }
}
