import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class HappyHour extends Move {
  constructor() {
    super({
      id: 603,
      name: 'happy hour',
      type: NORMAL,
      category: STATUS,
      pp: 30,
      gen: 6,
      description: 'Attacks with a powerful nuzzle. Always paralyzes the foe.',
    });
  }
}
