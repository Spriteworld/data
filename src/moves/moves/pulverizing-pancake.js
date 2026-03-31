import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PulverizingPancake extends Move {
  constructor() {
    super({
      id: 701,
      name: 'pulverizing pancake',
      type: NORMAL,
      category: PHYSICAL,
      power: 210,
      pp: 1,
      gen: 7,
    });
  }
}
