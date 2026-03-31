import Move from '../Move.js';
import { GHOST } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SpectralThief extends Move {
  constructor() {
    super({
      id: 712,
      name: 'spectral thief',
      type: GHOST,
      category: PHYSICAL,
      power: 90,
      accuracy: 100,
      pp: 10,
      gen: 7,
    });
  }
}
