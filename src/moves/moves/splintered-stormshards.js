import Move from '../Move.js';
import { ROCK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SplinteredStormshards extends Move {
  constructor() {
    super({
      id: 727,
      name: 'splintered stormshards',
      type: ROCK,
      category: PHYSICAL,
      power: 190,
      pp: 1,
      gen: 7,
    });
  }
}
