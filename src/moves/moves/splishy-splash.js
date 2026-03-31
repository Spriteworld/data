import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SplishySplash extends Move {
  constructor() {
    super({
      id: 730,
      name: 'splishy splash',
      type: WATER,
      category: SPECIAL,
      power: 90,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
