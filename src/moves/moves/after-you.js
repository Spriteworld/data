import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class AfterYou extends Move {
  constructor() {
    super({
      id: 495,
      name: 'after you',
      type: NORMAL,
      category: STATUS,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful fiery dance. May raise Sp. Atk.',
    });
  }
}
