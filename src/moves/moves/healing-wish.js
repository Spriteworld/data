import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { STATUS } from '../definitions.js';

export default class HealingWish extends Move {
  constructor() {
    super({
      id: 361,
      name: 'healing wish',
      type: PSYCHIC,
      category: STATUS,
      pp: 10,
      gen: 4,
      description: 'Attacks in a bizarre frenzy that confuses the foe.',
    });
  }
}
