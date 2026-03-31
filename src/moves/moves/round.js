import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Round extends Move {
  constructor() {
    super({
      id: 496,
      name: 'round',
      type: NORMAL,
      category: SPECIAL,
      power: 60,
      accuracy: 100,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful freeze shock.',
    });
  }
}
