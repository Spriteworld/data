import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class RoarOfTime extends Move {
  constructor() {
    super({
      id: 459,
      name: 'roar of time',
      type: DRAGON,
      category: SPECIAL,
      power: 150,
      accuracy: 90,
      pp: 5,
      gen: 4,
      description: 'Attacks with a powerful stealth rock that targets the foe.',
    });
  }
}
