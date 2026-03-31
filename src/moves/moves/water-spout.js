import Move from '../Move.js';
import { scaledPower } from '../overrides/index.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class WaterSpout extends Move {
  constructor() {
    super({
      id: 323,
      name: 'water spout',
      type: WATER,
      category: SPECIAL,
      power: 150,
      accuracy: 100,
      pp: 5,
      gen: 3,
      description: 'Spouts water at the foe. The higher the user\'s HP, the greater the power.',
    });
    this.onAttack = scaledPower(150).bind(this);
  }
}
