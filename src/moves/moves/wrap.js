import Move from '../Move.js';
import { trap } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Wrap extends Move {
  constructor({ accuracy = 90 } = {}) {
    super({
      id: 35,
      name: 'wrap',
      type: NORMAL,
      category: PHYSICAL,
      power: 15,
      accuracy: accuracy,
      pp: 20,
      gen: 1,
      description: 'Wraps and squeezes the foe 2–5 turns with a long body or vines.',
    });
    this.onEffect = trap();
  }
}
