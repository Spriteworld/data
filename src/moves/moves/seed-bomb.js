import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SeedBomb extends Move {
  constructor() {
    super({
      id: 402,
      name: 'seed bomb',
      type: GRASS,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 15,
      gen: 4,
      description: 'An attack that combines the power of many moves.',
    });
  }
}
