import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class WorkUp extends Move {
  constructor() {
    super({
      id: 526,
      name: 'work up',
      type: NORMAL,
      category: STATUS,
      pp: 30,
      gen: 5,
      description: 'Attacks with a powerful round.',
    });
  }
}
