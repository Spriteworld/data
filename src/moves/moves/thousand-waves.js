import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ThousandWaves extends Move {
  constructor() {
    super({
      id: 615,
      name: 'thousand waves',
      type: GROUND,
      category: PHYSICAL,
      power: 90,
      accuracy: 100,
      pp: 10,
      gen: 6,
    });
  }
}
