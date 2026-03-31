import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class PikaPapow extends Move {
  constructor() {
    super({
      id: 732,
      name: 'pika papow',
      type: ELECTRIC,
      category: SPECIAL,
      pp: 20,
      gen: 7,
    });
  }
}
