import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class CrossChop extends Move {
  constructor() {
    super({
      id: 238,
      name: 'cross chop',
      type: FIGHTING,
      category: PHYSICAL,
      power: 100,
      accuracy: 80,
      pp: 5,
      gen: 2,
      description: 'Two crossed arms deliver a powerful double chop. High critical-hit ratio.',
    });
  }
}
