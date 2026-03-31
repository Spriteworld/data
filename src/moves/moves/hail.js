import Move from '../Move.js';
import { setWeather } from '../effects/index.js';
import { ICE } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Hail extends Move {
  constructor() {
    super({
      id: 258,
      name: 'hail',
      type: ICE,
      category: STATUS,
      pp: 10,
      gen: 3,
      description: 'Summons a hailstorm that lasts for 5 turns and damages non-Ice types.',
    });
    this.onEffect = setWeather('hail');
  }
}
