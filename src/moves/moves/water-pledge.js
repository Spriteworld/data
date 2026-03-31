import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class WaterPledge extends Move {
  constructor({ power = 80 } = {}) {
    super({
      id: 518,
      name: 'water pledge',
      type: WATER,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 10,
      gen: 5,
      description: 'Attacks with a powerful judgement.',
    });
  }
}
