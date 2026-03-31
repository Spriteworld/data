import Move from '../Move.js';
import { safeguard } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Safeguard extends Move {
  constructor() {
    super({
      id: 219,
      name: 'safeguard',
      type: NORMAL,
      category: STATUS,
      pp: 25,
      gen: 2,
      description: 'Creates a mystical veil that protects the party from status conditions for 5 turns.',
    });
    this.onEffect = safeguard();
  }
}
