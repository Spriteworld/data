import Move from '../Move.js';
import { nightmare_effect } from '../effects/index.js';
import { GHOST } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Nightmare extends Move {
  constructor() {
    super({
      id: 171,
      name: 'nightmare',
      type: GHOST,
      category: STATUS,
      accuracy: 100,
      pp: 15,
      gen: 2,
      description: 'Feeds on the dreams of a sleeping foe to drain HP every turn.',
    });
    this.onEffect = nightmare_effect();
  }
}
