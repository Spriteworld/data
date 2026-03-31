import Move from '../Move.js';
import { FAIRY } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SparklySwirl extends Move {
  constructor() {
    super({
      id: 740,
      name: 'sparkly swirl',
      type: FAIRY,
      category: SPECIAL,
      power: 90,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
