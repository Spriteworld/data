import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class SpeedSwap extends Move {
  constructor() {
    super({
      id: 683,
      name: 'speed swap',
      type: PSYCHIC,
      category: STATUS,
      pp: 10,
      gen: 7,
    });
  }
}
