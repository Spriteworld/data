import Move from '../Move.js';
import { fixedDamage } from '../overrides/index.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SonicBoom extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 49,
      name: 'sonic boom',
      type: NORMAL,
      category: category,
      accuracy: 90,
      pp: 20,
      gen: 1,
      description: 'Fires a shock wave that always inflicts exactly 20 HP damage.',
    });
    this.onAttack = fixedDamage(20);
  }
}
