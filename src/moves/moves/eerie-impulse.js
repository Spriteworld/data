import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class EerieImpulse extends Move {
  constructor() {
    super({
      id: 598,
      name: 'eerie impulse',
      type: ELECTRIC,
      category: STATUS,
      accuracy: 100,
      pp: 15,
      gen: 6,
      description: 'Attacks with a powerful electric terrain.',
    });
  }
}
