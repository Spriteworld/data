import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FleurCannon extends Move {
  constructor() {
    super({
      id: 705,
      name: 'fleur cannon',
      type: FAIRY,
      category: SPECIAL,
      power: 130,
      accuracy: 90,
      pp: 5,
      gen: 7,
    });
  }
}
