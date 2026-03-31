import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Payback extends Move {
  constructor() {
    super({
      id: 371,
      name: 'payback',
      type: DARK,
      category: PHYSICAL,
      power: 50,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'Attacks the foe with fists charged with electrical energy.',
    });
  }
}
