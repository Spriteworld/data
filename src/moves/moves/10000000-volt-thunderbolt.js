import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Move10000000VoltThunderbolt extends Move {
  constructor() {
    super({
      id: 719,
      name: '10,000,000 volt thunderbolt',
      type: ELECTRIC,
      category: SPECIAL,
      power: 195,
      pp: 1,
      gen: 7,
    });
  }
}
