import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SoulStealing7StarStrike extends Move {
  constructor() {
    super({
      id: 699,
      name: 'soul-stealing 7-star strike',
      type: GHOST,
      category: PHYSICAL,
      power: 195,
      pp: 1,
      gen: 7,
    });
  }
}
