import Move from '../Move.js';
import { haze } from '../effects/index.js';
import { ICE } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Haze extends Move {
  constructor() {
    super({
      id: 114,
      name: 'haze',
      type: ICE,
      category: STATUS,
      pp: 30,
      gen: 1,
      description: 'Creates a black haze that eliminates all stat changes in battle.',
    });
    this.onEffect = haze();
  }
}
