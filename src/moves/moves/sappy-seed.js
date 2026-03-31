import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SappySeed extends Move {
  constructor() {
    super({
      id: 738,
      name: 'sappy seed',
      type: GRASS,
      category: PHYSICAL,
      power: 90,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
