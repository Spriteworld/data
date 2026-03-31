import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FirePledge extends Move {
  constructor({ power = 80 } = {}) {
    super({
      id: 519,
      name: 'fire pledge',
      type: FIRE,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful shadow force.',
    });
  }
}
