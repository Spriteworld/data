import Move from '../Move.js';
import { DARK } from '../../types/definitions.js';
import { PHYSICAL } from '../definitions.js';

export default class SuckerPunch extends Move {
  constructor({ power = 70 } = {}) {
    super({
      id: 389,
      name: 'sucker punch',
      type: DARK,
      category: PHYSICAL,
      power: power,
      accuracy: 100,
      pp: 5,
      gen: 4,
      description: 'Slams into the foe with a powerful Water-type ram.',
    });
  }
}
