import Move from '../Move.js';
import { NORMAL } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';
import { rampage } from '../effects/index.js';

export default class Thrash extends Move {
  constructor({ pp = 10, power = 120 } = {}) {
    super({
      id: 37,
      name: 'thrash',
      type: NORMAL,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: pp,
      gen: 1,
      description: 'Rampages for 2–3 turns, then the user becomes confused.',
    });
    this.onEffect = rampage();
  }
}
