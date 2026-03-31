import Move from '../Move.js';
import { ELECTRIC } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ThunderFang extends Move {
  constructor() {
    super({
      id: 422,
      name: 'thunder fang',
      type: ELECTRIC,
      category: PHYSICAL,
      power: 65,
      accuracy: 95,
      pp: 15,
      gen: 4,
      description: 'Changes type based on location (land = Ground, water = Water). Deals typeless damage.',
    });
  }
}
