import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class MudSlap extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 189,
      name: 'mud-slap',
      type: GROUND,
      category: category,
      power: 20,
      accuracy: 100,
      pp: 10,
      gen: 2,
      description: 'Throws a clod of mud in the foe\'s face to lower its accuracy.',
    });
  }
}
