import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class CottonGuard extends Move {
  constructor() {
    super({
      id: 538,
      name: 'cotton guard',
      type: GRASS,
      category: STATUS,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful sludge wave.',
    });
  }
}
