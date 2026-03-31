import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';

export default class MaxKnuckle extends Move {
  constructor() {
    super({
      id: 761,
      name: 'max knuckle',
      type: FIGHTING,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful false surrender.',
    });
  }
}
