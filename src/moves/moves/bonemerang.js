import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Bonemerang extends Move {
  constructor() {
    super({
      id: 155,
      name: 'bonemerang',
      type: GROUND,
      category: PHYSICAL,
      power: 50,
      accuracy: 90,
      pp: 10,
      gen: 1,
      description: 'Throws a boomerang bone that hits twice.',
    });
  }
}
