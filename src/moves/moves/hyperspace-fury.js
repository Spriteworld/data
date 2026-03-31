import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class HyperspaceFury extends Move {
  constructor() {
    super({
      id: 621,
      name: 'hyperspace fury',
      type: DARK,
      category: PHYSICAL,
      power: 100,
      pp: 5,
      gen: 6,
    });
  }
}
