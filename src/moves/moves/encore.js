import Move from '../Move.js';
import { encore } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Encore extends Move {
  constructor() {
    super({
      id: 227,
      name: 'encore',
      type: NORMAL,
      category: STATUS,
      accuracy: 100,
      pp: 5,
      gen: 2,
      description: 'Forces the foe to keep using its last move for 2–6 turns.',
    });
    this.onEffect = encore();
  }
}
