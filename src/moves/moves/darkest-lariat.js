import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DarkestLariat extends Move {
  constructor() {
    super({
      id: 663,
      name: 'darkest lariat',
      type: DARK,
      category: PHYSICAL,
      power: 85,
      accuracy: 100,
      pp: 10,
      gen: 7,
    });
  }
}
