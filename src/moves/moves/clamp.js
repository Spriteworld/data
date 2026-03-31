import Move from '../Move.js';
import { trap } from '../effects/index.js';
import { WATER } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Clamp extends Move {
  constructor({ pp = 15, accuracy = 85, category = PHYSICAL } = {}) {
    super({
      id: 128,
      name: 'clamp',
      type: WATER,
      category: category,
      power: 35,
      accuracy: accuracy,
      pp: pp,
      gen: 1,
      description: 'Clamps the foe with large pincers for 2–5 turns.',
    });
    this.onEffect = trap();
  }
}
