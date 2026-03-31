import Move from '../Move.js';
import { spiteEffect } from '../effects/index.js';
import { GHOST } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Spite extends Move {
  constructor() {
    super({
      id: 180,
      name: 'spite',
      type: GHOST,
      category: STATUS,
      accuracy: 100,
      pp: 10,
      gen: 2,
      description: 'Spitefully reduces the PP of the foe\'s last used move.',
    });
    this.onEffect = spiteEffect();
  }
}
