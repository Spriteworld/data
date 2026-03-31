import Move from '../Move.js';
import { DRAGON } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';
import { rampage } from '../effects/index.js';

export default class Outrage extends Move {
  constructor({ pp = 10, power = 120, category = PHYSICAL } = {}) {
    super({
      id: 200,
      name: 'outrage',
      type: DRAGON,
      category: category,
      power: power,
      accuracy: 100,
      pp: pp,
      gen: 2,
      description: 'Rampages and attacks for 2–3 turns, then the user becomes confused.',
    });
    this.onEffect = rampage();
  }
}
