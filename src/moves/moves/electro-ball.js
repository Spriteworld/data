import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ElectroBall extends Move {
  constructor() {
    super({
      id: 486,
      name: 'electro ball',
      type: ELECTRIC,
      category: SPECIAL,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful water pledge.',
    });
  }
}
