import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DragonHammer extends Move {
  constructor() {
    super({
      id: 692,
      name: 'dragon hammer',
      type: DRAGON,
      category: PHYSICAL,
      power: 90,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
