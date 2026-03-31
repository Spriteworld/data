import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class RazorWind extends Move {
  constructor({ accuracy = 100, category = SPECIAL } = {}) {
    super({
      id: 13,
      name: 'razor wind',
      type: NORMAL,
      category: category,
      power: 80,
      accuracy: accuracy,
      pp: 10,
      gen: 1,
      multiTurn: {"chargeMessage":"{name} whipped up a whirlwind!","invulnerable":false},
      description: 'Builds a whirlwind of blades on turn 1, then strikes on turn 2.',
    });
  }
}
