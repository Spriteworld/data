import Move from '../Move.js';
import { trickEffect } from '../effects/index.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Trick extends Move {
  constructor() {
    super({
      id: 271,
      name: 'trick',
      type: PSYCHIC,
      category: STATUS,
      accuracy: 100,
      pp: 10,
      gen: 3,
      description: 'Switches the user\'s held item with the foe\'s held item.',
    });
    this.onEffect = trickEffect();
  }
}
