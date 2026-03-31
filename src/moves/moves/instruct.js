import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Instruct extends Move {
  constructor() {
    super({
      id: 689,
      name: 'instruct',
      type: PSYCHIC,
      category: STATUS,
      pp: 15,
      gen: 7,
    });
  }
}
