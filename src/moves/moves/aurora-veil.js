import Move from '../Move.js';
import { ICE } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class AuroraVeil extends Move {
  constructor() {
    super({
      id: 694,
      name: 'aurora veil',
      type: ICE,
      category: STATUS,
      pp: 20,
      gen: 7,
    });
  }
}
