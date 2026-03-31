import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Crabhammer extends Move {
  constructor({ power = 100, accuracy = 90, category = PHYSICAL } = {}) {
    super({
      id: 152,
      name: 'crabhammer',
      type: WATER,
      category: category,
      power: power,
      accuracy: accuracy,
      pp: 10,
      gen: 1,
      description: 'Pounds with a massive pincer. High critical-hit ratio.',
    });
  }
}
