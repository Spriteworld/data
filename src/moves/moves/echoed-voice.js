import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class EchoedVoice extends Move {
  constructor() {
    super({
      id: 497,
      name: 'echoed voice',
      type: NORMAL,
      category: SPECIAL,
      power: 40,
      accuracy: 100,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful ice burn.',
    });
  }
}
