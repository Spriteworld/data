import Move from '../Move.js';
import { theftEffect } from '../effects/index.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Thief extends Move {
  constructor({ pp = 25, power = 60, category = PHYSICAL } = {}) {
    super({
      id: 168,
      name: 'thief',
      type: DARK,
      category: category,
      power: power,
      accuracy: 100,
      pp: pp,
      gen: 2,
      description: 'An attack that may steal the foe\'s held item.',
    });
    this.onEffect = theftEffect();
  }
}
