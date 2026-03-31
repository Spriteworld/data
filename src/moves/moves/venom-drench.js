import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class VenomDrench extends Move {
  constructor() {
    super({
      id: 599,
      name: 'venom drench',
      type: POISON,
      category: STATUS,
      accuracy: 100,
      pp: 20,
      gen: 6,
      description: 'Attacks with a powerful dazzling gleam.',
    });
  }
}
