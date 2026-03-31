import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SacredSword extends Move {
  constructor({ pp = 15 } = {}) {
    super({
      id: 533,
      name: 'sacred sword',
      type: FIGHTING,
      category: PHYSICAL,
      power: 90,
      accuracy: 100,
      pp: pp,
      gen: 5,
      description: 'Attacks with a psych up variant.',
    });
  }
}
