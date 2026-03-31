import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class StickyWeb extends Move {
  constructor() {
    super({
      id: 564,
      name: 'sticky web',
      type: BUG,
      category: STATUS,
      pp: 20,
      gen: 6,
      description: 'Attacks with a powerful parabolic charge. Heals adjacent allies.',
    });
  }
}
