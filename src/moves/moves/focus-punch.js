import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class FocusPunch extends Move {
  constructor() {
    super({
      id: 264,
      name: 'focus punch',
      type: FIGHTING,
      category: PHYSICAL,
      power: 150,
      accuracy: 100,
      pp: 20,
      gen: 3,
      description: 'Charges up on turn 1, then delivers a powerful focused punch on turn 2. Fails if the user is hit.',
    });
    // Logic handled in ApplyActions pre-attack: fails if user took damage this turn.
    this.priority = -3;
  }
}
