import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class SeedFlare extends Move {
  constructor() {
    super({
      id: 465,
      name: 'seed flare',
      type: GRASS,
      category: SPECIAL,
      power: 120,
      accuracy: 85,
      pp: 5,
      gen: 4,
      description: 'Attacks with a powerful wide guard.',
    });
  }
}
