import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SparklingAria extends Move {
  constructor() {
    super({
      id: 664,
      name: 'sparkling aria',
      type: WATER,
      category: SPECIAL,
      power: 90,
      accuracy: 100,
      pp: 10,
      gen: 7,
    });
  }
}
