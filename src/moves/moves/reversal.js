import Move from '../Move.js';
import { lowHpPower } from '../overrides/index.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Reversal extends Move {
  constructor() {
    super({
      id: 179,
      name: 'reversal',
      type: FIGHTING,
      category: PHYSICAL,
      accuracy: 100,
      pp: 15,
      gen: 2,
      description: 'Inflicts more damage the less HP the user has remaining.',
    });
    this.onAttack = lowHpPower().bind(this);
  }
}
