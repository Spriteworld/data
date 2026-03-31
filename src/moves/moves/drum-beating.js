import Move from '../Move.js';
import { GRASS } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class DrumBeating extends Move {
  constructor() {
    super({
      id: 778,
      name: 'drum beating',
      type: GRASS,
      category: PHYSICAL,
      power: 80,
      accuracy: 100,
      pp: 10,
      gen: 8,
      description: 'Attacks with a powerful corrosive gas. Removes held items.',
    });
  }
}
