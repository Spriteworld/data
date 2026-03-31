import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class WringOut extends Move {
  constructor() {
    super({
      id: 378,
      name: 'wring out',
      type: NORMAL,
      category: SPECIAL,
      accuracy: 100,
      pp: 5,
      gen: 4,
      description: 'The user\'s fierce attack makes the next move against it more powerful.',
    });
  }
}
