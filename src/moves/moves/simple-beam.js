import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class SimpleBeam extends Move {
  constructor() {
    super({
      id: 493,
      name: 'simple beam',
      type: NORMAL,
      category: STATUS,
      accuracy: 100,
      pp: 15,
      gen: 5,
      description: 'Attacks with a powerful bolt strike.',
    });
  }
}
