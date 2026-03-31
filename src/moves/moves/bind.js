import Move from '../Move.js';
import { trap } from '../effects/index.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class Bind extends Move {
  constructor({ accuracy = 85 } = {}) {
    super({
      id: 20,
      name: 'bind',
      type: NORMAL,
      category: PHYSICAL,
      power: 15,
      accuracy: accuracy,
      pp: 20,
      gen: 1,
      description: 'Binds and squeezes the foe for 2–5 turns.',
    });
    this.onEffect = trap();
  }
}
