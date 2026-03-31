import Move from '../Move.js';
import { PSYCHIC } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class PrismaticLaser extends Move {
  constructor() {
    super({
      id: 711,
      name: 'prismatic laser',
      type: PSYCHIC,
      category: SPECIAL,
      power: 160,
      accuracy: 100,
      pp: 10,
      gen: 7,
    });
  }
}
