import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class WaterShuriken extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 594,
      name: 'water shuriken',
      type: WATER,
      category: category,
      power: 15,
      accuracy: 100,
      pp: 20,
      gen: 6,
      description: 'Attacks with a powerful powder.',
    });
  }
}
