import Move from '../Move.js';
import { GROUND } from '../../types/definitions.js';

export default class MaxQuake extends Move {
  constructor() {
    super({
      id: 771,
      name: 'max quake',
      type: GROUND,
      category: 'NONE',
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful grassy glide. Priority on Grassy Terrain.',
    });
  }
}
