import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ThousandArrows extends Move {
  constructor() {
    super({
      id: 614,
      name: 'thousand arrows',
      type: GROUND,
      category: PHYSICAL,
      power: 90,
      accuracy: 100,
      pp: 10,
      gen: 6,
    });
  }
}
