import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class PowerTrick extends Move {
  constructor() {
    super({
      id: 379,
      name: 'power trick',
      type: PSYCHIC,
      category: STATUS,
      pp: 10,
      gen: 4,
      description: 'Attacks using strange orange light. May lower Defense.',
    });
  }
}
