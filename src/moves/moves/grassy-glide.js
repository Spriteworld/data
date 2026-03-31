import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class GrassyGlide extends Move {
  constructor() {
    super({
      id: 803,
      name: 'grassy glide',
      type: GRASS,
      category: PHYSICAL,
      power: 70,
      accuracy: 100,
      pp: 20,
      gen: 8,
      description: 'Attacks with a powerful chloroblast. Hurts the user too.',
    });
  }
}
