import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SizzlySlide extends Move {
  constructor() {
    super({
      id: 735,
      name: 'sizzly slide',
      type: FIRE,
      category: PHYSICAL,
      power: 90,
      accuracy: 100,
      pp: 15,
      gen: 7,
    });
  }
}
