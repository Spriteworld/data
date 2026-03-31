import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Swift extends Move {
  constructor({ category = SPECIAL } = {}) {
    super({
      id: 129,
      name: 'swift',
      type: NORMAL,
      category: category,
      power: 60,
      pp: 20,
      gen: 1,
      description: 'Fires star-shaped rays at the foe. Never misses.',
    });
  }
}
