import Move from '../Move.js';
import { knockOffEffect } from '../effects/index.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class KnockOff extends Move {
  constructor({ category = PHYSICAL, power = 65 } = {}) {
    super({
      id: 282,
      name: 'knock off',
      type: DARK,
      category: category,
      power: power,
      accuracy: 100,
      pp: 20,
      gen: 3,
      description: 'Knocks down the foe\'s held item and inflicts damage.',
    });
    this.onEffect = knockOffEffect();
  }
}
