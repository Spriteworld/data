import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SupersonicSkystrike extends Move {
  constructor() {
    super({
      id: 627,
      name: 'supersonic skystrike',
      type: FLYING,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
