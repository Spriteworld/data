import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Aeroblast extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 177,
      name: 'aeroblast',
      type: FLYING,
      category: category,
      power: 100,
      accuracy: 95,
      pp: 5,
      gen: 2,
      description: 'Fires a powerful vortex of air at the foe. High critical-hit ratio.',
    });
  }
}
