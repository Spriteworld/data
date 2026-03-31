import Move from '../Move.js';
import { flinch } from '../effects/index.js';
import { DRAGON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Twister extends Move {
  constructor() {
    super({
      id: 239,
      name: 'twister',
      type: DRAGON,
      category: SPECIAL,
      power: 40,
      accuracy: 100,
      pp: 20,
      gen: 2,
      description: 'Whips up a vicious tornado. May cause flinching.',
    });
    this.onEffect = flinch(20);
  }
}
