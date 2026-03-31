import Move from '../Move.js';
import { STEEL } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FlashCannon extends Move {
  constructor() {
    super({
      id: 430,
      name: 'flash cannon',
      type: STEEL,
      category: SPECIAL,
      power: 80,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'Attacks with a powerful shadow slash.',
    });
  }
}
