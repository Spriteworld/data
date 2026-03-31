import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class MaxGuard extends Move {
  constructor() {
    super({
      id: 743,
      name: 'max guard',
      type: NORMAL,
      category: STATUS,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful clangorous soul. Raises all stats at cost of HP.',
    });
  }
}
