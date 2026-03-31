import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class AirCutter extends Move {
  constructor({ category = SPECIAL, power = 60 } = {}) {
    super({
      id: 314,
      name: 'air cutter',
      type: FLYING,
      category: category,
      power: power,
      accuracy: 95,
      pp: 25,
      gen: 3,
      description: 'Attacks with razor-sharp wings. High critical-hit ratio.',
    });
  }
}
