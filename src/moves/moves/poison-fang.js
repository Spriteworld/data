import Move from '../Move.js';
import { POISON } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class PoisonFang extends Move {
  constructor() {
    super({
      id: 305,
      name: 'poison fang',
      type: POISON,
      category: PHYSICAL,
      power: 50,
      accuracy: 100,
      pp: 15,
      gen: 3,
      description: 'Bites with toxic fangs. May badly poison the foe.',
    });
  }
}
