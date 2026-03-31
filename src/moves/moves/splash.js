import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Splash extends Move {
  constructor() {
    super({
      id: 150,
      name: 'splash',
      type: NORMAL,
      category: STATUS,
      pp: 40,
      gen: 1,
      description: 'Has absolutely no effect whatsoever.',
    });
  }
}
