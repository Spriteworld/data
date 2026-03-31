import Move from '../Move.js';
import { snatch_effect } from '../effects/index.js';
import { DARK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Snatch extends Move {
  constructor() {
    super({
      id: 289,
      name: 'snatch',
      type: DARK,
      category: STATUS,
      pp: 10,
      gen: 3,
      priority: 3,
      description: 'Waits for the foe to use a self-affecting move, then steals its effect.',
    });
    this.onEffect = snatch_effect();
  }
}
