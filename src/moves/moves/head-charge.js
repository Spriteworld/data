import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class HeadCharge extends Move {
  constructor() {
    super({
      id: 543,
      name: 'head charge',
      type: NORMAL,
      category: PHYSICAL,
      power: 120,
      accuracy: 100,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful soak. Changes the foe\'s type to Water.',
    });
  }
}
