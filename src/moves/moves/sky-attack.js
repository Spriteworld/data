import Move from '../Move.js';
import { flinch } from '../effects/index.js';
import { FLYING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SkyAttack extends Move {
  constructor() {
    super({
      id: 143,
      name: 'sky attack',
      type: FLYING,
      category: PHYSICAL,
      power: 140,
      accuracy: 90,
      pp: 5,
      gen: 1,
      multiTurn: {"chargeMessage":"{name} is glowing!","invulnerable":false},
      description: 'Charges power on turn 1, then delivers a devastating strike on turn 2. May flinch.',
    });
    this.onEffect = flinch(30);
  }
}
