import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class HoldBack extends Move {
  constructor() {
    super({
      id: 610,
      name: 'hold back',
      type: NORMAL,
      category: PHYSICAL,
      power: 40,
      accuracy: 100,
      pp: 40,
      gen: 6,
    });
  }
}
