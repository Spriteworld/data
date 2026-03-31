import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class HighHorsepower extends Move {
  constructor() {
    super({
      id: 667,
      name: 'high horsepower',
      type: GROUND,
      category: PHYSICAL,
      power: 95,
      accuracy: 95,
      pp: 10,
      gen: 7,
    });
  }
}
