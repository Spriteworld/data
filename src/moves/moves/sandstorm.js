import Move from '../Move.js';
import { setWeather } from '../effects/index.js';
import { ROCK } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Sandstorm extends Move {
  constructor() {
    super({
      id: 201,
      name: 'sandstorm',
      type: ROCK,
      category: STATUS,
      pp: 10,
      gen: 2,
      description: 'Stirs up a sandstorm that lasts for 5 turns and damages non-Rock/Steel/Ground types.',
    });
    this.onEffect = setWeather('sandstorm');
  }
}
