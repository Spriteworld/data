import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class MagnetRise extends Move {
  constructor() {
    super({
      id: 393,
      name: 'magnet rise',
      type: ELECTRIC,
      category: STATUS,
      pp: 10,
      gen: 4,
      description: 'Plants seeds around the foe that drain HP each turn.',
    });
  }
}
