import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class QuickGuard extends Move {
  constructor() {
    super({
      id: 501,
      name: 'quick guard',
      type: FIGHTING,
      category: STATUS,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful sacred sword.',
    });
  }
}
