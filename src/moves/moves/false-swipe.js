import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FalseSwipe extends Move {
  constructor() {
    super({
      id: 206,
      name: 'false swipe',
      type: NORMAL,
      category: PHYSICAL,
      power: 40,
      accuracy: 100,
      pp: 40,
      gen: 2,
      description: 'A restrained attack that always leaves the target with at least 1 HP.',
    });
  }
}
