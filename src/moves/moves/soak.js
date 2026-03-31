import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class Soak extends Move {
  constructor() {
    super({
      id: 487,
      name: 'soak',
      type: WATER,
      category: STATUS,
      accuracy: 100,
      pp: 20,
      gen: 5,
      description: 'Attacks with a powerful grass pledge.',
    });
  }
}
