import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Struggle extends Move {
  constructor({ pp = 1, accuracy = null } = {}) {
    super({
      id: 165,
      name: 'struggle',
      type: NORMAL,
      category: PHYSICAL,
      power: 50,
      pp: pp,
      gen: 1,
      description: 'Used when no PP remains. Slightly hurts the user but always strikes.',
    });
  }
}
