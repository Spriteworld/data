import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class QuiverDance extends Move {
  constructor() {
    super({
      id: 483,
      name: 'quiver dance',
      type: BUG,
      category: STATUS,
      pp: 20,
      gen: 5,
      description: 'Uses a devastating explosion. Eliminates the user.',
    });
  }
}
