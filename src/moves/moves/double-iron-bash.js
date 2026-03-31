import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DoubleIronBash extends Move {
  constructor() {
    super({
      id: 742,
      name: 'double iron bash',
      type: STEEL,
      category: PHYSICAL,
      power: 60,
      accuracy: 100,
      pp: 5,
      gen: 7,
    });
  }
}
