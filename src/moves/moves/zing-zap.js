import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ZingZap extends Move {
  constructor() {
    super({
      id: 716,
      name: 'zing zap',
      type: ELECTRIC,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 10,
      gen: 7,
    });
  }
}
