import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class RazorLeaf extends Move {
  constructor({ category = PHYSICAL } = {}) {
    super({
      id: 75,
      name: 'razor leaf',
      type: GRASS,
      category: category,
      power: 55,
      accuracy: 95,
      pp: 25,
      gen: 1,
      description: 'Cuts the foe with razor-sharp leaves. High critical-hit ratio.',
    });
  }
}
