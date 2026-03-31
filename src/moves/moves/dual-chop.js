import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DualChop extends Move {
  constructor() {
    super({
      id: 530,
      name: 'dual chop',
      type: DRAGON,
      category: PHYSICAL,
      power: 40,
      accuracy: 90,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful stored power. Power rises with stat boosts.',
    });
  }
}
