import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class BreakneckBlitz extends Move {
  constructor() {
    super({
      id: 623,
      name: 'breakneck blitz',
      type: NORMAL,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
