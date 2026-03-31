import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class DarkPulse extends Move {
  constructor() {
    super({
      id: 399,
      name: 'dark pulse',
      type: DARK,
      category: SPECIAL,
      power: 80,
      accuracy: 100,
      pp: 15,
      gen: 4,
      description: 'Lashes out at the foe in a rush of anger.',
    });
  }
}
