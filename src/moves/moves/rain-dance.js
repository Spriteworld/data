import Move from '../Move.js';
import { setWeather } from '../effects/index.js';
import { WATER } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class RainDance extends Move {
  constructor() {
    super({
      id: 240,
      name: 'rain dance',
      type: WATER,
      category: STATUS,
      pp: 5,
      gen: 2,
      description: 'Summons a heavy rainstorm that boosts Water moves for 5 turns.',
    });
    this.onEffect = setWeather('rain');
  }
}
