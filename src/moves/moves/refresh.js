import Move from '../Move.js';
import { refresh } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Refresh extends Move {
  constructor() {
    super({
      id: 287,
      name: 'refresh',
      type: NORMAL,
      category: STATUS,
      pp: 20,
      gen: 3,
      description: 'Heals the user\'s own status condition.',
    });
    this.onEffect = refresh();
  }
}
