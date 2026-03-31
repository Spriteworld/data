import Move from '../Move.js';
import { confuse } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Supersonic extends Move {
  constructor() {
    super({
      id: 48,
      name: 'supersonic',
      type: NORMAL,
      category: STATUS,
      accuracy: 55,
      pp: 20,
      gen: 1,
      description: 'Emits bizarre sound waves to confuse the foe.',
    });
    this.onEffect = confuse();
  }
}
