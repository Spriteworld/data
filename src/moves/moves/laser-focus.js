import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class LaserFocus extends Move {
  constructor() {
    super({
      id: 673,
      name: 'laser focus',
      type: NORMAL,
      category: STATUS,
      pp: 30,
      gen: 7,
    });
  }
}
