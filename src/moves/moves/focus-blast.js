import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FocusBlast extends Move {
  constructor() {
    super({
      id: 411,
      name: 'focus blast',
      type: FIGHTING,
      category: SPECIAL,
      power: 120,
      accuracy: 70,
      pp: 5,
      gen: 4,
      description: 'Drives a rock-type stake into the foe.',
    });
  }
}
