import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class HoneClaws extends Move {
  constructor() {
    super({
      id: 468,
      name: 'hone claws',
      type: DARK,
      category: STATUS,
      pp: 15,
      gen: 5,
      description: 'Boosts the user\'s Attack by intimidating the foe.',
    });
  }
}
