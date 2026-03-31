import Move from '../Move.js';
import { BUG } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FirstImpression extends Move {
  constructor() {
    super({
      id: 660,
      name: 'first impression',
      type: BUG,
      category: PHYSICAL,
      power: 90,
      accuracy: 100,
      pp: 10,
      gen: 7,
    });
  }
}
