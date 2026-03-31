import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SunsteelStrike extends Move {
  constructor() {
    super({
      id: 713,
      name: 'sunsteel strike',
      type: STEEL,
      category: PHYSICAL,
      power: 100,
      accuracy: 100,
      pp: 5,
      gen: 7,
    });
  }
}
