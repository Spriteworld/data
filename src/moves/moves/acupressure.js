import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Acupressure extends Move {
  constructor() {
    super({
      id: 367,
      name: 'acupressure',
      type: NORMAL,
      category: STATUS,
      pp: 30,
      gen: 4,
      description: 'Sharply raises one of the user\'s stats at random.',
    });
  }
}
