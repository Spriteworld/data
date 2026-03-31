import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Incinerate extends Move {
  constructor({ power = 60 } = {}) {
    super({
      id: 510,
      name: 'incinerate',
      type: FIRE,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful core enforcer.',
    });
  }
}
