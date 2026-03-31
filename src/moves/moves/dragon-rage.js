import Move from '../Move.js';
import { fixedDamage } from '../overrides/index.js';
import { DRAGON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class DragonRage extends Move {
  constructor() {
    super({
      id: 82,
      name: 'dragon rage',
      type: DRAGON,
      category: SPECIAL,
      accuracy: 100,
      pp: 10,
      gen: 1,
      description: 'Fires a shock wave that always inflicts exactly 40 HP damage.',
    });
    this.onAttack = fixedDamage(40);
  }
}
