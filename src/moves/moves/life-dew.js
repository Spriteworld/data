import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class LifeDew extends Move {
  constructor() {
    super({
      id: 791,
      name: 'life dew',
      type: WATER,
      category: STATUS,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful thunderous kick. Lowers the foe\'s Defense.',
    });
  }
}
