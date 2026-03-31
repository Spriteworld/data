import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Rage extends Move {
  constructor() {
    super({
      id: 99,
      name: 'rage',
      type: NORMAL,
      category: PHYSICAL,
      power: 20,
      accuracy: 100,
      pp: 20,
      gen: 1,
      description: 'Attacks while building rage. Raises Attack each time the user is hit.',
    });
  }
}
