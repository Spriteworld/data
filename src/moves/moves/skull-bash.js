import Move from '../Move.js';
import { STATS } from '../../stats.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SkullBash extends Move {
  constructor({ pp = 10, power = 130 } = {}) {
    super({
      id: 130,
      name: 'skull bash',
      type: NORMAL,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: pp,
      gen: 1,
      multiTurn: {"chargeMessage":"{name} tucked in its head!","invulnerable":false},
      description: 'Tucks in the head to boost Defense on turn 1, then charges on turn 2.',
    });
    this.onCharge = function onCharge(attacker) {
      return attacker.applyStageChange(STATS.DEFENSE, 1);
    };
  }
}
