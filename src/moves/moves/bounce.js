import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Bounce extends Move {
  constructor() {
    super({
      id: 340,
      name: 'bounce',
      type: FLYING,
      category: PHYSICAL,
      power: 85,
      accuracy: 85,
      pp: 5,
      gen: 3,
      multiTurn: {"chargeMessage":"{name} sprang up!","invulnerable":true},
      description: 'Leaps up on turn 1, then slams the foe on turn 2. May paralyze.',
    });
  }
}
