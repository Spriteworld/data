import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class HelpingHand extends Move {
  constructor() {
    super({
      id: 270,
      name: 'helping hand',
      type: NORMAL,
      category: STATUS,
      pp: 20,
      gen: 3,
      description: 'Boosts the power of the receiver\'s next attack. For double battles.',
    });
  }
}
