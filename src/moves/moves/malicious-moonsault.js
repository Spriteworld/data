import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class MaliciousMoonsault extends Move {
  constructor() {
    super({
      id: 696,
      name: 'malicious moonsault',
      type: DARK,
      category: PHYSICAL,
      power: 180,
      pp: 1,
      gen: 7,
    });
  }
}
