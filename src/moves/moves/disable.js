import Move from '../Move.js';
import { disable } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Disable extends Move {
  constructor({ accuracy = 100 } = {}) {
    super({
      id: 50,
      name: 'disable',
      type: NORMAL,
      category: STATUS,
      accuracy: accuracy,
      pp: 20,
      gen: 1,
      description: 'Disables one of the foe\'s moves for a few turns.',
    });
    this.onEffect = disable();
  }
}
