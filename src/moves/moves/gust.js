import Move from '../Move.js';
import { FLYING } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Gust extends Move {
  constructor({ type = FLYING, category = SPECIAL } = {}) {
    super({
      id: 16,
      name: 'gust',
      type: type,
      category: category,
      power: 40,
      accuracy: 100,
      pp: 35,
      gen: 1,
      description: 'Strikes the foe with a gust of wind whipped into a vortex.',
    });
  }
}
