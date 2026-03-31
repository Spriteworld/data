import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class WildCharge extends Move {
  constructor() {
    super({
      id: 528,
      name: 'wild charge',
      type: ELECTRIC,
      category: PHYSICAL,
      power: 90,
      accuracy: 100,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful chip away.',
    });
  }
}
