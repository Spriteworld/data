import Move from '../Move.js';
import { identified } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Foresight extends Move {
  constructor({ accuracy = null } = {}) {
    super({
      id: 193,
      name: 'foresight',
      type: NORMAL,
      category: STATUS,
      pp: 40,
      gen: 2,
      description: 'Negates the Ghost type\'s immunity to Normal and Fighting moves.',
    });
    this.onEffect = identified();
  }
}
