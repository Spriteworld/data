import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class MirrorShot extends Move {
  constructor() {
    super({
      id: 429,
      name: 'mirror shot',
      type: STEEL,
      category: SPECIAL,
      power: 65,
      accuracy: 85,
      pp: 10,
      gen: 4,
      description: 'Attacks with a powerful seed of power.',
    });
  }
}
