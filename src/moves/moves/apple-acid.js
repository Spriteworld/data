import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class AppleAcid extends Move {
  constructor() {
    super({
      id: 787,
      name: 'apple acid',
      type: GRASS,
      category: SPECIAL,
      power: 80,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful thunder cage. Traps the foe.',
    });
  }
}
