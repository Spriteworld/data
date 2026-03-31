import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FlameBurst extends Move {
  constructor() {
    super({
      id: 481,
      name: 'flame burst',
      type: FIRE,
      category: SPECIAL,
      power: 70,
      accuracy: 100,
      pp: 15,
      gen: 5,
      description: 'Attacks the foe by turning its own power against it.',
    });
  }
}
