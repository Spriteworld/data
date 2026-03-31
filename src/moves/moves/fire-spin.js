import Move from '../Move.js';
import { trap } from '../effects/index.js';
import { FIRE } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class FireSpin extends Move {
  constructor({ power = 35, accuracy = 85 } = {}) {
    super({
      id: 83,
      name: 'fire spin',
      type: FIRE,
      category: SPECIAL,
      power: power,
      accuracy: accuracy,
      pp: 15,
      gen: 1,
      description: 'Traps the foe in a whirl of fire for 2–5 turns.',
    });
    this.onEffect = trap();
  }
}
