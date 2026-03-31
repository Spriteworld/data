import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class GigavoltHavoc extends Move {
  constructor() {
    super({
      id: 647,
      name: 'gigavolt havoc',
      type: ELECTRIC,
      category: SPECIAL,
      pp: 1,
      gen: 7,
    });
  }
}
