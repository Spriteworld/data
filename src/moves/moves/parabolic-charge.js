import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class ParabolicCharge extends Move {
  constructor({ power = 65 } = {}) {
    super({
      id: 570,
      name: 'parabolic charge',
      type: ELECTRIC,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 20,
      gen: 6,
      description: 'Attacks with a powerful topsy-turvy. Reverses stat changes.',
    });
  }
}
