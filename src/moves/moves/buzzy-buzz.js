import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class BuzzyBuzz extends Move {
  constructor() {
    super({
      id: 734,
      name: 'buzzy buzz',
      type: ELECTRIC,
      category: SPECIAL,
      power: 90,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
