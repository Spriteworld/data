import Move from '../Move.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Surf extends Move {
  constructor({ power = 90 } = {}) {
    super({
      id: 57,
      name: 'surf',
      type: WATER,
      category: SPECIAL,
      power: power,
      accuracy: 100,
      pp: 15,
      gen: 1,
      description: 'Creates a massive wave that crashes down on all adjacent foes.',
    });
  }
}
