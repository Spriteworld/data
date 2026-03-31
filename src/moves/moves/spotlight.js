import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Spotlight extends Move {
  constructor() {
    super({
      id: 671,
      name: 'spotlight',
      type: NORMAL,
      category: STATUS,
      pp: 15,
      gen: 7,
    });
  }
}
