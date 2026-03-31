import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DragonAscent extends Move {
  constructor() {
    super({
      id: 620,
      name: 'dragon ascent',
      type: FLYING,
      category: PHYSICAL,
      power: 120,
      accuracy: 100,
      pp: 5,
      gen: 6,
    });
  }
}
