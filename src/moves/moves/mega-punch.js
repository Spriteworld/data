import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class MegaPunch extends Move {
  constructor() {
    super({
      id: 5,
      name: 'mega punch',
      type: NORMAL,
      category: PHYSICAL,
      power: 80,
      accuracy: 85,
      pp: 20,
      gen: 1,
      description: 'A powerful punch thrown with full force.',
    });
  }
}
