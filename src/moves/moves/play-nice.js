import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class PlayNice extends Move {
  constructor() {
    super({
      id: 589,
      name: 'play nice',
      type: NORMAL,
      category: STATUS,
      pp: 20,
      gen: 6,
      description: 'Attacks with a powerful mystical fire. Lowers Sp. Atk.',
    });
  }
}
