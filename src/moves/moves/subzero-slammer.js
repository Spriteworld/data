import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SubzeroSlammer extends Move {
  constructor() {
    super({
      id: 651,
      name: 'subzero slammer',
      type: ICE,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
