import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class BugBuzz extends Move {
  constructor() {
    super({
      id: 405,
      name: 'bug buzz',
      type: BUG,
      category: SPECIAL,
      power: 90,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'Headbutts the foe at high speed. May leave it confused.',
    });
  }
}
