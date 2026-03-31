import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class MagicRoom extends Move {
  constructor() {
    super({
      id: 478,
      name: 'magic room',
      type: PSYCHIC,
      category: STATUS,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful drain punch. Restores HP.',
    });
  }
}
