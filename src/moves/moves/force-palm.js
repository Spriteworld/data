import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class ForcePalm extends Move {
  constructor() {
    super({
      id: 395,
      name: 'force palm',
      type: FIGHTING,
      category: PHYSICAL,
      power: 60,
      accuracy: 100,
      pp: 10,
      gen: 4,
      description: 'Attacks the foe with a powerful electric punch. May paralyze.',
    });
  }
}
