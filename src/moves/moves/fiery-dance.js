import Move from '../Move.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FieryDance extends Move {
  constructor() {
    super({
      id: 552,
      name: 'fiery dance',
      type: FIRE,
      category: SPECIAL,
      power: 80,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful dragon pulse.',
    });
  }
}
