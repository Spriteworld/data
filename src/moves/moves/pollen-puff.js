import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class PollenPuff extends Move {
  constructor() {
    super({
      id: 676,
      name: 'pollen puff',
      type: BUG,
      category: SPECIAL,
      power: 90,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
