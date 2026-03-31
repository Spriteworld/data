import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class TwinkleTackle extends Move {
  constructor() {
    super({
      id: 657,
      name: 'twinkle tackle',
      type: FAIRY,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
