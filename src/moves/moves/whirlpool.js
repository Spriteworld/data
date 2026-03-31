import Move from '../Move.js';
import { trap } from '../effects/index.js';
import { WATER } from '../../types/definitions.js';
import { SPECIAL } from '../definitions.js';

export default class Whirlpool extends Move {
  constructor({ power = 35, accuracy = 85 } = {}) {
    super({
      id: 250,
      name: 'whirlpool',
      type: WATER,
      category: SPECIAL,
      power: power,
      accuracy: accuracy,
      pp: 15,
      gen: 2,
      description: 'Traps the foe inside a vortex of water for 2–5 turns.',
    });
    this.onEffect = trap();
  }
}
