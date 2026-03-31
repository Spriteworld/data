import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class WaterSport extends Move {
  constructor() {
    super({
      id: 346,
      name: 'water sport',
      type: WATER,
      category: STATUS,
      pp: 15,
      gen: 3,
      description: 'Soaks the user\'s body to weaken Fire-type moves for both sides.',
    });
  }
}
