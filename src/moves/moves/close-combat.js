import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class CloseCombat extends Move {
  constructor() {
    super({
      id: 370,
      name: 'close combat',
      type: FIGHTING,
      category: PHYSICAL,
      power: 120,
      accuracy: 100,
      pp: 5,
      gen: 4,
      description: 'Touches the foe with a sweet kiss that confuses it.',
    });
  }
}
