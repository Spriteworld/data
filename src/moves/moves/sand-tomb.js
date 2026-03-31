import Move from '../Move.js';
import { trap } from '../effects/index.js';
import { GROUND } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SandTomb extends Move {
  constructor({ power = 35, accuracy = 85 } = {}) {
    super({
      id: 328,
      name: 'sand tomb',
      type: GROUND,
      category: PHYSICAL,
      power: power,
      accuracy: accuracy,
      pp: 15,
      gen: 3,
      description: 'Traps the foe in quicksand for 2–5 turns.',
    });
    this.onEffect = trap();
  }
}
