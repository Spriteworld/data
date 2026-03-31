import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class HealPulse extends Move {
  constructor() {
    super({
      id: 505,
      name: 'heal pulse',
      type: PSYCHIC,
      category: STATUS,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful origin pulse.',
    });
  }
}
