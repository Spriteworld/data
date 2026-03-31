import Move from '../Move.js';
import { setWeather } from '../effects/index.js';
import { FIRE } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class SunnyDay extends Move {
  constructor() {
    super({
      id: 241,
      name: 'sunny day',
      type: FIRE,
      category: STATUS,
      pp: 5,
      gen: 2,
      description: 'Intensifies the sun\'s rays to boost Fire moves for 5 turns.',
    });
    this.onEffect = setWeather('sun');
  }
}
