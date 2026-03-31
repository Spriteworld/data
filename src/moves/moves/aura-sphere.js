import Move from '../Move.js';
import { FIGHTING } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class AuraSphere extends Move {
  constructor({ power = 80 } = {}) {
    super({
      id: 396,
      name: 'aura sphere',
      type: FIGHTING,
      category: SPECIAL,
      power: power,
      pp: 20,
      gen: 4,
      description: 'Launches a shock wave of energy that always hits.',
    });
  }
}
