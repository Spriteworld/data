import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Superpower extends Move {
  constructor() {
    super({
      id: 276,
      name: 'superpower',
      type: FIGHTING,
      category: PHYSICAL,
      power: 120,
      accuracy: 100,
      pp: 5,
      gen: 3,
      description: 'Attacks with immense power, but lowers the user\'s Attack and Defense.',
    });
  }
}
