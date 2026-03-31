import Move from '../Move.js';
import { confuse } from '../effects/index.js';
import { GHOST } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class ConfuseRay extends Move {
  constructor() {
    super({
      id: 109,
      name: 'confuse ray',
      type: GHOST,
      category: STATUS,
      accuracy: 100,
      pp: 10,
      gen: 1,
      description: 'Fires a peculiar ray to confuse the foe.',
    });
    this.onEffect = confuse();
  }
}
