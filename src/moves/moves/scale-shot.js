import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ScaleShot extends Move {
  constructor() {
    super({
      id: 799,
      name: 'scale shot',
      type: DRAGON,
      category: PHYSICAL,
      power: 25,
      accuracy: 90,
      pp: 20,
      gen: 8,
      description: 'Attacks with a powerful springtide storm. May lower Attack.',
    });
  }
}
