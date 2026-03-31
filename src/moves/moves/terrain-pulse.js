import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class TerrainPulse extends Move {
  constructor() {
    super({
      id: 805,
      name: 'terrain pulse',
      type: NORMAL,
      category: SPECIAL,
      power: 50,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful victory dance. Raises Attack, Defense, Speed.',
    });
  }
}
